import { z } from 'zod';
export declare const loginSchema: z.ZodObject<{
    body: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        password: string;
    }, {
        email: string;
        password: string;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        password: string;
    };
}, {
    body: {
        email: string;
        password: string;
    };
}>;
export declare const registerAdminSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        password: z.ZodString;
        role: z.ZodOptional<z.ZodEnum<["super_admin", "admin", "editor"]>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        email: string;
        password: string;
        role?: "super_admin" | "admin" | "editor" | undefined;
    }, {
        name: string;
        email: string;
        password: string;
        role?: "super_admin" | "admin" | "editor" | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        email: string;
        password: string;
        role?: "super_admin" | "admin" | "editor" | undefined;
    };
}, {
    body: {
        name: string;
        email: string;
        password: string;
        role?: "super_admin" | "admin" | "editor" | undefined;
    };
}>;
export declare const serviceSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        shortDescription: z.ZodString;
        fullDescription: z.ZodString;
        icon: z.ZodString;
        features: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        benefits: z.ZodOptional<z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            description: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            description: string;
            title: string;
        }, {
            description: string;
            title: string;
        }>, "many">>;
        order: z.ZodOptional<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        isFeatured: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        icon: string;
        title: string;
        shortDescription: string;
        fullDescription: string;
        isActive?: boolean | undefined;
        order?: number | undefined;
        features?: string[] | undefined;
        benefits?: {
            description: string;
            title: string;
        }[] | undefined;
        isFeatured?: boolean | undefined;
    }, {
        icon: string;
        title: string;
        shortDescription: string;
        fullDescription: string;
        isActive?: boolean | undefined;
        order?: number | undefined;
        features?: string[] | undefined;
        benefits?: {
            description: string;
            title: string;
        }[] | undefined;
        isFeatured?: boolean | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        icon: string;
        title: string;
        shortDescription: string;
        fullDescription: string;
        isActive?: boolean | undefined;
        order?: number | undefined;
        features?: string[] | undefined;
        benefits?: {
            description: string;
            title: string;
        }[] | undefined;
        isFeatured?: boolean | undefined;
    };
}, {
    body: {
        icon: string;
        title: string;
        shortDescription: string;
        fullDescription: string;
        isActive?: boolean | undefined;
        order?: number | undefined;
        features?: string[] | undefined;
        benefits?: {
            description: string;
            title: string;
        }[] | undefined;
        isFeatured?: boolean | undefined;
    };
}>;
export declare const careerSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        department: z.ZodString;
        location: z.ZodString;
        locationType: z.ZodEnum<["remote", "onsite", "hybrid"]>;
        employmentType: z.ZodEnum<["full-time", "part-time", "contract", "internship"]>;
        experienceLevel: z.ZodEnum<["entry", "mid", "senior", "lead", "executive"]>;
        minExperience: z.ZodNumber;
        maxExperience: z.ZodNumber;
        salaryRange: z.ZodOptional<z.ZodObject<{
            min: z.ZodNumber;
            max: z.ZodNumber;
            currency: z.ZodOptional<z.ZodString>;
            period: z.ZodOptional<z.ZodEnum<["yearly", "monthly", "hourly"]>>;
        }, "strip", z.ZodTypeAny, {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        }, {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        }>>;
        description: z.ZodString;
        responsibilities: z.ZodArray<z.ZodString, "many">;
        requirements: z.ZodArray<z.ZodString, "many">;
        niceToHave: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        benefits: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        skills: z.ZodArray<z.ZodString, "many">;
        applicationDeadline: z.ZodOptional<z.ZodString>;
        numberOfOpenings: z.ZodOptional<z.ZodNumber>;
        isActive: z.ZodOptional<z.ZodBoolean>;
        isFeatured: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        description: string;
        title: string;
        department: string;
        location: string;
        locationType: "remote" | "onsite" | "hybrid";
        employmentType: "full-time" | "part-time" | "contract" | "internship";
        experienceLevel: "entry" | "mid" | "senior" | "lead" | "executive";
        minExperience: number;
        maxExperience: number;
        responsibilities: string[];
        requirements: string[];
        skills: string[];
        isActive?: boolean | undefined;
        benefits?: string[] | undefined;
        isFeatured?: boolean | undefined;
        salaryRange?: {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        } | undefined;
        niceToHave?: string[] | undefined;
        applicationDeadline?: string | undefined;
        numberOfOpenings?: number | undefined;
    }, {
        description: string;
        title: string;
        department: string;
        location: string;
        locationType: "remote" | "onsite" | "hybrid";
        employmentType: "full-time" | "part-time" | "contract" | "internship";
        experienceLevel: "entry" | "mid" | "senior" | "lead" | "executive";
        minExperience: number;
        maxExperience: number;
        responsibilities: string[];
        requirements: string[];
        skills: string[];
        isActive?: boolean | undefined;
        benefits?: string[] | undefined;
        isFeatured?: boolean | undefined;
        salaryRange?: {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        } | undefined;
        niceToHave?: string[] | undefined;
        applicationDeadline?: string | undefined;
        numberOfOpenings?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        description: string;
        title: string;
        department: string;
        location: string;
        locationType: "remote" | "onsite" | "hybrid";
        employmentType: "full-time" | "part-time" | "contract" | "internship";
        experienceLevel: "entry" | "mid" | "senior" | "lead" | "executive";
        minExperience: number;
        maxExperience: number;
        responsibilities: string[];
        requirements: string[];
        skills: string[];
        isActive?: boolean | undefined;
        benefits?: string[] | undefined;
        isFeatured?: boolean | undefined;
        salaryRange?: {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        } | undefined;
        niceToHave?: string[] | undefined;
        applicationDeadline?: string | undefined;
        numberOfOpenings?: number | undefined;
    };
}, {
    body: {
        description: string;
        title: string;
        department: string;
        location: string;
        locationType: "remote" | "onsite" | "hybrid";
        employmentType: "full-time" | "part-time" | "contract" | "internship";
        experienceLevel: "entry" | "mid" | "senior" | "lead" | "executive";
        minExperience: number;
        maxExperience: number;
        responsibilities: string[];
        requirements: string[];
        skills: string[];
        isActive?: boolean | undefined;
        benefits?: string[] | undefined;
        isFeatured?: boolean | undefined;
        salaryRange?: {
            min: number;
            max: number;
            currency?: string | undefined;
            period?: "hourly" | "yearly" | "monthly" | undefined;
        } | undefined;
        niceToHave?: string[] | undefined;
        applicationDeadline?: string | undefined;
        numberOfOpenings?: number | undefined;
    };
}>;
export declare const blogSchema: z.ZodObject<{
    body: z.ZodObject<{
        title: z.ZodString;
        excerpt: z.ZodString;
        content: z.ZodString;
        category: z.ZodString;
        tags: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        author: z.ZodObject<{
            name: z.ZodString;
            avatar: z.ZodOptional<z.ZodString>;
            bio: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        }, {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        }>;
        isPublished: z.ZodOptional<z.ZodBoolean>;
        isFeatured: z.ZodOptional<z.ZodBoolean>;
        seo: z.ZodOptional<z.ZodObject<{
            metaTitle: z.ZodOptional<z.ZodString>;
            metaDescription: z.ZodOptional<z.ZodString>;
            keywords: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        }, "strip", z.ZodTypeAny, {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        }, {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        title: string;
        excerpt: string;
        content: string;
        category: string;
        author: {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        };
        isFeatured?: boolean | undefined;
        tags?: string[] | undefined;
        isPublished?: boolean | undefined;
        seo?: {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        } | undefined;
    }, {
        title: string;
        excerpt: string;
        content: string;
        category: string;
        author: {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        };
        isFeatured?: boolean | undefined;
        tags?: string[] | undefined;
        isPublished?: boolean | undefined;
        seo?: {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        } | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        title: string;
        excerpt: string;
        content: string;
        category: string;
        author: {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        };
        isFeatured?: boolean | undefined;
        tags?: string[] | undefined;
        isPublished?: boolean | undefined;
        seo?: {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        } | undefined;
    };
}, {
    body: {
        title: string;
        excerpt: string;
        content: string;
        category: string;
        author: {
            name: string;
            avatar?: string | undefined;
            bio?: string | undefined;
        };
        isFeatured?: boolean | undefined;
        tags?: string[] | undefined;
        isPublished?: boolean | undefined;
        seo?: {
            metaTitle?: string | undefined;
            metaDescription?: string | undefined;
            keywords?: string[] | undefined;
        } | undefined;
    };
}>;
export declare const contactSubmissionSchema: z.ZodObject<{
    body: z.ZodObject<{
        name: z.ZodString;
        email: z.ZodString;
        phone: z.ZodOptional<z.ZodString>;
        company: z.ZodOptional<z.ZodString>;
        subject: z.ZodString;
        message: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        name: string;
        email: string;
        message: string;
        subject: string;
        phone?: string | undefined;
        company?: string | undefined;
    }, {
        name: string;
        email: string;
        message: string;
        subject: string;
        phone?: string | undefined;
        company?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        name: string;
        email: string;
        message: string;
        subject: string;
        phone?: string | undefined;
        company?: string | undefined;
    };
}, {
    body: {
        name: string;
        email: string;
        message: string;
        subject: string;
        phone?: string | undefined;
        company?: string | undefined;
    };
}>;
export declare const jobApplicationSchema: z.ZodObject<{
    body: z.ZodObject<{
        jobId: z.ZodString;
        firstName: z.ZodString;
        lastName: z.ZodString;
        email: z.ZodString;
        phone: z.ZodString;
        currentCompany: z.ZodOptional<z.ZodString>;
        currentPosition: z.ZodOptional<z.ZodString>;
        linkedinUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
        portfolioUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
        coverLetter: z.ZodOptional<z.ZodString>;
        expectedSalary: z.ZodOptional<z.ZodNumber>;
        noticePeriod: z.ZodOptional<z.ZodString>;
        source: z.ZodOptional<z.ZodString>;
        referral: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        email: string;
        phone: string;
        jobId: string;
        firstName: string;
        lastName: string;
        currentCompany?: string | undefined;
        currentPosition?: string | undefined;
        linkedinUrl?: string | undefined;
        portfolioUrl?: string | undefined;
        coverLetter?: string | undefined;
        expectedSalary?: number | undefined;
        noticePeriod?: string | undefined;
        source?: string | undefined;
        referral?: string | undefined;
    }, {
        email: string;
        phone: string;
        jobId: string;
        firstName: string;
        lastName: string;
        currentCompany?: string | undefined;
        currentPosition?: string | undefined;
        linkedinUrl?: string | undefined;
        portfolioUrl?: string | undefined;
        coverLetter?: string | undefined;
        expectedSalary?: number | undefined;
        noticePeriod?: string | undefined;
        source?: string | undefined;
        referral?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    body: {
        email: string;
        phone: string;
        jobId: string;
        firstName: string;
        lastName: string;
        currentCompany?: string | undefined;
        currentPosition?: string | undefined;
        linkedinUrl?: string | undefined;
        portfolioUrl?: string | undefined;
        coverLetter?: string | undefined;
        expectedSalary?: number | undefined;
        noticePeriod?: string | undefined;
        source?: string | undefined;
        referral?: string | undefined;
    };
}, {
    body: {
        email: string;
        phone: string;
        jobId: string;
        firstName: string;
        lastName: string;
        currentCompany?: string | undefined;
        currentPosition?: string | undefined;
        linkedinUrl?: string | undefined;
        portfolioUrl?: string | undefined;
        coverLetter?: string | undefined;
        expectedSalary?: number | undefined;
        noticePeriod?: string | undefined;
        source?: string | undefined;
        referral?: string | undefined;
    };
}>;
export declare const idParamSchema: z.ZodObject<{
    params: z.ZodObject<{
        id: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
    }, {
        id: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        id: string;
    };
}, {
    params: {
        id: string;
    };
}>;
export declare const slugParamSchema: z.ZodObject<{
    params: z.ZodObject<{
        slug: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        slug: string;
    }, {
        slug: string;
    }>;
}, "strip", z.ZodTypeAny, {
    params: {
        slug: string;
    };
}, {
    params: {
        slug: string;
    };
}>;
//# sourceMappingURL=schemas.d.ts.map