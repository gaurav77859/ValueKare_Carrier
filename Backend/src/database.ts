// src/config/database.ts
import mongoose from 'mongoose';
import { config } from './config/env';

export const connectDatabase = async (): Promise<void> => {
  try {
    // Use a short server selection timeout so local dev won't hang if MongoDB is unreachable
    const conn = await mongoose.connect(config.mongodb.uri, { serverSelectionTimeoutMS: 3000 });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error);
    // In development allow the server to continue even if MongoDB is not available
    // In production we should exit to avoid running in a degraded state
    if (config.nodeEnv === 'production') {
      process.exit(1);
    }
  }
};

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB disconnected');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB error:', err);
});