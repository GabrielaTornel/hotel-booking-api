module.exports = {
  // Configuración de email para desarrollo
  development: {
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER || 'hotelanthonys@gmail.com',
      pass: process.env.EMAIL_PASSWORD || 'your_app_password_here'
    }
  },
  
  // Configuración de email para producción
  production: {
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  },
  
  // Configuración por defecto
  default: {
    service: 'gmail',
    auth: {
      user: 'tornelgabriela@gmail.com',
      pass: 'qqoo howh qeyp vwau' // ⚠️ PEGA LA CONTRASEÑA DE 16 CARACTERES AQUÍ
    }
  }
};
