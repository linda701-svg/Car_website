import mongoose from 'mongoose';

const newsletterSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Newsletter', newsletterSchema);
