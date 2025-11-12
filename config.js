module.exports = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking',
  JWT_SECRET: process.env.JWT_SECRET || 'hotel_booking_jwt_secret_key_2024_very_secure',
  NODE_ENV: process.env.NODE_ENV || 'development',
  CORS_ORIGIN: process.env.CORS_ORIGIN || true // Permitir todos los orígenes en desarrollo
};