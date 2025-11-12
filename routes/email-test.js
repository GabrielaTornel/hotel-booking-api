const express = require('express');
const nodemailer = require('nodemailer');

const router = express.Router();

// Endpoint de prueba detallado para emails
router.post('/detailed-test', async (req, res) => {
  try {
    console.log('🔍 === PRUEBA DETALLADA DE EMAIL ===');
    
    // Configuración directa
    const config = {
      service: 'gmail',
      auth: {
        user: 'tornelgabriela@gmail.com',
        pass: 'qqoo howh qeyp vwau'
      }
    };
    
    console.log('📧 Configuración:', {
      service: config.service,
      user: config.auth.user,
      pass: config.auth.pass.substring(0, 4) + '...' // Solo mostrar primeros 4 caracteres
    });
    
    // Crear transporter
    const transporter = nodemailer.createTransport(config);
    
    console.log('🔧 Transporter creado');
    
    // Verificar conexión
    console.log('🔍 Verificando conexión...');
    await transporter.verify();
    console.log('✅ Conexión verificada exitosamente');
    
    // Configurar email de prueba
    const mailOptions = {
      from: 'Hotel Anthony\'s <tornelgabriela@gmail.com>',
      to: 'gabriela.tornel@delfosti.com',
      subject: 'Prueba de Email - Hotel Anthony\'s',
      html: `
        <h2>🎉 ¡Email de Prueba Exitoso!</h2>
        <p>Este es un email de prueba del sistema de reservas del Hotel Anthony's.</p>
        <p><strong>Fecha:</strong> ${new Date().toLocaleString('es-ES')}</p>
        <p><strong>Desde:</strong> tornelgabriela@gmail.com</p>
        <p><strong>Para:</strong> gabriela.tornel@delfosti.com</p>
        <hr>
        <p><em>Si recibes este email, el sistema está funcionando correctamente.</em></p>
      `,
      text: `
        ¡Email de Prueba Exitoso!
        
        Este es un email de prueba del sistema de reservas del Hotel Anthony's.
        
        Fecha: ${new Date().toLocaleString('es-ES')}
        Desde: tornelgabriela@gmail.com
        Para: gabriela.tornel@delfosti.com
        
        Si recibes este email, el sistema está funcionando correctamente.
      `
    };
    
    console.log('📧 Enviando email de prueba...');
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Email enviado exitosamente:', result.messageId);
    
    res.json({
      success: true,
      message: 'Email de prueba enviado exitosamente',
      details: {
        messageId: result.messageId,
        from: mailOptions.from,
        to: mailOptions.to,
        subject: mailOptions.subject
      }
    });
    
  } catch (error) {
    console.error('❌ Error en prueba detallada:', error);
    
    res.status(500).json({
      success: false,
      message: 'Error en prueba de email',
      error: {
        message: error.message,
        code: error.code,
        response: error.response
      }
    });
  }
});

module.exports = router;
