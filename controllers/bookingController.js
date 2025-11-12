const Booking = require('../models/Booking');
const Room = require('../models/Room');
const Customer = require('../models/Customer');
const { sendBookingConfirmationEmail, sendHotelNotificationEmail } = require('../services/emailService');

// Obtener todas las reservas
const getAllBookings = async (req, res) => {
  try {
    const { 
      status, 
      checkIn, 
      checkOut, 
      customer, 
      room, 
      page = 1, 
      limit = 10 
    } = req.query;
    
    // Construir filtros
    const filters = {};
    if (status) filters.status = status;
    if (checkIn) filters.checkIn = { $gte: new Date(checkIn) };
    if (checkOut) filters.checkOut = { $lte: new Date(checkOut) };
    if (customer) filters.customer = customer;
    if (room) filters.room = room;

    const bookings = await Booking.find(filters)
      .populate('customer', 'firstName lastName email phone')
      .populate('room', 'number type price')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Booking.countDocuments(filters);

    res.json({
      success: true,
      data: {
        bookings,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });

  } catch (error) {
    console.error('Error obteniendo reservas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener reserva por ID
const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customer')
      .populate('room')
      .populate('createdBy', 'firstName lastName');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Reserva no encontrada'
      });
    }

    res.json({
      success: true,
      data: { booking }
    });

  } catch (error) {
    console.error('Error obteniendo reserva:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Crear nueva reserva
const createBooking = async (req, res) => {
  try {
    const bookingData = req.body;
    console.log('Creating booking with data:', bookingData);
    
    // Verificar que la habitación existe
    console.log('Looking for room:', bookingData.room);
    const room = await Room.findById(bookingData.room);
    console.log('Room found:', room);
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }

    // Verificar que el cliente existe
    const customer = await Customer.findById(bookingData.customer);
    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Cliente no encontrado'
      });
    }

    // Verificar disponibilidad (simplificado)
    const conflictingBookings = await Booking.find({
      room: bookingData.room,
      status: { $in: ['confirmed', 'checked_in'] },
      $or: [
        {
          checkIn: { $lt: new Date(bookingData.checkOut) },
          checkOut: { $gt: new Date(bookingData.checkIn) }
        }
      ]
    });

    if (conflictingBookings.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'La habitación no está disponible en esas fechas'
      });
    }

    // Calcular monto total
    const nights = Math.ceil(
      (new Date(bookingData.checkOut) - new Date(bookingData.checkIn)) / 
      (1000 * 60 * 60 * 24)
    );
    const totalAmount = room.price * nights;

    const booking = new Booking({
      ...bookingData,
      totalAmount,
      createdBy: req.userId || null // null para reservas públicas
    });

    await booking.save();

    // Poblar datos para la respuesta
    await booking.populate('customer', 'firstName lastName email');
    await booking.populate('room', 'number type price');

    // Enviar emails de confirmación (en segundo plano)
    try {
      // Email al cliente
      await sendBookingConfirmationEmail(booking);
      
      // Email de notificación al hotel
      await sendHotelNotificationEmail(booking);
    } catch (emailError) {
      console.error('Error enviando emails:', emailError);
      // No fallar la creación de la reserva por errores de email
    }

    res.status(201).json({
      success: true,
      message: 'Reserva creada exitosamente',
      data: { booking }
    });

  } catch (error) {
    console.error('Error creando reserva:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Actualizar reserva
const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const booking = await Booking.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true, runValidators: true }
    )
    .populate('customer', 'firstName lastName email')
    .populate('room', 'number type price');

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Reserva no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Reserva actualizada exitosamente',
      data: { booking }
    });

  } catch (error) {
    console.error('Error actualizando reserva:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Eliminar reserva
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Reserva no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Reserva eliminada exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando reserva:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Check-in de reserva existente
const checkIn = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('customer')
      .populate('room');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Reserva no encontrada'
      });
    }

    if (booking.status !== 'confirmed') {
      return res.status(400).json({
        success: false,
        message: 'Solo se puede hacer check-in de reservas confirmadas'
      });
    }

    booking.status = 'checked_in';
    booking.checkIn = new Date(); // Actualizar hora real de check-in
    await booking.save();

    res.json({
      success: true,
      message: 'Check-in realizado exitosamente',
      data: { booking }
    });

  } catch (error) {
    console.error('Error en check-in:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Check-in directo (sin reserva previa)
const directCheckIn = async (req, res) => {
  try {
    const { customer, room, checkIn, checkOut, guests, paymentMethod, specialRequests, notes } = req.body;
    
    // Verificar que la habitación existe y está disponible
    const roomData = await Room.findById(room);
    if (!roomData) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }

    // Verificar disponibilidad de la habitación
    const conflictingBookings = await Booking.find({
      room: room,
      status: { $in: ['confirmed', 'checked_in'] },
      $or: [
        {
          checkIn: { $lt: new Date(checkOut) },
          checkOut: { $gt: new Date(checkIn) }
        }
      ]
    });

    if (conflictingBookings.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'La habitación no está disponible en esas fechas'
      });
    }

    // Calcular monto total
    const nights = Math.ceil(
      (new Date(checkOut) - new Date(checkIn)) / 
      (1000 * 60 * 60 * 24)
    );
    const totalAmount = roomData.price * nights;

    // Crear la reserva con check-in inmediato
    const booking = new Booking({
      customer,
      room,
      checkIn: new Date(checkIn),
      checkOut: new Date(checkOut),
      guests,
      totalAmount,
      status: 'checked_in', // Check-in inmediato
      paymentStatus: 'paid', // Asumimos pago inmediato para check-in directo
      paymentMethod,
      specialRequests,
      notes,
      source: 'walk_in',
      createdBy: req.userId || null
    });

    await booking.save();

    // Poblar datos para la respuesta
    await booking.populate('customer', 'firstName lastName email phone');
    await booking.populate('room', 'number type price');

    res.status(201).json({
      success: true,
      message: 'Check-in directo realizado exitosamente',
      data: { booking }
    });

  } catch (error) {
    console.error('Error en check-in directo:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor',
      error: error.message
    });
  }
};

// Buscar reservas para check-in
const getBookingsForCheckIn = async (req, res) => {
  try {
    const { date, customerName, bookingNumber } = req.query;
    
    const filters = {
      status: { $in: ['confirmed', 'pending'] }
    };

    // Filtrar por fecha de check-in
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      
      filters.checkIn = {
        $gte: startDate,
        $lt: endDate
      };
    }

    const bookings = await Booking.find(filters)
      .populate('customer', 'firstName lastName email phone documentNumber')
      .populate('room', 'number type price')
      .sort({ checkIn: 1 });

    // Filtrar por nombre de cliente o número de reserva si se proporciona
    let filteredBookings = bookings;
    if (customerName) {
      filteredBookings = bookings.filter(booking => 
        booking.customer.firstName.toLowerCase().includes(customerName.toLowerCase()) ||
        booking.customer.lastName.toLowerCase().includes(customerName.toLowerCase())
      );
    }
    if (bookingNumber) {
      filteredBookings = bookings.filter(booking => 
        booking.bookingNumber.toLowerCase().includes(bookingNumber.toLowerCase())
      );
    }

    res.json({
      success: true,
      data: { bookings: filteredBookings }
    });

  } catch (error) {
    console.error('Error obteniendo reservas para check-in:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Check-out
const checkOut = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Reserva no encontrada'
      });
    }

    if (booking.status !== 'checked_in') {
      return res.status(400).json({
        success: false,
        message: 'Solo se puede hacer check-out de huéspedes que han hecho check-in'
      });
    }

    booking.status = 'checked_out';
    booking.checkOut = new Date(); // Actualizar hora real de check-out
    await booking.save();

    res.json({
      success: true,
      message: 'Check-out realizado exitosamente',
      data: { booking }
    });

  } catch (error) {
    console.error('Error en check-out:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener estadísticas del dashboard
const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    // Estadísticas generales
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });
    const checkedInBookings = await Booking.countDocuments({ status: 'checked_in' });
    const totalRooms = await Room.countDocuments();
    const availableRooms = await Room.countDocuments({ isAvailable: true });

    // Reservas del mes
    const monthlyBookings = await Booking.countDocuments({
      createdAt: { $gte: startOfMonth, $lte: endOfMonth }
    });

    // Ingresos del mes
    const monthlyRevenue = await Booking.aggregate([
      {
        $match: {
          createdAt: { $gte: startOfMonth, $lte: endOfMonth },
          status: { $in: ['confirmed', 'checked_in', 'checked_out'] }
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$totalAmount' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalBookings,
        confirmedBookings,
        checkedInBookings,
        totalRooms,
        availableRooms,
        monthlyBookings,
        monthlyRevenue: monthlyRevenue[0]?.total || 0
      }
    });

  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllBookings,
  getBookingById,
  createBooking,
  updateBooking,
  deleteBooking,
  checkIn,
  directCheckIn,
  getBookingsForCheckIn,
  checkOut,
  getDashboardStats
};
