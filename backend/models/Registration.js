const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    tickets: { type: Number, required: true, min: 1, max: 10 },
    eventTrack: { type: String, required: true, trim: true },
    dietaryPreference: { type: String, default: 'None', trim: true },
  },
  { timestamps: { createdAt: 'registrationDate', updatedAt: false } }
);

module.exports = mongoose.model('Registration', registrationSchema);
