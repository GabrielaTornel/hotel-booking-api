const axios = require('axios');

const API_BASE_URL = 'http://localhost:3000/api';

async function testAPI() {
  try {
    console.log('🧪 Probando API...\n');

    // Test 1: Obtener clientes
    console.log('1️⃣ Probando GET /customers...');
    try {
      const customersResponse = await axios.get(`${API_BASE_URL}/customers`);
      console.log('✅ Clientes obtenidos:', customersResponse.data.data.customers.length);
      if (customersResponse.data.data.customers.length > 0) {
        const lastCustomer = customersResponse.data.data.customers[0];
        console.log('   Último cliente:', lastCustomer.firstName, lastCustomer.lastName);
      }
    } catch (error) {
      console.log('❌ Error obteniendo clientes:', error.response?.data || error.message);
    }

    console.log('\n');

    // Test 2: Obtener reservas
    console.log('2️⃣ Probando GET /bookings...');
    try {
      const bookingsResponse = await axios.get(`${API_BASE_URL}/bookings`);
      console.log('✅ Reservas obtenidas:', bookingsResponse.data.data.bookings.length);
      if (bookingsResponse.data.data.bookings.length > 0) {
        const lastBooking = bookingsResponse.data.data.bookings[0];
        console.log('   Última reserva:', lastBooking.bookingNumber, '- Cliente:', lastBooking.customer?.firstName);
      }
    } catch (error) {
      console.log('❌ Error obteniendo reservas:', error.response?.data || error.message);
    }

    console.log('\n');

    // Test 3: Obtener habitaciones
    console.log('3️⃣ Probando GET /rooms...');
    try {
      const roomsResponse = await axios.get(`${API_BASE_URL}/rooms`);
      console.log('✅ Habitaciones obtenidas:', roomsResponse.data.data.rooms.length);
    } catch (error) {
      console.log('❌ Error obteniendo habitaciones:', error.response?.data || error.message);
    }

    console.log('\n');

    // Test 4: Obtener nacionalidades
    console.log('4️⃣ Probando GET /nationalities...');
    try {
      const nationalitiesResponse = await axios.get(`${API_BASE_URL}/nationalities`);
      console.log('✅ Nacionalidades obtenidas:', nationalitiesResponse.data.data.nationalities.length);
    } catch (error) {
      console.log('❌ Error obteniendo nacionalidades:', error.response?.data || error.message);
    }

  } catch (error) {
    console.error('❌ Error general:', error.message);
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  testAPI();
}

module.exports = { testAPI };
