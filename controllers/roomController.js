const Room = require('../models/Room');

// Obtener todas las habitaciones
const getAllRooms = async (req, res) => {
  try {
    const { type, minPrice, maxPrice, available, page = 1, limit = 10 } = req.query;
    
    // Construir filtros
    const filters = {};
    
    if (type) filters.type = type;
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }
    if (available !== undefined) filters.isAvailable = available === 'true';

    const rooms = await Room.find(filters)
      .sort({ price: 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Room.countDocuments(filters);

    res.json({
      success: true,
      data: {
        rooms,
        pagination: {
          current: Number(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });

  } catch (error) {
    console.error('Error obteniendo habitaciones:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener habitación por ID
const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);
    
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }

    res.json({
      success: true,
      data: { room }
    });

  } catch (error) {
    console.error('Error obteniendo habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Crear nueva habitación
const createRoom = async (req, res) => {
  try {
    const roomData = req.body;
    
    // Verificar si ya existe una habitación con ese número
    const existingRoom = await Room.findOne({ number: roomData.number });
    if (existingRoom) {
      return res.status(400).json({
        success: false,
        message: 'Ya existe una habitación con ese número'
      });
    }

    const room = new Room(roomData);
    await room.save();

    res.status(201).json({
      success: true,
      message: 'Habitación creada exitosamente',
      data: { room }
    });

  } catch (error) {
    console.error('Error creando habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Actualizar habitación
const updateRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Si se está cambiando el número, verificar que no exista
    if (updateData.number) {
      const existingRoom = await Room.findOne({ 
        number: updateData.number, 
        _id: { $ne: id } 
      });
      if (existingRoom) {
        return res.status(400).json({
          success: false,
          message: 'Ya existe una habitación con ese número'
        });
      }
    }

    const room = await Room.findByIdAndUpdate(
      id, 
      updateData, 
      { new: true, runValidators: true }
    );

    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Habitación actualizada exitosamente',
      data: { room }
    });

  } catch (error) {
    console.error('Error actualizando habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Eliminar habitación
const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Habitación no encontrada'
      });
    }

    res.json({
      success: true,
      message: 'Habitación eliminada exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando habitación:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Verificar disponibilidad de habitaciones
const checkAvailability = async (req, res) => {
  try {
    const { checkIn, checkOut, type } = req.query;
    
    if (!checkIn || !checkOut) {
      return res.status(400).json({
        success: false,
        message: 'Fechas de check-in y check-out son requeridas'
      });
    }

    const startDate = new Date(checkIn);
    const endDate = new Date(checkOut);

    // Construir filtros
    const filters = { isAvailable: true };
    if (type) filters.type = type;

    // TODO: Implementar lógica para verificar conflictos con reservas existentes
    // Por ahora solo devolvemos habitaciones disponibles
    const availableRooms = await Room.find(filters);

    res.json({
      success: true,
      data: {
        availableRooms,
        checkIn: startDate,
        checkOut: endDate,
        nights: Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
      }
    });

  } catch (error) {
    console.error('Error verificando disponibilidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllRooms,
  getRoomById,
  createRoom,
  updateRoom,
  deleteRoom,
  checkAvailability
};
