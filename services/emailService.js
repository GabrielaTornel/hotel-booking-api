const nodemailer = require('nodemailer');
const config = require('../config');
const emailConfig = require('../config/email');

// Configurar el transporter de nodemailer
const createTransporter = () => {
  // Para desarrollo, usamos Gmail con App Password
  // En producción, usar un servicio como SendGrid, Mailgun, etc.
  const env = process.env.NODE_ENV || 'development';
  const configToUse = emailConfig[env] || emailConfig.default;
  
  return nodemailer.createTransport(configToUse);
};

// Plantilla de email para confirmación de reserva
const createBookingConfirmationEmail = (booking) => {
  const checkInDate = new Date(booking.checkIn).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const checkOutDate = new Date(booking.checkOut).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return {
    subject: `Confirmación de Reserva - ${booking.bookingNumber}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Confirmación de Reserva - Hotel Anthony's</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #2563eb; color: white; padding: 20px; text-align: center; }
          .content { background: #f8fafc; padding: 20px; }
          .booking-details { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; }
          .footer { background: #1e293b; color: white; padding: 20px; text-align: center; font-size: 14px; }
          .highlight { color: #2563eb; font-weight: bold; }
          .total { font-size: 18px; font-weight: bold; color: #059669; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🏨 Hotel Anthony's</h1>
            <h2>Confirmación de Reserva</h2>
          </div>
          
          <div class="content">
            <p>Estimado/a <strong>${booking.customer.firstName} ${booking.customer.lastName}</strong>,</p>
            
            <p>¡Gracias por elegir Hotel Anthony's! Tu reserva ha sido confirmada exitosamente.</p>
            
            <div class="booking-details">
              <h3>📋 Detalles de tu Reserva</h3>
              <p><strong>Número de Reserva:</strong> <span class="highlight">${booking.bookingNumber}</span></p>
              <p><strong>Cliente:</strong> ${booking.customer.firstName} ${booking.customer.lastName}</p>
              <p><strong>Email:</strong> ${booking.customer.email}</p>
              <p><strong>Teléfono:</strong> ${booking.customer.phone}</p>
              <p><strong>Habitación:</strong> ${booking.room.number} - ${booking.room.type}</p>
              <p><strong>Check-in:</strong> ${checkInDate}</p>
              <p><strong>Check-out:</strong> ${checkOutDate}</p>
              <p><strong>Huéspedes:</strong> ${booking.guests.adults} adultos, ${booking.guests.children} niños</p>
              ${booking.specialRequests ? `<p><strong>Solicitudes especiales:</strong> ${booking.specialRequests}</p>` : ''}
              <p><strong>Estado:</strong> ${booking.status === 'pending' ? 'Pendiente' : 'Confirmada'}</p>
              <p class="total">Total: $${booking.totalAmount}</p>
            </div>
            
            <div class="booking-details">
              <h3>ℹ️ Información Importante</h3>
              <ul>
                <li>Por favor, presenta tu documento de identidad al hacer check-in</li>
                <li>El check-in está disponible a partir de las 15:00 horas</li>
                <li>El check-out debe realizarse antes de las 12:00 horas</li>
                <li>Si tienes alguna solicitud especial, la hemos registrado y la tendremos en cuenta</li>
              </ul>
            </div>
            
            <div class="booking-details">
              <h3>📞 Información de Contacto</h3>
              <p><strong>Hotel Anthony's</strong></p>
              <p>Jirón Torres Paz 820 - Cercado de Lima</p>
              <p>Teléfono: 01 3328310</p>
              <p>Email: reservas@hotelanthonys.com</p>
              <p><strong>Recepción 24/7</strong> - Disponible las 24 horas para cualquier consulta</p>
            </div>
          </div>
          
          <div class="footer">
            <p>Hotel Anthony's - Tu hogar lejos de casa</p>
            <p>Este es un email automático, por favor no responder a este mensaje.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `
      Confirmación de Reserva - Hotel Anthony's
      
      Estimado/a ${booking.customer.firstName} ${booking.customer.lastName},
      
      ¡Gracias por elegir Hotel Anthony's! Tu reserva ha sido confirmada exitosamente.
      
      Detalles de tu Reserva:
      - Número de Reserva: ${booking.bookingNumber}
      - Cliente: ${booking.customer.firstName} ${booking.customer.lastName}
      - Email: ${booking.customer.email}
      - Teléfono: ${booking.customer.phone}
      - Habitación: ${booking.room.number} - ${booking.room.type}
      - Check-in: ${checkInDate}
      - Check-out: ${checkOutDate}
      - Huéspedes: ${booking.guests.adults} adultos, ${booking.guests.children} niños
      ${booking.specialRequests ? `- Solicitudes especiales: ${booking.specialRequests}` : ''}
      - Estado: ${booking.status === 'pending' ? 'Pendiente' : 'Confirmada'}
      - Total: $${booking.totalAmount}
      
      Información Importante:
      - Por favor, presenta tu documento de identidad al hacer check-in
      - El check-in está disponible a partir de las 15:00 horas
      - El check-out debe realizarse antes de las 12:00 horas
      - Si tienes alguna solicitud especial, la hemos registrado y la tendremos en cuenta
      
      Información de Contacto:
      Hotel Anthony's
      Jirón Torres Paz 820 - Cercado de Lima
      Teléfono: 01 3328310
      Email: reservas@hotelanthonys.com
      Recepción 24/7 - Disponible las 24 horas para cualquier consulta
      
      Hotel Anthony's - Tu hogar lejos de casa
      Este es un email automático, por favor no responder a este mensaje.
    `
  };
};

// Función para enviar email de confirmación de reserva
const sendBookingConfirmationEmail = async (booking) => {
  try {
    // Para desarrollo, simular el envío exitoso (comentado para envío real)
    // if (process.env.NODE_ENV === 'development' || !process.env.EMAIL_USER) {
    //   console.log('📧 [SIMULADO] Email de confirmación enviado a:', booking.customer.email);
    //   console.log('📧 [SIMULADO] Asunto:', `Confirmación de Reserva - ${booking.bookingNumber}`);
    //   console.log('📧 [SIMULADO] Cliente:', `${booking.customer.firstName} ${booking.customer.lastName}`);
    //   console.log('📧 [SIMULADO] Total:', `$${booking.totalAmount}`);
    //   return { success: true, messageId: 'simulated-' + Date.now() };
    // }
    
    const transporter = createTransporter();
    const emailContent = createBookingConfirmationEmail(booking);
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Hotel Anthony\'s <noreply@hotelanthonys.com>',
      to: booking.customer.email,
      subject: emailContent.subject,
      html: emailContent.html,
      text: emailContent.text
    };
    
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email de confirmación enviado:', result.messageId);
    return { success: true, messageId: result.messageId };
    
  } catch (error) {
    console.error('❌ Error enviando email de confirmación:', error);
    return { success: false, error: error.message };
  }
};

// Función para enviar email de notificación al hotel
const sendHotelNotificationEmail = async (booking) => {
  try {
    // Para desarrollo, simular el envío exitoso (comentado para envío real)
    // if (process.env.NODE_ENV === 'development' || !process.env.EMAIL_USER) {
    //   console.log('📧 [SIMULADO] Email de notificación al hotel enviado');
    //   console.log('📧 [SIMULADO] Nueva Reserva:', booking.bookingNumber);
    //   console.log('📧 [SIMULADO] Cliente:', `${booking.customer.firstName} ${booking.customer.lastName}`);
    //   console.log('📧 [SIMULADO] Habitación:', booking.room.number);
    //   console.log('📧 [SIMULADO] Total:', `$${booking.totalAmount}`);
    //   return { success: true, messageId: 'simulated-hotel-' + Date.now() };
    // }
    
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Hotel Anthony\'s <noreply@hotelanthonys.com>',
      to: process.env.HOTEL_EMAIL || 'reservas@hotelanthonys.com',
      subject: `Nueva Reserva - ${booking.bookingNumber}`,
      html: `
        <h2>Nueva Reserva Recibida</h2>
        <p><strong>Número de Reserva:</strong> ${booking.bookingNumber}</p>
        <p><strong>Cliente:</strong> ${booking.customer.firstName} ${booking.customer.lastName}</p>
        <p><strong>Email:</strong> ${booking.customer.email}</p>
        <p><strong>Teléfono:</strong> ${booking.customer.phone}</p>
        <p><strong>Habitación:</strong> ${booking.room.number}</p>
        <p><strong>Check-in:</strong> ${new Date(booking.checkIn).toLocaleDateString('es-ES')}</p>
        <p><strong>Check-out:</strong> ${new Date(booking.checkOut).toLocaleDateString('es-ES')}</p>
        <p><strong>Total:</strong> $${booking.totalAmount}</p>
        ${booking.specialRequests ? `<p><strong>Solicitudes especiales:</strong> ${booking.specialRequests}</p>` : ''}
      `
    };
    
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email de notificación al hotel enviado:', result.messageId);
    return { success: true, messageId: result.messageId };
    
  } catch (error) {
    console.error('❌ Error enviando email de notificación al hotel:', error);
    return { success: false, error: error.message };
  }
};

module.exports = {
  sendBookingConfirmationEmail,
  sendHotelNotificationEmail
};
