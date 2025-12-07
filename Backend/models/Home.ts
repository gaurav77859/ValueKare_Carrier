// src/models/Home.ts
import mongoose, { Schema } from 'mongoose';
import { IHome } from '../types';

const homeSchema = new Schema<IHome>(
  {
    heroTitle: {
      type: String,
      required: [true, 'Hero title is required'],
      trim: true,
    },
    heroSubtitle: {
      type: String,
      trim: true,
    },
    heroDescription: {
      type: String,
      trim: true,
    },
    heroImage: {
      type: String,
      required: [true, 'Hero image is required'],
    },
    heroButtonText: {
      type: String,
      default: 'Get Started',
    },
    heroButtonLink: {
      type: String,
      default: '/contact',
    },
    featuredStats: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
        icon: String,
      },
    ],
    whyChooseUs: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: String,
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Home = mongoose.model<IHome>('Home', homeSchema);