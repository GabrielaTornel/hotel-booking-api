const mongoose = require('mongoose');

const nationalitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  code: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Índices
nationalitySchema.index({ name: 1 });
nationalitySchema.index({ code: 1 });

module.exports = mongoose.model('Nationality', nationalitySchema);
