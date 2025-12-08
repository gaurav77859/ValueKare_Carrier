"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/index.ts
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const authRoutes_1 = __importDefault(require("../routes/authRoutes"));
const publicRoutes_1 = __importDefault(require("../routes/publicRoutes"));
const adminRoutes_1 = __importDefault(require("../routes/adminRoutes"));
const router = (0, express_1.Router)();
// Root - provide API info for healthchecks and basic discovery
router.get('/', (_req, res) => {
    res.json({
        success: true,
        message: 'ValueKare API is running',
        version: process.env.npm_package_version || '1.0.0',
    });
});
// API-level health endpoint (so /api/v1/health works in production)
router.get('/health', (_req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});
// Serve simple API docs (Markdown) at /docs
router.get('/docs', (_req, res) => {
    const docsPath = path_1.default.resolve(process.cwd(), 'docs', 'api.md');
    if (fs_1.default.existsSync(docsPath)) {
        const content = fs_1.default.readFileSync(docsPath, 'utf8');
        res.type('text/markdown').send(content);
    }
    else {
        res.status(404).json({ success: false, message: 'API docs not found' });
    }
});
router.use('/auth', authRoutes_1.default);
router.use('/public', publicRoutes_1.default);
router.use('/admin', adminRoutes_1.default);
exports.default = router;
//# sourceMappingURL=index.js.map