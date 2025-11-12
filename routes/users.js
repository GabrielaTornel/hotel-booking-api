const express = require('express');
const { 
  getAllUsers, 
  getUserById, 
  updateUser, 
  deleteUser, 
  toggleUserStatus 
} = require('../controllers/userController');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// GET /api/users - Obtener todos los usuarios (solo administradores)
router.get('/', authenticateToken, requireRole('admin'), getAllUsers);

// GET /api/users/:id - Obtener usuario por ID
router.get('/:id', authenticateToken, getUserById);

// PUT /api/users/:id - Actualizar usuario
router.put('/:id', authenticateToken, updateUser);

// DELETE /api/users/:id - Eliminar usuario (solo administradores)
router.delete('/:id', authenticateToken, requireRole('admin'), deleteUser);

// PUT /api/users/:id/status - Cambiar estado de usuario (solo administradores)
router.put('/:id/status', authenticateToken, requireRole('admin'), toggleUserStatus);

module.exports = router;
