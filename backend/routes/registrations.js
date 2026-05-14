const express = require('express');
const Registration = require('../models/Registration');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const registrations = await Registration.find().sort({ registrationDate: -1 });
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { fullName, email, phone, tickets, eventTrack, dietaryPreference } = req.body;
    if (!fullName || !email || !phone || !tickets || !eventTrack) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const registration = await Registration.create({
      fullName,
      email,
      phone,
      tickets,
      eventTrack,
      dietaryPreference,
    });
    res.status(201).json({ message: 'Registration successful!', data: registration });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const result = await Registration.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).json({ error: 'Registration not found' });
    res.json({ message: 'Registration deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
