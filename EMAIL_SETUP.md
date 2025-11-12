# Configuración de Email - Hotel Anthony's

## Configuración para Desarrollo

Para que el sistema de emails funcione, necesitas configurar las credenciales de email.

### Opción 1: Gmail (Recomendado para desarrollo)

1. **Crear una cuenta de Gmail** para el hotel:
   - Email: `hotelanthonys@gmail.com`
   - Contraseña: [crear una contraseña segura]

2. **Habilitar la verificación en 2 pasos** en la cuenta de Gmail

3. **Generar una contraseña de aplicación**:
   - Ve a Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Genera una contraseña para "Mail"

4. **Configurar las variables de entorno**:
   ```bash
   EMAIL_USER=hotelanthonys@gmail.com
   EMAIL_PASSWORD=tu_app_password_aqui
   EMAIL_FROM=Hotel Anthony's <noreply@hotelanthonys.com>
   HOTEL_EMAIL=reservas@hotelanthonys.com
   ```

### Opción 2: Servicios de Email Profesionales (Recomendado para producción)

#### SendGrid
```javascript
// En config/email.js
production: {
  service: 'sendgrid',
  auth: {
    user: 'apikey',
    pass: process.env.SENDGRID_API_KEY
  }
}
```

#### Mailgun
```javascript
// En config/email.js
production: {
  service: 'mailgun',
  auth: {
    user: process.env.MAILGUN_USER,
    pass: process.env.MAILGUN_PASSWORD
  }
}
```

## Configuración Actual

El sistema está configurado para usar Gmail en desarrollo. Para activar el envío de emails:

1. **Configura las credenciales** en `config/email.js`
2. **O configura las variables de entorno**:
   ```bash
   export EMAIL_USER=tu_email@gmail.com
   export EMAIL_PASSWORD=tu_app_password
   ```

## Prueba del Sistema

Una vez configurado, el sistema enviará automáticamente:
- ✅ Email de confirmación al cliente
- ✅ Email de notificación al hotel

## Troubleshooting

### Error: "Invalid login"
- Verifica que la contraseña de aplicación sea correcta
- Asegúrate de que la verificación en 2 pasos esté habilitada

### Error: "Less secure app access"
- Gmail ya no permite "less secure apps"
- Usa contraseñas de aplicación en su lugar

### Error: "Authentication failed"
- Verifica que las credenciales sean correctas
- Asegúrate de que la cuenta tenga permisos para enviar emails

## Notas Importantes

- ⚠️ **Nunca subas las credenciales reales al repositorio**
- 🔒 **Usa variables de entorno para las credenciales**
- 📧 **Para producción, usa servicios profesionales como SendGrid o Mailgun**
- 🧪 **Para testing, puedes usar servicios como Mailtrap**
