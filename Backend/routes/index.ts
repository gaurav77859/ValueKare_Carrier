// src/routes/index.ts
import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import authRoutes from '../routes/authRoutes';
import publicRoutes from '../routes/publicRoutes';
import adminRoutes from '../routes/adminRoutes';

const router = Router();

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
	const docsPath = path.resolve(process.cwd(), 'docs', 'api.md');
	if (fs.existsSync(docsPath)) {
		const content = fs.readFileSync(docsPath, 'utf8');
		res.type('text/markdown').send(content);
	} else {
		res.status(404).json({ success: false, message: 'API docs not found' });
	}
});

router.use('/auth', authRoutes);
router.use('/public', publicRoutes);
router.use('/admin', adminRoutes);

export default router;