"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Career = void 0;
// src/models/Career.ts
const mongoose_1 = __importStar(require("mongoose"));
const helpers_1 = require("../utils/helpers");
const careerSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
careerSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = (0, helpers_1.createSlug)(this.title) + '-' + Date.now();
    }
    next();
});
// Removed duplicate slug index (unique: true already creates it)
careerSchema.index({ isActive: 1, department: 1 });
careerSchema.index({ isActive: 1, locationType: 1 });
exports.Career = mongoose_1.default.model('Career', careerSchema);
//# sourceMappingURL=Career.js.map