const Nationality = require('../models/Nationality');

// Obtener todas las nacionalidades
const getAllNationalities = async (req, res) => {
  try {
    const { search } = req.query;
    
    const filters = { isActive: true };
    if (search) {
      filters.name = { $regex: search, $options: 'i' };
    }

    const nationalities = await Nationality.find(filters)
      .sort({ name: 1 })
      .select('name code');

    res.json({
      success: true,
      data: { nationalities }
    });

  } catch (error) {
    console.error('Error obteniendo nacionalidades:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener nacionalidad por código
const getNationalityByCode = async (req, res) => {
  try {
    const { code } = req.params;
    
    const nationality = await Nationality.findOne({ 
      code: code.toUpperCase(), 
      isActive: true 
    });

    if (!nationality) {
      return res.status(404).json({
        success: false,
        message: 'Nacionalidad no encontrada'
      });
    }

    res.json({
      success: true,
      data: { nationality }
    });

  } catch (error) {
    console.error('Error obteniendo nacionalidad:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllNationalities,
  getNationalityByCode
};
