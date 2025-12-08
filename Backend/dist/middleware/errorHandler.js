"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFound = exports.errorHandler = void 0;
const ApiError_1 = require("../utils/ApiError");
const env_1 = require("../src/config/env");
const errorHandler = (err, req, res, next) => {
    let error = { ...err };
    error.message = err.message;
    // Log error in development
    if (env_1.config.nodeEnv === 'development') {
        console.error('Error:', err);
    }
    // Mongoose bad ObjectId
    if (err.name === 'CastError') {
        error = ApiError_1.ApiError.badRequest('Invalid resource ID');
    }
    // Mongoose duplicate key
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        error = ApiError_1.ApiError.conflict(`${field} already exists`);
    }
    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const errors = Object.values(err.errors).map((e) => e.message);
        error = ApiError_1.ApiError.badRequest('Validation failed', errors);
    }
    res.status(error.statusCode || 500).json({
        success: false,
        message: error.message || 'Internal Server Error',
        errors: error.errors,
        ...(env_1.config.nodeEnv === 'development' && { stack: err.stack }),
    });
};
exports.errorHandler = errorHandler;
const notFound = (req, res, next) => {
    next(ApiError_1.ApiError.notFound(`Route ${req.originalUrl} not found`));
};
exports.notFound = notFound;
//# sourceMappingURL=errorHandler.js.map