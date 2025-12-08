"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.slugParamSchema = exports.idParamSchema = exports.jobApplicationSchema = exports.contactSubmissionSchema = exports.blogSchema = exports.careerSchema = exports.serviceSchema = exports.registerAdminSchema = exports.loginSchema = void 0;
// src/validators/schemas.ts
const zod_1 = require("zod");
// Auth Schemas
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.string().email('Invalid email address'),
        password: zod_1.z.string().min(1, 'Password is required'),
    }),
});
exports.registerAdminSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
        email: zod_1.z.string().email('Invalid email address'),
        password: zod_1.z
            .string()
            .min(8, 'Password must be at least 8 characters')
            .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain uppercase, lowercase, and number'),
        role: zod_1.z.enum(['super_admin', 'admin', 'editor']).optional(),
    }),
});
// Service Schemas
exports.serviceSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(2, 'Title must be at least 2 characters'),
        shortDescription: zod_1.z.string().max(300, 'Short description max 300 characters'),
        fullDescription: zod_1.z.string().min(10, 'Full description is required'),
        icon: zod_1.z.string().min(1, 'Icon is required'),
        features: zod_1.z.array(zod_1.z.string()).optional(),
        benefits: zod_1.z
            .array(zod_1.z.object({
            title: zod_1.z.string(),
            description: zod_1.z.string(),
        }))
            .optional(),
        order: zod_1.z.number().optional(),
        isActive: zod_1.z.boolean().optional(),
        isFeatured: zod_1.z.boolean().optional(),
    }),
});
// Career Schemas
exports.careerSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(2, 'Title must be at least 2 characters'),
        department: zod_1.z.string().min(1, 'Department is required'),
        location: zod_1.z.string().min(1, 'Location is required'),
        locationType: zod_1.z.enum(['remote', 'onsite', 'hybrid']),
        employmentType: zod_1.z.enum(['full-time', 'part-time', 'contract', 'internship']),
        experienceLevel: zod_1.z.enum(['entry', 'mid', 'senior', 'lead', 'executive']),
        minExperience: zod_1.z.number().min(0),
        maxExperience: zod_1.z.number(),
        salaryRange: zod_1.z
            .object({
            min: zod_1.z.number(),
            max: zod_1.z.number(),
            currency: zod_1.z.string().optional(),
            period: zod_1.z.enum(['yearly', 'monthly', 'hourly']).optional(),
        })
            .optional(),
        description: zod_1.z.string().min(10, 'Description is required'),
        responsibilities: zod_1.z.array(zod_1.z.string()).min(1),
        requirements: zod_1.z.array(zod_1.z.string()).min(1),
        niceToHave: zod_1.z.array(zod_1.z.string()).optional(),
        benefits: zod_1.z.array(zod_1.z.string()).optional(),
        skills: zod_1.z.array(zod_1.z.string()).min(1),
        applicationDeadline: zod_1.z.string().optional(),
        numberOfOpenings: zod_1.z.number().min(1).optional(),
        isActive: zod_1.z.boolean().optional(),
        isFeatured: zod_1.z.boolean().optional(),
    }),
});
// Blog Schemas
exports.blogSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z.string().min(2, 'Title must be at least 2 characters'),
        excerpt: zod_1.z.string().max(500, 'Excerpt max 500 characters'),
        content: zod_1.z.string().min(10, 'Content is required'),
        category: zod_1.z.string().min(1, 'Category is required'),
        tags: zod_1.z.array(zod_1.z.string()).optional(),
        author: zod_1.z.object({
            name: zod_1.z.string(),
            avatar: zod_1.z.string().optional(),
            bio: zod_1.z.string().optional(),
        }),
        isPublished: zod_1.z.boolean().optional(),
        isFeatured: zod_1.z.boolean().optional(),
        seo: zod_1.z
            .object({
            metaTitle: zod_1.z.string().optional(),
            metaDescription: zod_1.z.string().optional(),
            keywords: zod_1.z.array(zod_1.z.string()).optional(),
        })
            .optional(),
    }),
});
// Contact Submission Schema
exports.contactSubmissionSchema = zod_1.z.object({
    body: zod_1.z.object({
        name: zod_1.z.string().min(2, 'Name must be at least 2 characters'),
        email: zod_1.z.string().email('Invalid email address'),
        phone: zod_1.z.string().optional(),
        company: zod_1.z.string().optional(),
        subject: zod_1.z.string().min(2, 'Subject is required'),
        message: zod_1.z.string().min(10, 'Message must be at least 10 characters'),
    }),
});
// Job Application Schema
exports.jobApplicationSchema = zod_1.z.object({
    body: zod_1.z.object({
        jobId: zod_1.z.string().min(1, 'Job ID is required'),
        firstName: zod_1.z.string().min(2, 'First name is required'),
        lastName: zod_1.z.string().min(2, 'Last name is required'),
        email: zod_1.z.string().email('Invalid email address'),
        phone: zod_1.z.string().min(10, 'Valid phone number is required'),
        currentCompany: zod_1.z.string().optional(),
        currentPosition: zod_1.z.string().optional(),
        linkedinUrl: zod_1.z.string().url('Invalid LinkedIn URL').optional().or(zod_1.z.literal('')),
        portfolioUrl: zod_1.z.string().url('Invalid portfolio URL').optional().or(zod_1.z.literal('')),
        coverLetter: zod_1.z.string().optional(),
        expectedSalary: zod_1.z.number().optional(),
        noticePeriod: zod_1.z.string().optional(),
        source: zod_1.z.string().optional(),
        referral: zod_1.z.string().optional(),
    }),
});
// ID Param Schema
exports.idParamSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid ID format'),
    }),
});
// Slug Param Schema
exports.slugParamSchema = zod_1.z.object({
    params: zod_1.z.object({
        slug: zod_1.z.string().min(1, 'Slug is required'),
    }),
});
//# sourceMappingURL=schemas.js.map