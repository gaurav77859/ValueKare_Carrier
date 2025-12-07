// src/models/Client.ts
import mongoose, { Schema } from 'mongoose';
import { IClient } from '../types';

const clientSchema = new Schema<IClient>(
  {
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
    },
    logo: {
      type: String,
      required: [true, 'Logo is required'],
    },
    website: String,
    description: String,
    industry: String,
    testimonial: {
      content: String,
      authorName: String,
      authorPosition: String,
      authorImage: String,
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
    },
    projectsCompleted: Number,
    isFeatured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Client = mongoose.model<IClient>('Client', clientSchema);