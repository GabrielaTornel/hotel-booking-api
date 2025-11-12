const express = require('express');
const { login, register, getProfile } = require('../controllers/authController');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/auth/login
router.post('/login', login);

// POST /api/auth/register (solo administradores)
router.post('/register', authenticateToken, requireRole('admin'), register);

// GET /api/auth/profile
router.get('/profile', authenticateToken, getProfile);

module.exports = router;
