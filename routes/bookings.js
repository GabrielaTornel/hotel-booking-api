const express = require('express');
const { 
  getAllBookings, 
  getBookingById, 
  createBooking, 
  updateBooking, 
  deleteBooking,
  checkIn,
  directCheckIn,
  getBookingsForCheckIn,
  checkOut,
  getDashboardStats
} = require('../controllers/bookingController');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// GET /api/bookings/dashboard - Obtener estadísticas del dashboard
router.get('/dashboard', authenticateToken, requirePermission('read_bookings'), getDashboardStats);

// POST /api/bookings - Crear reserva (público para clientes)
router.post('/', createBooking);

// POST /api/bookings/admin - Crear reserva (requiere autenticación para admin)
router.post('/admin', authenticateToken, requirePermission('write_bookings'), createBooking);

// GET /api/bookings - Obtener todas las reservas
router.get('/', authenticateToken, requirePermission('read_bookings'), getAllBookings);

// GET /api/bookings/:id - Obtener reserva por ID
router.get('/:id', authenticateToken, requirePermission('read_bookings'), getBookingById);

// PUT /api/bookings/:id - Actualizar reserva
router.put('/:id', authenticateToken, requirePermission('write_bookings'), updateBooking);

// DELETE /api/bookings/:id - Eliminar reserva
router.delete('/:id', authenticateToken, requirePermission('write_bookings'), deleteBooking);

// GET /api/bookings/checkin/available - Obtener reservas disponibles para check-in
router.get('/checkin/available', authenticateToken, requirePermission('read_bookings'), getBookingsForCheckIn);

// POST /api/bookings/:id/checkin - Check-in de reserva existente
router.post('/:id/checkin', authenticateToken, requirePermission('write_bookings'), checkIn);

// POST /api/bookings/checkin/direct - Check-in directo (sin reserva previa)
router.post('/checkin/direct', authenticateToken, requirePermission('write_bookings'), directCheckIn);

// POST /api/bookings/:id/checkout - Check-out
router.post('/:id/checkout', authenticateToken, requirePermission('write_bookings'), checkOut);

module.exports = router;
