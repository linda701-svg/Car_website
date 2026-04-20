import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// @route   POST /api/bookings
// @desc    Submit a new car booking request
router.post('/', async (req, res) => {
  try {
    const { 
      fullName, email, phone, pickupDate, returnDate, 
      carName, carPrice, carImg, carFuel, carSeats, carTrans 
    } = req.body;

    if (!fullName || !email || !pickupDate || !returnDate || !carName) {
      return res.status(400).json({ error: 'Please provide all required fields' });
    }

    const newBooking = new Booking({
      fullName,
      email,
      phone,
      pickupDate,
      returnDate,
      carName,
      carPrice,
      carImg,
      carFuel,
      carSeats,
      carTrans
    });

    const savedBooking = await newBooking.save();
    res.status(201).json({ success: true, data: savedBooking, message: 'Booking request received successfully!' });

  } catch (error) {
    console.error('Error saving booking request:', error);
    res.status(500).json({ error: 'Server error, could not process booking.' });
  }
});

// @route   GET /api/bookings
// @desc    Get all bookings (Admin)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching bookings.' });
  }
});

// @route   DELETE /api/bookings/:id
// @desc    Delete a booking (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.status(200).json({ success: true, data: {}, message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting booking.' });
  }
});

export default router;
