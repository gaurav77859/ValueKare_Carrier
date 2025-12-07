// src/models/Solution.ts
import mongoose, { Schema } from 'mongoose';
import { ISolution } from '../types';
import { createSlug } from '../utils/helpers';

const solutionSchema = new Schema<ISolution>(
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
    bannerImage: String,
    industry: {
      type: String,
      required: [true, 'Industry is required'],
    },
    features: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: String,
      },
    ],
    caseStudies: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: String,
        results: [String],
      },
    ],
    technologies: [String],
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

solutionSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = createSlug(this.title);
  }
  next();
});

export const Solution = mongoose.model<ISolution>('Solution', solutionSchema);