const mongoose = require('mongoose');
const Country = require('../models/Country');
const Department = require('../models/Department');
require('dotenv').config();

// Lista de países principales
const countries = [
  { name: 'Perú', code: 'PE' },
  { name: 'Estados Unidos', code: 'US' },
  { name: 'México', code: 'MX' },
  { name: 'Colombia', code: 'CO' },
  { name: 'Chile', code: 'CL' },
  { name: 'Argentina', code: 'AR' },
  { name: 'Brasil', code: 'BR' },
  { name: 'Ecuador', code: 'EC' },
  { name: 'Bolivia', code: 'BO' },
  { name: 'Venezuela', code: 'VE' },
  { name: 'España', code: 'ES' },
  { name: 'Francia', code: 'FR' },
  { name: 'Alemania', code: 'DE' },
  { name: 'Italia', code: 'IT' },
  { name: 'Reino Unido', code: 'GB' },
  { name: 'Canadá', code: 'CA' },
  { name: 'Japón', code: 'JP' },
  { name: 'China', code: 'CN' },
  { name: 'Corea del Sur', code: 'KR' },
  { name: 'Australia', code: 'AU' }
];

// Departamentos de Perú
const peruDepartments = [
  { name: 'Amazonas', code: 'AMA' },
  { name: 'Áncash', code: 'ANC' },
  { name: 'Apurímac', code: 'APU' },
  { name: 'Arequipa', code: 'ARE' },
  { name: 'Ayacucho', code: 'AYA' },
  { name: 'Cajamarca', code: 'CAJ' },
  { name: 'Callao', code: 'CAL' },
  { name: 'Cusco', code: 'CUS' },
  { name: 'Huancavelica', code: 'HUV' },
  { name: 'Huánuco', code: 'HUC' },
  { name: 'Ica', code: 'ICA' },
  { name: 'Junín', code: 'JUN' },
  { name: 'La Libertad', code: 'LAL' },
  { name: 'Lambayeque', code: 'LAM' },
  { name: 'Lima', code: 'LIM' },
  { name: 'Loreto', code: 'LOR' },
  { name: 'Madre de Dios', code: 'MDD' },
  { name: 'Moquegua', code: 'MOQ' },
  { name: 'Pasco', code: 'PAS' },
  { name: 'Piura', code: 'PIU' },
  { name: 'Puno', code: 'PUN' },
  { name: 'San Martín', code: 'SAM' },
  { name: 'Tacna', code: 'TAC' },
  { name: 'Tumbes', code: 'TUM' },
  { name: 'Ucayali', code: 'UCA' }
];

async function seedData() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking');
    console.log('✅ Conectado a MongoDB');

    // Limpiar datos existentes
    await Country.deleteMany({});
    await Department.deleteMany({});
    console.log('🧹 Datos existentes eliminados');

    // Insertar países
    const insertedCountries = await Country.insertMany(countries);
    console.log(`✅ ${insertedCountries.length} países insertados`);

    // Insertar departamentos de Perú
    const insertedDepartments = await Department.insertMany(peruDepartments);
    console.log(`✅ ${insertedDepartments.length} departamentos de Perú insertados`);

    console.log('🎉 Datos sembrados exitosamente');
    
  } catch (error) {
    console.error('❌ Error sembrando datos:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  seedData();
}

module.exports = { seedData, countries, peruDepartments };
