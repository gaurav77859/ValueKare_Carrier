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
exports.About = void 0;
// src/models/About.ts
const mongoose_1 = __importStar(require("mongoose"));
const aboutSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
    },
    subtitle: {
        type: String,
        trim: true,
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
    },
    mission: {
        type: String,
        required: [true, 'Mission is required'],
    },
    vision: {
        type: String,
        required: [true, 'Vision is required'],
    },
    values: [
        {
            title: { type: String, required: true },
            description: { type: String, required: true },
            icon: String,
        },
    ],
    history: [
        {
            year: { type: String, required: true },
            title: { type: String, required: true },
            description: { type: String, required: true },
        },
    ],
    teamMembers: [
        {
            name: { type: String, required: true },
            position: { type: String, required: true },
            image: { type: String, required: true },
            bio: String,
            socialLinks: {
                linkedin: String,
                twitter: String,
                email: String,
            },
            order: { type: Number, default: 0 },
        },
    ],
    companyImage: String,
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
exports.About = mongoose_1.default.model('About', aboutSchema);
//# sourceMappingURL=About.js.map