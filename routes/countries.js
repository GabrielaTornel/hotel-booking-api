const express = require('express');
const { getAllCountries, getCountryByCode } = require('../controllers/countryController');

const router = express.Router();

// GET /api/countries - Obtener todos los países
router.get('/', getAllCountries);

// GET /api/countries/:code - Obtener país por código
router.get('/:code', getCountryByCode);

module.exports = router;
