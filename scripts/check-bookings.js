const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Customer = require('../models/Customer');
const Room = require('../models/Room');
require('dotenv').config();

async function checkBookings() {
  try {
    // Conectar a MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hotel-booking');
    console.log('✅ Conectado a MongoDB');

    // Obtener todas las reservas
    const bookings = await Booking.find()
      .populate('customer', 'firstName lastName email')
      .populate('room', 'number type price')
      .sort({ createdAt: -1 })
      .limit(10);

    console.log(`📊 Total de reservas encontradas: ${bookings.length}`);
    
    if (bookings.length > 0) {
      console.log('\n📋 Últimas reservas:');
      bookings.forEach((booking, index) => {
        console.log(`${index + 1}. Reserva #${booking.bookingNumber || 'N/A'}`);
        console.log(`   Cliente: ${booking.customer?.firstName} ${booking.customer?.lastName}`);
        console.log(`   Email: ${booking.customer?.email}`);
        console.log(`   Habitación: ${booking.room?.number} (${booking.room?.type})`);
        console.log(`   Fechas: ${booking.checkIn} - ${booking.checkOut}`);
        console.log(`   Estado: ${booking.status}`);
        console.log(`   Monto: $${booking.totalAmount}`);
        console.log(`   Creado: ${booking.createdAt}`);
        console.log('---');
      });
    } else {
      console.log('❌ No se encontraron reservas en la base de datos');
    }

    // Obtener todos los clientes
    const customers = await Customer.find()
      .sort({ createdAt: -1 })
      .limit(10);

    console.log(`\n👥 Total de clientes encontrados: ${customers.length}`);
    
    if (customers.length > 0) {
      console.log('\n👤 Últimos clientes:');
      customers.forEach((customer, index) => {
        console.log(`${index + 1}. ${customer.firstName} ${customer.lastName}`);
        console.log(`   Email: ${customer.email}`);
        console.log(`   Teléfono: ${customer.phone}`);
        console.log(`   Creado: ${customer.createdAt}`);
        console.log('---');
      });
    } else {
      console.log('❌ No se encontraron clientes en la base de datos');
    }
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Desconectado de MongoDB');
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  checkBookings();
}

module.exports = { checkBookings };
