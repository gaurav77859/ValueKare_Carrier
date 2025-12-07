// src/models/About.ts
import mongoose, { Schema } from 'mongoose';
import { IAbout } from '../types';

const aboutSchema = new Schema<IAbout>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    mission: {
      type: String,
      required: [true, 'Mission is required'],
    },
    vision: {
      type: String,
      required: [true, 'Vision is required'],
    },
    values: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        icon: String,
      },
    ],
    history: [
      {
        year: { type: String, required: true },
        title: { type: String, required: true },
        description: { type: String, required: true },
      },
    ],
    teamMembers: [
      {
        name: { type: String, required: true },
        position: { type: String, required: true },
        image: { type: String, required: true },
        bio: String,
        socialLinks: {
          linkedin: String,
          twitter: String,
          email: String,
        },
        order: { type: Number, default: 0 },
      },
    ],
    companyImage: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const About = mongoose.model<IAbout>('About', aboutSchema);