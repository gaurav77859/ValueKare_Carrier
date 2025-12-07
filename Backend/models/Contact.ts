// src/models/Contact.ts
import mongoose, { Schema } from 'mongoose';
import { IContact } from '../types';

const contactSchema = new Schema<IContact>(
  {
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
    },
    alternatePhone: String,
    address: {
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      country: { type: String, required: true },
      zipCode: { type: String, required: true },
    },
    mapCoordinates: {
      lat: Number,
      lng: Number,
    },
    mapEmbedUrl: String,
    workingHours: [
      {
        days: { type: String, required: true },
        hours: { type: String, required: true },
      },
    ],
    socialLinks: {
      facebook: String,
      twitter: String,
      linkedin: String,
      instagram: String,
      youtube: String,
      github: String,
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

export const Contact = mongoose.model<IContact>('Contact', contactSchema);