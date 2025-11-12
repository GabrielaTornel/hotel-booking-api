const express = require('express');
const { 
  getAllRooms, 
  getRoomById, 
  createRoom, 
  updateRoom, 
  deleteRoom, 
  checkAvailability 
} = require('../controllers/roomController');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// GET /api/rooms - Obtener todas las habitaciones (público para consulta)
router.get('/', getAllRooms);

// GET /api/rooms/availability - Verificar disponibilidad (público)
router.get('/availability', checkAvailability);

// GET /api/rooms/:id - Obtener habitación por ID (público)
router.get('/:id', getRoomById);

// POST /api/rooms - Crear habitación (requiere autenticación)
router.post('/', authenticateToken, requirePermission('manage_rooms'), createRoom);

// PUT /api/rooms/:id - Actualizar habitación (requiere autenticación)
router.put('/:id', authenticateToken, requirePermission('manage_rooms'), updateRoom);

// DELETE /api/rooms/:id - Eliminar habitación (requiere autenticación)
router.delete('/:id', authenticateToken, requirePermission('manage_rooms'), deleteRoom);

module.exports = router;
