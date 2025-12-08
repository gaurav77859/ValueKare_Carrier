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
exports.Solution = void 0;
// src/models/Solution.ts
const mongoose_1 = __importStar(require("mongoose"));
const helpers_1 = require("../utils/helpers");
const solutionSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
    },
    slug: {
        type: String,
        unique: true,
    },
    shortDescription: {
        type: String,
        required: [true, 'Short description is required'],
        maxlength: [300, 'Short description cannot exceed 300 characters'],
    },
    fullDescription: {
        type: String,
        required: [true, 'Full description is required'],
    },
    icon: {
        type: String,
        required: [true, 'Icon is required'],
    },
    image: {
        type: String,
        required: [true, 'Image is required'],
    },
    bannerImage: String,
    industry: {
        type: String,
        required: [true, 'Industry is required'],
    },
    features: [
        {
            title: { type: String, required: true },
            description: { type: String, required: true },
            icon: String,
        },
    ],
    caseStudies: [
        {
            title: { type: String, required: true },
            description: { type: String, required: true },
            image: String,
            results: [String],
        },
    ],
    technologies: [String],
    order: {
        type: Number,
        default: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    isFeatured: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});
solutionSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = (0, helpers_1.createSlug)(this.title);
    }
    next();
});
exports.Solution = mongoose_1.default.model('Solution', solutionSchema);
//# sourceMappingURL=Solution.js.map