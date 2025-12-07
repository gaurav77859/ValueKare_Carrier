// src/models/Blog.ts
import mongoose, { Schema } from 'mongoose';
import { IBlog } from '../types';
import { createSlug, calculateReadTime } from '../utils/helpers';

const blogSchema = new Schema<IBlog>(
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
    excerpt: {
      type: String,
      required: [true, 'Excerpt is required'],
      maxlength: [500, 'Excerpt cannot exceed 500 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    featuredImage: {
      type: String,
      required: [true, 'Featured image is required'],
    },
    images: [String],
    category: {
      type: String,
      required: [true, 'Category is required'],
    },
    tags: [String],
    author: {
      name: { type: String, required: true },
      avatar: String,
      bio: String,
    },
    readTime: {
      type: Number,
      default: 1,
    },
    views: {
      type: Number,
      default: 0,
    },
    likes: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    publishedAt: Date,
    seo: {
      metaTitle: String,
      metaDescription: String,
      keywords: [String],
    },
  },
  {
    timestamps: true,
  }
);

blogSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = createSlug(this.title) + '-' + Date.now();
  }
  if (this.isModified('content')) {
    this.readTime = calculateReadTime(this.content);
  }
  if (this.isModified('isPublished') && this.isPublished && !this.publishedAt) {
    this.publishedAt = new Date();
  }
  next();
});

// Removed duplicate slug index (unique: true already creates it)
blogSchema.index({ isPublished: 1, publishedAt: -1 });
blogSchema.index({ category: 1 });
blogSchema.index({ tags: 1 });

export const Blog = mongoose.model<IBlog>('Blog', blogSchema);