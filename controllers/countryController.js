const Country = require('../models/Country');

// Obtener todos los países
const getAllCountries = async (req, res) => {
  try {
    const { search } = req.query;
    
    const filters = { isActive: true };
    if (search) {
      filters.name = { $regex: search, $options: 'i' };
    }

    const countries = await Country.find(filters)
      .sort({ name: 1 })
      .select('name code');

    res.json({
      success: true,
      data: { countries }
    });

  } catch (error) {
    console.error('Error obteniendo países:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener país por código
const getCountryByCode = async (req, res) => {
  try {
    const { code } = req.params;
    
    const country = await Country.findOne({ 
      code: code.toUpperCase(), 
      isActive: true 
    });

    if (!country) {
      return res.status(404).json({
        success: false,
        message: 'País no encontrado'
      });
    }

    res.json({
      success: true,
      data: { country }
    });

  } catch (error) {
    console.error('Error obteniendo país:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllCountries,
  getCountryByCode
};
