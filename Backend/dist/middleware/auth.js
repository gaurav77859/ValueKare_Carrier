"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const Admin_1 = require("../models/Admin");
const ApiError_1 = require("../utils/ApiError");
const env_1 = require("../src/config/env");
const protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }
        if (!token) {
            throw ApiError_1.ApiError.unauthorized('Please login to access this resource');
        }
        const decoded = jsonwebtoken_1.default.verify(token, env_1.config.jwt.secret);
        const admin = await Admin_1.Admin.findById(decoded.id);
        if (!admin) {
            throw ApiError_1.ApiError.unauthorized('User no longer exists');
        }
        if (!admin.isActive) {
            throw ApiError_1.ApiError.unauthorized('Your account has been deactivated');
        }
        req.admin = admin;
        next();
    }
    catch (error) {
        if (error instanceof jsonwebtoken_1.default.JsonWebTokenError) {
            next(ApiError_1.ApiError.unauthorized('Invalid token'));
        }
        else if (error instanceof jsonwebtoken_1.default.TokenExpiredError) {
            next(ApiError_1.ApiError.unauthorized('Token expired'));
        }
        else {
            next(error);
        }
    }
};
exports.protect = protect;
const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.admin || !roles.includes(req.admin.role)) {
            return next(ApiError_1.ApiError.forbidden('You do not have permission to perform this action'));
        }
        next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=auth.js.map