const mongoose = require('mongoose');
const Room = require('../models/Room');

// Script para actualizar habitaciones existentes con moneda por defecto
async function updateRoomsCurrency() {
  try {
    // Conectar a la base de datos
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking');
    console.log('✅ Conectado a la base de datos');

    // Actualizar todas las habitaciones que no tengan el campo currency
    const result = await Room.updateMany(
      { currency: { $exists: false } },
      { $set: { currency: 'USD' } }
    );

    console.log(`✅ Actualizadas ${result.modifiedCount} habitaciones con moneda USD por defecto`);
    
    // Mostrar todas las habitaciones para verificar
    const rooms = await Room.find({});
    console.log('\n📋 Habitaciones actuales:');
    rooms.forEach(room => {
      console.log(`- Habitación ${room.number}: ${room.currency} ${room.price}`);
    });

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de la base de datos');
  }
}

// Ejecutar el script
updateRoomsCurrency();
