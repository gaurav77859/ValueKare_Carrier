"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAdmin = exports.getAllAdmins = exports.createAdmin = exports.changePassword = exports.updateProfile = exports.getMe = exports.login = void 0;
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const User_1 = require("../models/User");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken")); // ✅ Import Secret type
const env_1 = require("../src/config/env"); // ✅ Keep your path (it's correct)
const signToken = (userId) => {
    const secret = String(env_1.config.jwt.secret);
    return jsonwebtoken_1.default.sign({ id: userId }, secret, { expiresIn: '7d' });
};
// Login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw ApiError_1.ApiError.badRequest('Email and password are required');
        }
        const user = await User_1.User.findOne({ email }).select('+password');
        if (!user) {
            throw ApiError_1.ApiError.unauthorized('Invalid credentials');
        }
        if (!user.password) {
            throw ApiError_1.ApiError.unauthorized('Invalid credentials');
        }
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch) {
            throw ApiError_1.ApiError.unauthorized('Invalid credentials');
        }
        if (!user.isActive) {
            throw ApiError_1.ApiError.unauthorized('Your account has been deactivated');
        }
        // Update last login
        user.lastLogin = new Date();
        await user.save({ validateBeforeSave: false });
        const token = signToken(user._id.toString());
        // Remove password from response
        const userResponse = {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            avatar: user.avatar,
        };
        res.status(200).json(ApiResponse_1.ApiResponse.success('Logged in successfully', { token, user: userResponse }));
    }
    catch (err) {
        next(err);
    }
};
exports.login = login;
// Get current logged in user
const getMe = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            throw ApiError_1.ApiError.unauthorized('Not authenticated');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Profile', user));
    }
    catch (err) {
        next(err);
    }
};
exports.getMe = getMe;
// Update profile
const updateProfile = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) {
            throw ApiError_1.ApiError.unauthorized('Not authenticated');
        }
        // Only allow updating certain fields
        const { name, email, avatar, phone } = req.body;
        const updateData = {};
        if (name)
            updateData.name = name;
        if (email)
            updateData.email = email;
        if (avatar)
            updateData.avatar = avatar;
        if (phone)
            updateData.phone = phone;
        const updated = await User_1.User.findByIdAndUpdate(userId, updateData, { new: true, runValidators: true }).select('-password');
        if (!updated) {
            throw ApiError_1.ApiError.notFound('User not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Profile updated', updated));
    }
    catch (err) {
        next(err);
    }
};
exports.updateProfile = updateProfile;
// Change password
const changePassword = async (req, res, next) => {
    try {
        const userId = req.user?.id || req.user?._id;
        if (!userId) {
            throw ApiError_1.ApiError.unauthorized('Not authenticated');
        }
        const { currentPassword, newPassword } = req.body;
        if (!currentPassword || !newPassword) {
            throw ApiError_1.ApiError.badRequest('Current and new password are required');
        }
        if (newPassword.length < 8) {
            throw ApiError_1.ApiError.badRequest('New password must be at least 8 characters');
        }
        const user = await User_1.User.findById(userId).select('+password');
        if (!user) {
            throw ApiError_1.ApiError.notFound('User not found');
        }
        if (!user.password) {
            throw ApiError_1.ApiError.unauthorized('Current password is incorrect');
        }
        const isMatch = await bcryptjs_1.default.compare(currentPassword, user.password);
        if (!isMatch) {
            throw ApiError_1.ApiError.unauthorized('Current password is incorrect');
        }
        user.password = newPassword; // Will be hashed by pre-save hook
        await user.save();
        const token = signToken(user._id.toString());
        res.status(200).json(ApiResponse_1.ApiResponse.success('Password changed successfully', { token }));
    }
    catch (err) {
        next(err);
    }
};
exports.changePassword = changePassword;
// Create admin (super_admin only)
const createAdmin = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password) {
            throw ApiError_1.ApiError.badRequest('Name, email and password are required');
        }
        // Check if email exists
        const existingUser = await User_1.User.findOne({ email });
        if (existingUser) {
            throw ApiError_1.ApiError.conflict('Email already registered');
        }
        // Only allow creating admin or editor roles
        const allowedRoles = ['admin', 'editor'];
        const userRole = allowedRoles.includes(role) ? role : 'admin';
        const admin = await User_1.User.create({
            name,
            email,
            password,
            role: userRole,
        });
        const adminResponse = {
            id: admin._id,
            name: admin.name,
            email: admin.email,
            role: admin.role,
        };
        res.status(201).json(ApiResponse_1.ApiResponse.success('Admin created', adminResponse));
    }
    catch (err) {
        next(err);
    }
};
exports.createAdmin = createAdmin;
// Get all admins
const getAllAdmins = async (req, res, next) => {
    try {
        const admins = await User_1.User.find({
            role: { $in: ['admin', 'super_admin', 'editor'] },
        }).select('-password');
        res.status(200).json(ApiResponse_1.ApiResponse.success('Admins', admins));
    }
    catch (err) {
        next(err);
    }
};
exports.getAllAdmins = getAllAdmins;
// Delete admin
const deleteAdmin = async (req, res, next) => {
    try {
        const { id } = req.params;
        const currentUserId = req.user?.id || req.user?._id;
        // Prevent self-deletion
        if (currentUserId?.toString() === id) {
            throw ApiError_1.ApiError.badRequest('You cannot delete your own account');
        }
        const admin = await User_1.User.findByIdAndDelete(id);
        if (!admin) {
            throw ApiError_1.ApiError.notFound('Admin not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Admin deleted'));
    }
    catch (err) {
        next(err);
    }
};
exports.deleteAdmin = deleteAdmin;
//# sourceMappingURL=authController.js.map