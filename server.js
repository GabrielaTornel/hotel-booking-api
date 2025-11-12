const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const config = require('./config');

// Importar rutas
const authRoutes = require('./routes/auth');
const roomRoutes = require('./routes/rooms');
const customerRoutes = require('./routes/customers');
const bookingRoutes = require('./routes/bookings');
const userRoutes = require('./routes/users');
const countryRoutes = require('./routes/countries');
const departmentRoutes = require('./routes/departments');
const nationalityRoutes = require('./routes/nationalities');
const testRoutes = require('./routes/test');
const simulationRoutes = require('./routes/simulation');
const emailTestRoutes = require('./routes/email-test');

const app = express();

// Middleware
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conectar a MongoDB
mongoose.connect(config.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Conectado a MongoDB');
})
.catch((error) => {
  console.error('❌ Error conectando a MongoDB:', error);
  process.exit(1);
});

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/users', userRoutes);
app.use('/api/countries', countryRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/nationalities', nationalityRoutes);
app.use('/api/test', testRoutes);
app.use('/api/simulation', simulationRoutes);
app.use('/api/email-test', emailTestRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({
    message: '🏨 Hotel Anthony\'s Booking API',
    version: '1.0.0',
    status: 'running',
    environment: config.NODE_ENV,
    hotel: 'Hotel Anthony\'s'
  });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: 'Error interno del servidor',
    error: config.nodeEnv === 'development' ? err.message : 'Algo salió mal'
  });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({
    message: 'Ruta no encontrada',
    path: req.originalUrl
  });
});

const PORT = config.PORT;

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`🌍 Entorno: ${config.NODE_ENV}`);
  console.log(`🔗 API URL: http://localhost:${PORT}`);
});

module.exports = app;
