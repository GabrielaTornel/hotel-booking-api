const express = require('express');
const { getAllDepartments, getDepartmentByCode } = require('../controllers/departmentController');

const router = express.Router();

// GET /api/departments - Obtener todos los departamentos de Perú
router.get('/', getAllDepartments);

// GET /api/departments/:code - Obtener departamento por código
router.get('/:code', getDepartmentByCode);

module.exports = router;
