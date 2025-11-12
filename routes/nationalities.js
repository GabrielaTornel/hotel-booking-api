const express = require('express');
const { getAllNationalities, getNationalityByCode } = require('../controllers/nationalityController');

const router = express.Router();

// GET /api/nationalities - Obtener todas las nacionalidades
router.get('/', getAllNationalities);

// GET /api/nationalities/:code - Obtener nacionalidad por código
router.get('/:code', getNationalityByCode);

module.exports = router;
