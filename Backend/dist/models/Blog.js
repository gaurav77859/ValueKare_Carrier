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
exports.Blog = void 0;
// src/models/Blog.ts
const mongoose_1 = __importStar(require("mongoose"));
const helpers_1 = require("../utils/helpers");
const blogSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
blogSchema.pre('save', function (next) {
    if (this.isModified('title')) {
        this.slug = (0, helpers_1.createSlug)(this.title) + '-' + Date.now();
    }
    if (this.isModified('content')) {
        this.readTime = (0, helpers_1.calculateReadTime)(this.content);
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
exports.Blog = mongoose_1.default.model('Blog', blogSchema);
//# sourceMappingURL=Blog.js.map