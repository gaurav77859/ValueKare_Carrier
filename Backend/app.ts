// src/app.ts
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import mongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';
import path from 'path';
import dotenv from 'dotenv';

import contentRoutes from './routes/content.routes'; // your existing routes

dotenv.config();

// --- Basic config ---
const NODE_ENV = process.env.NODE_ENV || 'development';
const PORT = Number(process.env.PORT) || 5000;

// you can set FRONTEND_URL in .env for production
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

// rate limit config (can be moved to env if you like)
const RATE_LIMIT_WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX = Number(process.env.RATE_LIMIT_MAX) || 100; // requests per window per IP

const app: Application = express();

// Trust proxy (needed if behind reverse proxy / load balancer)
app.set('trust proxy', 1);

// --- Security middleware ---
app.use(helmet());

// CORS
app.use(
  cors({
    origin:
      NODE_ENV === 'production'
        ? FRONTEND_URL
        : ['http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
  })
);

// Rate limiting for all API routes
const limiter = rateLimit({
  windowMs: RATE_LIMIT_WINDOW_MS,
  max: RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// --- Body parsing ---
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// --- Data sanitization ---
app.use(mongoSanitize()); // prevent NoSQL injection
app.use(hpp()); // prevent HTTP param pollution

// --- Compression ---
app.use(compression());

// --- Logging ---
if (NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// --- Static files (optional uploads folder) ---
app.use(
  '/uploads',
  express.static(path.join(__dirname, '../uploads'))
);

// --- Health check ---
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    env: NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

// --- API Routes ---
app.use('/api/v1/content', contentRoutes);

// --- 404 handler ---
app.use((req: Request, res: Response, next: NextFunction) => {
  const error: any = new Error(`Route ${req.originalUrl} not found`);
  error.statusCode = 404;
  next(error);
});

// --- Central error handler ---
app.use(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (err: any, req: Request, res: Response, _next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    const message =
      err.message || 'Something went wrong. Please try again later.';

    if (NODE_ENV !== 'production') {
      console.error(err);
    }

    res.status(statusCode).json({
      success: false,
      message,
      ...(NODE_ENV !== 'production' && { stack: err.stack }),
    });
  }
);

// --- Start server ---
// If you have a DB, you can connect here before listen()
// e.g. await connectDatabase();
const server = app.listen(PORT, () => {
  console.log(`
🚀 Server is running
📍 Environment: ${NODE_ENV}
🔗 URL: http://localhost:${PORT}
📚 API: http://localhost:${PORT}/api/v1/content
  `);
});

// --- Graceful shutdown ---
const shutdown = (signal: string) => {
  console.log(`${signal} received: closing HTTP server`);
  server.close(() => {
    console.log('HTTP server closed');
    // If you have a DB connection, close it here as well
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

export default app;
