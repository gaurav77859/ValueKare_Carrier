// src/models/JobApplication.ts
import mongoose, { Schema } from 'mongoose';
import { IJobApplication } from '../types';

const jobApplicationSchema = new Schema<IJobApplication>(
  {
    jobId: {
      type: Schema.Types.ObjectId,
      ref: 'Career',
      required: [true, 'Job ID is required'],
    },
    firstName: {
      type: String,
      required: [true, 'First name is required'],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, 'Last name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
    },
    currentCompany: String,
    currentPosition: String,
    linkedinUrl: String,
    portfolioUrl: String,
    resume: {
      type: String,
      required: [true, 'Resume is required'],
    },
    coverLetter: String,
    expectedSalary: Number,
    noticePeriod: String,
    source: {
      type: String,
      required: true,
      default: 'website',
    },
    referral: String,
    answers: [
      {
        question: String,
        answer: String,
      },
    ],
    status: {
      type: String,
      enum: [
        'pending',
        'reviewed',
        'shortlisted',
        'interview',
        'offered',
        'hired',
        'rejected',
      ],
      default: 'pending',
    },
    notes: [
      {
        content: String,
        addedBy: String,
        addedAt: { type: Date, default: Date.now },
      },
    ],
    interviewDate: Date,
  },
  {
    timestamps: true,
  }
);

jobApplicationSchema.index({ jobId: 1, status: 1 });
jobApplicationSchema.index({ email: 1 });
jobApplicationSchema.index({ status: 1, createdAt: -1 });

export const JobApplication = mongoose.model<IJobApplication>(
  'JobApplication',
  jobApplicationSchema
);