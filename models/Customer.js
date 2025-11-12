const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true
  },
  documentType: {
    type: String,
    enum: ['passport', 'dni', 'ce', 'ruc'],
    required: true
  },
  documentNumber: {
    type: String,
    required: true
  },
  nationality: {
    type: String,
    required: true
  },
  birthDate: {
    type: Date,
    required: true
  },
  address: {
    street: String,
    city: String,
    country: String,
    postalCode: String
  },
  preferences: {
    smoking: {
      type: Boolean,
      default: false
    },
    specialRequests: String
  },
  // Nuevos campos solicitados
  billingInfo: {
    billingType: {
      type: String,
      enum: ['receipt', 'invoice'],
      default: 'receipt'
    },
    ruc: String,
    businessName: String
  },
  parkingInfo: {
    requiresParking: {
      type: Boolean,
      default: false
    },
    licensePlate: String
  },
  travelPurpose: String,
  gender: {
    type: String,
    enum: ['M', 'F', 'prefer_not_to_say'],
    default: 'prefer_not_to_say'
  },
  originInfo: {
    country: String,
    department: String // Solo si country es 'Peru'
  },
  companions: [{
    documentType: {
      type: String,
      enum: ['passport', 'dni', 'ce']
    },
    documentNumber: String,
    birthDate: Date,
    gender: {
      type: String,
      enum: ['M', 'F', 'prefer_not_to_say']
    },
    nationality: String
  }],
  loyaltyPoints: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Índices
customerSchema.index({ email: 1 });
customerSchema.index({ documentNumber: 1 });

// Método virtual para nombre completo
customerSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

module.exports = mongoose.model('Customer', customerSchema);
