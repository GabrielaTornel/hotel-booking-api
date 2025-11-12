const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  number: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    required: true,
    enum: ['single', 'double', 'suite', 'family']
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    required: true,
    enum: ['USD', 'SOL'],
    default: 'USD'
  },
  capacity: {
    type: Number,
    required: true,
    min: 1
  },
  amenities: [{
    type: String
  }],
  images: [{
    type: String
  }],
  isAvailable: {
    type: Boolean,
    default: true
  },
  description: {
    type: String
  },
  floor: {
    type: Number,
    required: true
  }
}, {
  timestamps: true
});

// Índices para optimizar consultas
roomSchema.index({ type: 1 });
roomSchema.index({ isAvailable: 1 });
roomSchema.index({ price: 1 });

module.exports = mongoose.model('Room', roomSchema);
