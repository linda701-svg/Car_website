import mongoose from 'mongoose';
import User from './models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/tripcar';

const seedAdmin = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // FORCE REPLACE: Delete existing and create fresh
    await User.deleteOne({ email: 'admin@tripcar.com' });
    console.log('Cleared existing admin record...');

    const admin = new User({
      email: 'admin@tripcar.com',
      password: 'admin123'
    });

    await admin.save();
    console.log('✅ Default Admin Created Successfully!');
    console.log('-----------------------------------');
    console.log('Email: admin@tripcar.com');
    console.log('Password: admin123');
    console.log('-----------------------------------');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding admin:', error);
    process.exit(1);
  }
};

seedAdmin();
