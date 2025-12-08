import { Request } from 'express';
import { Document, Types } from 'mongoose';
export interface IAdmin extends Document {
    _id: Types.ObjectId;
    name: string;
    email: string;
    password: string;
    role: 'super_admin' | 'admin' | 'editor';
    avatar?: string;
    isActive: boolean;
    lastLogin?: Date;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}
export interface IHome extends Document {
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    heroImage: string;
    heroButtonText: string;
    heroButtonLink: string;
    featuredStats: {
        label: string;
        value: string;
        icon?: string;
    }[];
    whyChooseUs: {
        title: string;
        description: string;
        icon?: string;
    }[];
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IAbout extends Document {
    title: string;
    subtitle: string;
    description: string;
    mission: string;
    vision: string;
    values: {
        title: string;
        description: string;
        icon?: string;
    }[];
    history: {
        year: string;
        title: string;
        description: string;
    }[];
    teamMembers: {
        name: string;
        position: string;
        image: string;
        bio?: string;
        socialLinks?: {
            linkedin?: string;
            twitter?: string;
            email?: string;
        };
        order: number;
    }[];
    companyImage: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IService extends Document {
    title: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    icon: string;
    image: string;
    features: string[];
    benefits: {
        title: string;
        description: string;
    }[];
    pricing?: {
        type: 'fixed' | 'hourly' | 'custom';
        amount?: number;
        currency?: string;
    };
    order: number;
    isActive: boolean;
    isFeatured: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface ICareer extends Document {
    title: string;
    slug: string;
    department: string;
    location: string;
    locationType: 'remote' | 'onsite' | 'hybrid';
    employmentType: 'full-time' | 'part-time' | 'contract' | 'internship';
    experienceLevel: 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
    minExperience: number;
    maxExperience: number;
    salaryRange?: {
        min: number;
        max: number;
        currency: string;
        period: 'yearly' | 'monthly' | 'hourly';
    };
    description: string;
    responsibilities: string[];
    requirements: string[];
    niceToHave?: string[];
    benefits: string[];
    skills: string[];
    applicationDeadline?: Date;
    numberOfOpenings: number;
    isActive: boolean;
    isFeatured: boolean;
    applicationsCount: number;
    createdAt: Date;
    updatedAt: Date;
}
export interface IBlog extends Document {
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featuredImage: string;
    images?: string[];
    category: string;
    tags: string[];
    author: {
        name: string;
        avatar?: string;
        bio?: string;
    };
    readTime: number;
    views: number;
    likes: number;
    isPublished: boolean;
    isFeatured: boolean;
    publishedAt?: Date;
    seo?: {
        metaTitle?: string;
        metaDescription?: string;
        keywords?: string[];
    };
    createdAt: Date;
    updatedAt: Date;
}
export interface ISolution extends Document {
    title: string;
    slug: string;
    shortDescription: string;
    fullDescription: string;
    icon: string;
    image: string;
    bannerImage?: string;
    industry: string;
    features: {
        title: string;
        description: string;
        icon?: string;
    }[];
    caseStudies?: {
        title: string;
        description: string;
        image?: string;
        results?: string[];
    }[];
    technologies: string[];
    order: number;
    isActive: boolean;
    isFeatured: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IGallery extends Document {
    title: string;
    description?: string;
    image: string;
    thumbnail?: string;
    category: string;
    tags?: string[];
    order: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IClient extends Document {
    name: string;
    logo: string;
    website?: string;
    description?: string;
    industry?: string;
    testimonial?: {
        content: string;
        authorName: string;
        authorPosition: string;
        authorImage?: string;
        rating?: number;
    };
    projectsCompleted?: number;
    isFeatured: boolean;
    order: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IContact extends Document {
    companyName: string;
    email: string;
    phone: string;
    alternatePhone?: string;
    address: {
        street: string;
        city: string;
        state: string;
        country: string;
        zipCode: string;
    };
    mapCoordinates?: {
        lat: number;
        lng: number;
    };
    mapEmbedUrl?: string;
    workingHours: {
        days: string;
        hours: string;
    }[];
    socialLinks: {
        facebook?: string;
        twitter?: string;
        linkedin?: string;
        instagram?: string;
        youtube?: string;
        github?: string;
    };
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IContactSubmission extends Document {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    status: 'new' | 'read' | 'replied' | 'archived';
    ipAddress?: string;
    userAgent?: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface IJobApplication extends Document {
    jobId: Types.ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    currentCompany?: string;
    currentPosition?: string;
    linkedinUrl?: string;
    portfolioUrl?: string;
    resume: string;
    coverLetter?: string;
    expectedSalary?: number;
    noticePeriod?: string;
    source: string;
    referral?: string;
    answers?: {
        question: string;
        answer: string;
    }[];
    status: 'pending' | 'reviewed' | 'shortlisted' | 'interview' | 'offered' | 'hired' | 'rejected';
    notes?: {
        content: string;
        addedBy: string;
        addedAt: Date;
    }[];
    interviewDate?: Date;
    createdAt: Date;
    updatedAt: Date;
}
export interface AuthRequest extends Request {
    admin?: IAdmin;
}
export interface ApiResponseType<T = any> {
    success: boolean;
    message: string;
    data?: T;
    meta?: {
        page?: number;
        limit?: number;
        total?: number;
        totalPages?: number;
    };
}
export interface PaginationQuery {
    page?: number;
    limit?: number;
    sort?: string;
    order?: 'asc' | 'desc';
    search?: string;
    status?: string;
    category?: string;
}
//# sourceMappingURL=index.d.ts.map