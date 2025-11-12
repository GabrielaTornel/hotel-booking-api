const mongoose = require('mongoose');
const Nationality = require('../models/Nationality');
require('dotenv').config();

// Lista de nacionalidades principales
const nationalities = [
  { name: 'Peruana', code: 'PE' },
  { name: 'Estadounidense', code: 'US' },
  { name: 'Mexicana', code: 'MX' },
  { name: 'Colombiana', code: 'CO' },
  { name: 'Chilena', code: 'CL' },
  { name: 'Argentina', code: 'AR' },
  { name: 'Brasileña', code: 'BR' },
  { name: 'Ecuatoriana', code: 'EC' },
  { name: 'Boliviana', code: 'BO' },
  { name: 'Venezolana', code: 'VE' },
  { name: 'Española', code: 'ES' },
  { name: 'Francesa', code: 'FR' },
  { name: 'Alemana', code: 'DE' },
  { name: 'Italiana', code: 'IT' },
  { name: 'Británica', code: 'GB' },
  { name: 'Canadiense', code: 'CA' },
  { name: 'Japonesa', code: 'JP' },
  { name: 'China', code: 'CN' },
  { name: 'Coreana', code: 'KR' },
  { name: 'Australiana', code: 'AU' },
  { name: 'Cubana', code: 'CU' },
  { name: 'Dominicana', code: 'DO' },
  { name: 'Puertorriqueña', code: 'PR' },
  { name: 'Hondureña', code: 'HN' },
  { name: 'Guatemalteca', code: 'GT' },
  { name: 'Salvadoreña', code: 'SV' },
  { name: 'Nicaragüense', code: 'NI' },
  { name: 'Costarricense', code: 'CR' },
  { name: 'Panameña', code: 'PA' },
  { name: 'Paraguaya', code: 'PY' },
  { name: 'Uruguaya', code: 'UY' },
  { name: 'Rusa', code: 'RU' },
  { name: 'Polaca', code: 'PL' },
  { name: 'Holandesa', code: 'NL' },
  { name: 'Belga', code: 'BE' },
  { name: 'Suiza', code: 'CH' },
  { name: 'Austriaca', code: 'AT' },
  { name: 'Sueca', code: 'SE' },
  { name: 'Noruega', code: 'NO' },
  { name: 'Danesa', code: 'DK' },
  { name: 'Finlandesa', code: 'FI' },
  { name: 'Portuguesa', code: 'PT' },
  { name: 'Griega', code: 'GR' },
  { name: 'Turca', code: 'TR' },
  { name: 'Israelí', code: 'IL' },
  { name: 'Libanesa', code: 'LB' },
  { name: 'Egipcia', code: 'EG' },
  { name: 'Marroquí', code: 'MA' },
  { name: 'Argelina', code: 'DZ' },
  { name: 'Tunecina', code: 'TN' },
  { name: 'Sudafricana', code: 'ZA' },
  { name: 'Nigeriana', code: 'NG' },
  { name: 'Keniata', code: 'KE' },
  { name: 'Etíope', code: 'ET' },
  { name: 'Ghanesa', code: 'GH' },
  { name: 'Senegalesa', code: 'SN' },
  { name: 'India', code: 'IN' },
  { name: 'Pakistaní', code: 'PK' },
  { name: 'Bangladesí', code: 'BD' },
  { name: 'Sri Lanka', code: 'LK' },
  { name: 'Nepalesa', code: 'NP' },
  { name: 'Butanesa', code: 'BT' },
  { name: 'Tailandesa', code: 'TH' },
  { name: 'Vietnamita', code: 'VN' },
  { name: 'Camboyana', code: 'KH' },
  { name: 'Laosiana', code: 'LA' },
  { name: 'Myanmar', code: 'MM' },
  { name: 'Malaya', code: 'MY' },
  { name: 'Singapurense', code: 'SG' },
  { name: 'Indonesa', code: 'ID' },
  { name: 'Filipina', code: 'PH' },
  { name: 'Neozelandesa', code: 'NZ' }
];

async function seedData() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking');
    console.log('✅ Conectado a MongoDB');

    // Limpiar datos existentes
    await Nationality.deleteMany({});
    console.log('🧹 Datos existentes eliminados');

    // Insertar nacionalidades
    const insertedNationalities = await Nationality.insertMany(nationalities);
    console.log(`✅ ${insertedNationalities.length} nacionalidades insertadas`);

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

module.exports = { seedData, nationalities };
