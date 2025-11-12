const express = require('express');
const { sendBookingConfirmationEmail } = require('../services/emailService');

const router = express.Router();

// Endpoint de prueba para emails (solo para desarrollo)
router.post('/email', async (req, res) => {
  try {
    // Datos de prueba
    const testBooking = {
      bookingNumber: 'HB000001',
      customer: {
        firstName: 'Gabriela',
        lastName: 'Tornel',
        email: 'tornel@gmail.com',
        phone: '979793931'
      },
      room: {
        number: '101',
        type: 'single'
      },
      checkIn: new Date('2025-10-26'),
      checkOut: new Date('2025-10-30'),
      guests: {
        adults: 2,
        children: 0
      },
      status: 'pending',
      totalAmount: 320,
      specialRequests: 'Habitación en piso alto'
    };

    const result = await sendBookingConfirmationEmail(testBooking);
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Email de prueba enviado exitosamente',
        messageId: result.messageId
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error enviando email de prueba',
        error: result.error
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error en el endpoint de prueba',
      error: error.message
    });
  }
});

module.exports = router;
