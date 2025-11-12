const express = require('express');
const { sendBookingConfirmationEmail, sendHotelNotificationEmail } = require('../services/emailService');

const router = express.Router();

// Endpoint de simulación completa
router.post('/booking-flow', async (req, res) => {
  try {
    // Datos de simulación
    const simulationBooking = {
      bookingNumber: 'HB000123',
      customer: {
        firstName: 'Gabriela',
        lastName: 'Tornel',
        email: 'gabriela.tornel@delfosti.com', // Usuario
        phone: '979793931'
      },
      room: {
        number: '101',
        type: 'single'
      },
      checkIn: new Date('2025-10-28'),
      checkOut: new Date('2025-11-01'),
      guests: {
        adults: 2,
        children: 0
      },
      status: 'pending',
      totalAmount: 320,
      specialRequests: 'Habitación con vista al mar'
    };

    console.log('🎭 === SIMULACIÓN DE FLUJO DE RESERVA ===');
    console.log('👤 Cliente:', simulationBooking.customer.firstName, simulationBooking.customer.lastName);
    console.log('📧 Email del cliente:', simulationBooking.customer.email);
    console.log('🏨 Habitación:', simulationBooking.room.number);
    console.log('💰 Total:', `$${simulationBooking.totalAmount}`);
    console.log('📅 Check-in:', simulationBooking.checkIn.toLocaleDateString('es-ES'));
    console.log('📅 Check-out:', simulationBooking.checkOut.toLocaleDateString('es-ES'));
    console.log('');

    // Simular envío de email al cliente
    console.log('📧 Enviando email de confirmación al cliente...');
    const customerEmailResult = await sendBookingConfirmationEmail(simulationBooking);
    
    if (customerEmailResult.success) {
      console.log('✅ Email enviado al cliente:', simulationBooking.customer.email);
    } else {
      console.log('❌ Error enviando email al cliente:', customerEmailResult.error);
    }

    console.log('');

    // Simular envío de email al hotel (admin)
    console.log('📧 Enviando notificación al hotel...');
    const hotelEmailResult = await sendHotelNotificationEmail(simulationBooking);
    
    if (hotelEmailResult.success) {
      console.log('✅ Notificación enviada al hotel (admin): tornelgabriela@gmail.com');
    } else {
      console.log('❌ Error enviando notificación al hotel:', hotelEmailResult.error);
    }

    console.log('');
    console.log('🎉 === SIMULACIÓN COMPLETADA ===');
    console.log('📧 Cliente recibió confirmación en: gabriela.tornel@delfosti.com');
    console.log('📧 Hotel recibió notificación en: tornelgabriela@gmail.com');
    console.log('');

    res.json({
      success: true,
      message: 'Simulación de flujo de reserva completada',
      simulation: {
        customer: {
          name: `${simulationBooking.customer.firstName} ${simulationBooking.customer.lastName}`,
          email: simulationBooking.customer.email,
          emailSent: customerEmailResult.success
        },
        hotel: {
          admin: 'tornelgabriela@gmail.com',
          notificationSent: hotelEmailResult.success
        },
        booking: {
          number: simulationBooking.bookingNumber,
          total: simulationBooking.totalAmount,
          dates: {
            checkIn: simulationBooking.checkIn.toLocaleDateString('es-ES'),
            checkOut: simulationBooking.checkOut.toLocaleDateString('es-ES')
          }
        }
      }
    });

  } catch (error) {
    console.error('❌ Error en simulación:', error);
    res.status(500).json({
      success: false,
      message: 'Error en la simulación',
      error: error.message
    });
  }
});

module.exports = router;
