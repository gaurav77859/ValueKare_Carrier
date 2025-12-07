// src/models/Service.ts
import mongoose, { Schema } from 'mongoose';
import { IService } from '../types';
import { createSlug } from '../utils/helpers';

const serviceSchema = new Schema<IService>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      maxlength: [300, 'Short description cannot exceed 300 characters'],
    },
    fullDescription: {
      type: String,
      required: [true, 'Full description is required'],
    },
    icon: {
      type: String,
      required: [true, 'Icon is required'],
    },
    image: {
      type: String,
      required: [true, 'Image is required'],
    },
    features: [String],
    benefits: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    pricing: {
      type: {
        type: String,
        enum: ['fixed', 'hourly', 'custom'],
      },
      amount: Number,
      currency: { type: String, default: 'USD' },
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

serviceSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = createSlug(this.title);
  }
  next();
});

// Removed duplicate slug index (unique: true already creates it)
serviceSchema.index({ isActive: 1, order: 1 });

export const Service = mongoose.model<IService>('Service', serviceSchema);