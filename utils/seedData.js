const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const config = require('../config');
const User = require('../models/User');
const Room = require('../models/Room');
const Customer = require('../models/Customer');

// Conectar a MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    process.exit(1);
  }
};

// Datos de usuarios iniciales
const users = [
  {
    username: 'admin',
    email: 'admin@hotelanthonys.com',
    password: 'admin123',
    firstName: 'Administrador',
    lastName: 'Sistema',
    role: 'admin',
    phone: '+1234567890',
    permissions: ['read_bookings', 'write_bookings', 'manage_rooms', 'manage_customers', 'view_reports', 'manage_users']
  },
  {
    username: 'manager',
    email: 'manager@hotelanthonys.com',
    password: 'manager123',
    firstName: 'Juan',
    lastName: 'Pérez',
    role: 'manager',
    phone: '+1234567891',
    permissions: ['read_bookings', 'write_bookings', 'manage_rooms', 'manage_customers', 'view_reports']
  },
  {
    username: 'reception',
    email: 'reception@hotelanthonys.com',
    password: 'reception123',
    firstName: 'María',
    lastName: 'García',
    role: 'receptionist',
    phone: '+1234567892',
    permissions: ['read_bookings', 'write_bookings']
  }
];

// Datos de habitaciones
const rooms = [
  {
    number: '101',
    type: 'single',
    price: 80,
    capacity: 1,
    amenities: ['WiFi', 'TV', 'Aire acondicionado'],
    images: ['room101-1.jpg', 'room101-2.jpg'],
    isAvailable: true,
    description: 'Habitación individual con vista al jardín',
    floor: 1
  },
  {
    number: '102',
    type: 'double',
    price: 120,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Aire acondicionado', 'Minibar'],
    images: ['room102-1.jpg', 'room102-2.jpg'],
    isAvailable: true,
    description: 'Habitación doble con balcón',
    floor: 1
  },
  {
    number: '201',
    type: 'suite',
    price: 200,
    capacity: 4,
    amenities: ['WiFi', 'TV', 'Aire acondicionado', 'Minibar', 'Jacuzzi'],
    images: ['room201-1.jpg', 'room201-2.jpg'],
    isAvailable: true,
    description: 'Suite de lujo con jacuzzi privado',
    floor: 2
  },
  {
    number: '202',
    type: 'family',
    price: 150,
    capacity: 4,
    amenities: ['WiFi', 'TV', 'Aire acondicionado', 'Cuna'],
    images: ['room202-1.jpg', 'room202-2.jpg'],
    isAvailable: true,
    description: 'Habitación familiar ideal para familias',
    floor: 2
  },
  {
    number: '301',
    type: 'double',
    price: 130,
    capacity: 2,
    amenities: ['WiFi', 'TV', 'Aire acondicionado', 'Minibar', 'Vista al mar'],
    images: ['room301-1.jpg', 'room301-2.jpg'],
    isAvailable: true,
    description: 'Habitación doble con vista al mar',
    floor: 3
  }
];

// Datos de clientes de ejemplo
const customers = [
  {
    firstName: 'Carlos',
    lastName: 'Rodríguez',
    email: 'carlos.rodriguez@email.com',
    phone: '+1234567893',
    documentType: 'passport',
    documentNumber: 'P123456789',
    nationality: 'España',
    birthDate: new Date('1985-05-15'),
    address: {
      street: 'Calle Mayor 123',
      city: 'Madrid',
      country: 'España',
      postalCode: '28001'
    },
    preferences: {
      smoking: false,
      specialRequests: 'Habitación en planta baja'
    }
  },
  {
    firstName: 'Ana',
    lastName: 'Martín',
    email: 'ana.martin@email.com',
    phone: '+1234567894',
    documentType: 'id',
    documentNumber: '12345678A',
    nationality: 'España',
    birthDate: new Date('1990-08-22'),
    address: {
      street: 'Avenida de la Paz 456',
      city: 'Barcelona',
      country: 'España',
      postalCode: '08001'
    },
    preferences: {
      smoking: false,
      specialRequests: 'Cuna para bebé'
    }
  }
];

// Función para crear usuarios
const createUsers = async () => {
  console.log('👥 Creando usuarios...');
  
  for (const userData of users) {
    try {
      // Verificar si el usuario ya existe
      const existingUser = await User.findOne({ email: userData.email });
      if (existingUser) {
        console.log(`⚠️  Usuario ${userData.email} ya existe`);
        continue;
      }

      const user = new User(userData);

      await user.save();
      console.log(`✅ Usuario ${userData.email} creado`);
    } catch (error) {
      console.error(`❌ Error creando usuario ${userData.email}:`, error.message);
    }
  }
};

// Función para crear habitaciones
const createRooms = async () => {
  console.log('🏨 Creando habitaciones...');
  
  for (const roomData of rooms) {
    try {
      // Verificar si la habitación ya existe
      const existingRoom = await Room.findOne({ number: roomData.number });
      if (existingRoom) {
        console.log(`⚠️  Habitación ${roomData.number} ya existe`);
        continue;
      }

      const room = new Room(roomData);
      await room.save();
      console.log(`✅ Habitación ${roomData.number} creada`);
    } catch (error) {
      console.error(`❌ Error creando habitación ${roomData.number}:`, error.message);
    }
  }
};

// Función para crear clientes
const createCustomers = async () => {
  console.log('👤 Creando clientes...');
  
  for (const customerData of customers) {
    try {
      // Verificar si el cliente ya existe
      const existingCustomer = await Customer.findOne({ email: customerData.email });
      if (existingCustomer) {
        console.log(`⚠️  Cliente ${customerData.email} ya existe`);
        continue;
      }

      const customer = new Customer(customerData);
      await customer.save();
      console.log(`✅ Cliente ${customerData.email} creado`);
    } catch (error) {
      console.error(`❌ Error creando cliente ${customerData.email}:`, error.message);
    }
  }
};

// Función principal
const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('🌱 Iniciando seed de la base de datos...\n');
    
    await createUsers();
    console.log('');
    
    await createRooms();
    console.log('');
    
    await createCustomers();
    console.log('');
    
    console.log('🎉 Seed completado exitosamente!');
    console.log('\n📋 Credenciales de acceso:');
    console.log('👤 Admin: admin@hotelanthonys.com / admin123');
    console.log('👤 Manager: manager@hotelanthonys.com / manager123');
    console.log('👤 Reception: reception@hotelanthonys.com / reception123');
    
  } catch (error) {
    console.error('❌ Error en seed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('\n🔌 Conexión a MongoDB cerrada');
    process.exit(0);
  }
};

// Ejecutar seed si se llama directamente
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
