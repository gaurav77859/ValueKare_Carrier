// src/models/Career.ts
import mongoose, { Schema } from 'mongoose';
import { ICareer } from '../types';
import { createSlug } from '../utils/helpers';

const careerSchema = new Schema<ICareer>(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
    },
    locationType: {
      type: String,
      enum: ['remote', 'onsite', 'hybrid'],
      required: true,
    },
    employmentType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ['entry', 'mid', 'senior', 'lead', 'executive'],
      required: true,
    },
    minExperience: {
      type: Number,
      required: true,
      min: 0,
    },
    maxExperience: {
      type: Number,
      required: true,
    },
    salaryRange: {
      min: Number,
      max: Number,
      currency: { type: String, default: 'USD' },
      period: {
        type: String,
        enum: ['yearly', 'monthly', 'hourly'],
        default: 'yearly',
      },
    },
    description: {
      type: String,
      required: [true, 'Job description is required'],
    },
    responsibilities: {
      type: [String],
      required: true,
    },
    requirements: {
      type: [String],
      required: true,
    },
    niceToHave: [String],
    benefits: [String],
    skills: {
      type: [String],
      required: true,
    },
    applicationDeadline: Date,
    numberOfOpenings: {
      type: Number,
      default: 1,
      min: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    applicationsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

careerSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = createSlug(this.title) + '-' + Date.now();
  }
  next();
});

// Removed duplicate slug index (unique: true already creates it)
careerSchema.index({ isActive: 1, department: 1 });
careerSchema.index({ isActive: 1, locationType: 1 });

export const Career = mongoose.model<ICareer>('Career', careerSchema);