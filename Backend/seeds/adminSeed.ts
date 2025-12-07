// src/seeds/adminSeed.ts
import mongoose from 'mongoose';
import { User } from '../models/User';
import { config } from '../src/config/env';

const seedAdmin = async (): Promise<void> => {
  try {
    await mongoose.connect(config.mongodb.uri);
    console.log('Connected to MongoDB');

    const existingAdmin = await User.findOne({ email: config.admin.email });

    if (existingAdmin) {
      console.log('Admin already exists');
    } else {
      await User.create({
        name: 'Super Admin',
        email: config.admin.email,
        password: config.admin.password,
        role: 'super_admin',
        isActive: true,
      });
      console.log('✅ Super Admin created successfully');
      console.log(`   Email: ${config.admin.email}`);
      console.log(`   Password: ${config.admin.password}`);
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedAdmin();