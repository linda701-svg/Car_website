import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  seats: { type: String, required: true },
  fuel: { type: String, required: true },
  trans: { type: String, required: true },
  img: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Car = mongoose.model('Car', carSchema);

export default Car;
