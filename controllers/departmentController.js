const Department = require('../models/Department');

// Obtener todos los departamentos de Perú
const getAllDepartments = async (req, res) => {
  try {
    const { search } = req.query;
    
    const filters = { 
      country: 'Peru',
      isActive: true 
    };
    
    if (search) {
      filters.name = { $regex: search, $options: 'i' };
    }

    const departments = await Department.find(filters)
      .sort({ name: 1 })
      .select('name code');

    res.json({
      success: true,
      data: { departments }
    });

  } catch (error) {
    console.error('Error obteniendo departamentos:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener departamento por código
const getDepartmentByCode = async (req, res) => {
  try {
    const { code } = req.params;
    
    const department = await Department.findOne({ 
      code: code.toUpperCase(),
      country: 'Peru',
      isActive: true 
    });

    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Departamento no encontrado'
      });
    }

    res.json({
      success: true,
      data: { department }
    });

  } catch (error) {
    console.error('Error obteniendo departamento:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

module.exports = {
  getAllDepartments,
  getDepartmentByCode
};
