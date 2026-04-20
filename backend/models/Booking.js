import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: '' },
  pickupDate: { type: Date, required: true },
  returnDate: { type: Date, required: true },
  carName: { type: String, required: true },
  carPrice: { type: Number, required: true },
  carImg: { type: String, default: '' },
  carFuel: { type: String, default: '' },
  carSeats: { type: String, default: '' },
  carTrans: { type: String, default: '' },
  status: {
    type: String,
    default: 'Pending',
    enum: ['Pending', 'Confirmed', 'Cancelled']
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Booking', BookingSchema);
