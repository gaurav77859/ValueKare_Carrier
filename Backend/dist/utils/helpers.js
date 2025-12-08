"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseQueryParams = exports.sanitizeFileName = exports.calculateReadTime = exports.generateRandomString = exports.createSlug = void 0;
// src/utils/helpers.ts
const slugify_1 = __importDefault(require("slugify"));
const crypto_1 = __importDefault(require("crypto"));
const createSlug = (text) => {
    return (0, slugify_1.default)(text, {
        lower: true,
        strict: true,
        trim: true,
    });
};
exports.createSlug = createSlug;
const generateRandomString = (length = 32) => {
    return crypto_1.default.randomBytes(length).toString('hex');
};
exports.generateRandomString = generateRandomString;
const calculateReadTime = (content) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
};
exports.calculateReadTime = calculateReadTime;
const sanitizeFileName = (fileName) => {
    return fileName
        .toLowerCase()
        .replace(/[^a-z0-9.]/g, '-')
        .replace(/-+/g, '-');
};
exports.sanitizeFileName = sanitizeFileName;
const parseQueryParams = (query) => {
    const page = Math.max(1, parseInt(query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 10));
    const skip = (page - 1) * limit;
    const sort = query.sort || 'createdAt';
    const order = query.order === 'asc' ? 1 : -1;
    return { page, limit, skip, sort, order };
};
exports.parseQueryParams = parseQueryParams;
//# sourceMappingURL=helpers.js.map