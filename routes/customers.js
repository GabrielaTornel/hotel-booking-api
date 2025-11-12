const express = require('express');
const { 
  getAllCustomers, 
  getCustomerById, 
  createCustomer, 
  updateCustomer, 
  deleteCustomer, 
  searchCustomer 
} = require('../controllers/customerController');
const { authenticateToken, requirePermission } = require('../middleware/auth');

const router = express.Router();

// GET /api/customers - Obtener todos los clientes
router.get('/', authenticateToken, requirePermission('read_bookings'), getAllCustomers);

// GET /api/customers/search - Buscar cliente por email o documento (público para reservas)
router.get('/search', searchCustomer);

// GET /api/customers/search - Buscar cliente por email o documento (requiere autenticación para admin)
router.get('/admin/search', authenticateToken, requirePermission('read_bookings'), searchCustomer);

// GET /api/customers/:id - Obtener cliente por ID
router.get('/:id', authenticateToken, requirePermission('read_bookings'), getCustomerById);

// POST /api/customers - Crear cliente (público para reservas)
router.post('/', createCustomer);

// POST /api/customers/admin - Crear cliente (requiere autenticación para admin)
router.post('/admin', authenticateToken, requirePermission('manage_customers'), createCustomer);

// PUT /api/customers/:id - Actualizar cliente
router.put('/:id', authenticateToken, requirePermission('manage_customers'), updateCustomer);

// DELETE /api/customers/:id - Eliminar cliente
router.delete('/:id', authenticateToken, requirePermission('manage_customers'), deleteCustomer);

module.exports = router;
