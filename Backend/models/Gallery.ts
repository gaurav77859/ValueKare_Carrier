// src/models/Gallery.ts
import mongoose, { Schema } from 'mongoose';
import { IGallery } from '../types';

const gallerySchema = new Schema<IGallery>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    description: String,
    image: {
      type: String,
      required: [true, 'Image is required'],
    },
    thumbnail: String,
    category: {
      type: String,
      required: [true, 'Category is required'],
    },
    tags: [String],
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

gallerySchema.index({ category: 1, isActive: 1 });

export const Gallery = mongoose.model<IGallery>('Gallery', gallerySchema);