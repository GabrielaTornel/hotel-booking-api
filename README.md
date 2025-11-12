# 🏨 Hotel Booking API

API REST para sistema de gestión de reservas hoteleras desarrollada con Node.js, Express y MongoDB.

## 🚀 Características

- **Autenticación JWT** con roles y permisos
- **Gestión de habitaciones** con disponibilidad
- **Gestión de clientes** con historial
- **Sistema de reservas** completo
- **Check-in/Check-out** automatizado
- **Dashboard** con estadísticas
- **API RESTful** bien documentada

## 📋 Requisitos

- Node.js 16+
- MongoDB 4.4+
- npm o yarn

## 🛠️ Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd hotel-booking-api
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
# Crear archivo .env basado en .env.example
cp .env.example .env
```

4. **Configurar MongoDB**
- Asegúrate de que MongoDB esté ejecutándose
- Actualiza la URI en el archivo `.env`

5. **Ejecutar la aplicación**
```bash
# Desarrollo
npm run dev

# Producción
npm start
```

## 🔧 Configuración

### Variables de Entorno

```env
# Servidor
PORT=3000
NODE_ENV=development

# Base de datos
MONGODB_URI=mongodb://localhost:27017/hotel-booking

# JWT
JWT_SECRET=tu_jwt_secret_muy_seguro

# Hotel
HOTEL_NAME=Hotel Paradise
HOTEL_EMAIL=info@hotelanthonys.com
HOTEL_PHONE=+1234567890
```

## 📚 API Endpoints

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario (admin)
- `GET /api/auth/profile` - Obtener perfil

### Habitaciones
- `GET /api/rooms` - Listar habitaciones
- `GET /api/rooms/availability` - Verificar disponibilidad
- `GET /api/rooms/:id` - Obtener habitación
- `POST /api/rooms` - Crear habitación
- `PUT /api/rooms/:id` - Actualizar habitación
- `DELETE /api/rooms/:id` - Eliminar habitación

### Clientes
- `GET /api/customers` - Listar clientes
- `GET /api/customers/search` - Buscar cliente
- `GET /api/customers/:id` - Obtener cliente
- `POST /api/customers` - Crear cliente
- `PUT /api/customers/:id` - Actualizar cliente
- `DELETE /api/customers/:id` - Eliminar cliente

### Reservas
- `GET /api/bookings` - Listar reservas
- `GET /api/bookings/dashboard` - Estadísticas
- `GET /api/bookings/:id` - Obtener reserva
- `POST /api/bookings` - Crear reserva
- `PUT /api/bookings/:id` - Actualizar reserva
- `DELETE /api/bookings/:id` - Eliminar reserva
- `POST /api/bookings/:id/checkin` - Check-in
- `POST /api/bookings/:id/checkout` - Check-out

### Usuarios
- `GET /api/users` - Listar usuarios
- `GET /api/users/:id` - Obtener usuario
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `PUT /api/users/:id/status` - Cambiar estado

## 🔐 Autenticación

La API utiliza JWT (JSON Web Tokens) para autenticación. Incluye el token en el header:

```
Authorization: Bearer <token>
```

## 👥 Roles y Permisos

### Roles
- **admin**: Acceso completo
- **manager**: Gestión de reservas y habitaciones
- **receptionist**: Check-in/check-out, consultas
- **housekeeping**: Solo consultas

### Permisos
- `read_bookings`: Ver reservas
- `write_bookings`: Crear/editar reservas
- `manage_rooms`: Gestión de habitaciones
- `manage_customers`: Gestión de clientes
- `view_reports`: Ver reportes
- `manage_users`: Gestión de usuarios

## 📊 Modelos de Datos

### Habitación (Room)
```javascript
{
  number: String,
  type: String, // single, double, suite, family
  price: Number,
  capacity: Number,
  amenities: [String],
  images: [String],
  isAvailable: Boolean,
  description: String,
  floor: Number
}
```

### Cliente (Customer)
```javascript
{
  firstName: String,
  lastName: String,
  email: String,
  phone: String,
  documentType: String,
  documentNumber: String,
  nationality: String,
  birthDate: Date,
  address: Object,
  preferences: Object,
  loyaltyPoints: Number
}
```

### Reserva (Booking)
```javascript
{
  bookingNumber: String,
  customer: ObjectId,
  room: ObjectId,
  checkIn: Date,
  checkOut: Date,
  guests: Object,
  status: String,
  totalAmount: Number,
  paymentStatus: String,
  paymentMethod: String,
  specialRequests: String,
  notes: String,
  source: String
}
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Tests con coverage
npm run test:coverage
```

## 📝 Scripts Disponibles

- `npm start` - Ejecutar en producción
- `npm run dev` - Ejecutar en desarrollo
- `npm test` - Ejecutar tests

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 📞 Soporte

Para soporte, envía un email a [soporte@hotelanthonys.com](mailto:soporte@hotelanthonys.com)
