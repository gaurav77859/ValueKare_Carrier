// src/validators/schemas.ts
import { z } from 'zod';

// Auth Schemas
export const loginSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
  }),
});

export const registerAdminSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        'Password must contain uppercase, lowercase, and number'
      ),
    role: z.enum(['super_admin', 'admin', 'editor']).optional(),
  }),
});

// Service Schemas
export const serviceSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Title must be at least 2 characters'),
    shortDescription: z.string().max(300, 'Short description max 300 characters'),
    fullDescription: z.string().min(10, 'Full description is required'),
    icon: z.string().min(1, 'Icon is required'),
    features: z.array(z.string()).optional(),
    benefits: z
      .array(
        z.object({
          title: z.string(),
          description: z.string(),
        })
      )
      .optional(),
    order: z.number().optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
  }),
});

// Career Schemas
export const careerSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Title must be at least 2 characters'),
    department: z.string().min(1, 'Department is required'),
    location: z.string().min(1, 'Location is required'),
    locationType: z.enum(['remote', 'onsite', 'hybrid']),
    employmentType: z.enum(['full-time', 'part-time', 'contract', 'internship']),
    experienceLevel: z.enum(['entry', 'mid', 'senior', 'lead', 'executive']),
    minExperience: z.number().min(0),
    maxExperience: z.number(),
    salaryRange: z
      .object({
        min: z.number(),
        max: z.number(),
        currency: z.string().optional(),
        period: z.enum(['yearly', 'monthly', 'hourly']).optional(),
      })
      .optional(),
    description: z.string().min(10, 'Description is required'),
    responsibilities: z.array(z.string()).min(1),
    requirements: z.array(z.string()).min(1),
    niceToHave: z.array(z.string()).optional(),
    benefits: z.array(z.string()).optional(),
    skills: z.array(z.string()).min(1),
    applicationDeadline: z.string().optional(),
    numberOfOpenings: z.number().min(1).optional(),
    isActive: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
  }),
});

// Blog Schemas
export const blogSchema = z.object({
  body: z.object({
    title: z.string().min(2, 'Title must be at least 2 characters'),
    excerpt: z.string().max(500, 'Excerpt max 500 characters'),
    content: z.string().min(10, 'Content is required'),
    category: z.string().min(1, 'Category is required'),
    tags: z.array(z.string()).optional(),
    author: z.object({
      name: z.string(),
      avatar: z.string().optional(),
      bio: z.string().optional(),
    }),
    isPublished: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    seo: z
      .object({
        metaTitle: z.string().optional(),
        metaDescription: z.string().optional(),
        keywords: z.array(z.string()).optional(),
      })
      .optional(),
  }),
});

// Contact Submission Schema
export const contactSubmissionSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
    company: z.string().optional(),
    subject: z.string().min(2, 'Subject is required'),
    message: z.string().min(10, 'Message must be at least 10 characters'),
  }),
});

// Job Application Schema
export const jobApplicationSchema = z.object({
  body: z.object({
    jobId: z.string().min(1, 'Job ID is required'),
    firstName: z.string().min(2, 'First name is required'),
    lastName: z.string().min(2, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Valid phone number is required'),
    currentCompany: z.string().optional(),
    currentPosition: z.string().optional(),
    linkedinUrl: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
    portfolioUrl: z.string().url('Invalid portfolio URL').optional().or(z.literal('')),
    coverLetter: z.string().optional(),
    expectedSalary: z.number().optional(),
    noticePeriod: z.string().optional(),
    source: z.string().optional(),
    referral: z.string().optional(),
  }),
});

// ID Param Schema
export const idParamSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format'),
  }),
});

// Slug Param Schema
export const slugParamSchema = z.object({
  params: z.object({
    slug: z.string().min(1, 'Slug is required'),
  }),
});