
// src/controllers/authController.ts
import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { User } from '../models/User';
import bcrypt from 'bcryptjs';
import jwt, { Secret } from 'jsonwebtoken';  // ✅ Import Secret type
import { config } from '../src/config/env';   // ✅ Keep your path (it's correct)

// Extend Request type
interface AuthRequest extends Request {
  user?: any;
}
const signToken = (userId: string): string => {
  const secret = String(config.jwt.secret);
  return jwt.sign({ id: userId }, secret, { expiresIn: '7d' });
};

// Login
export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw ApiError.badRequest('Email and password are required');
    }

    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      throw ApiError.unauthorized('Invalid credentials');
    }

    if (!user.password) {
      throw ApiError.unauthorized('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      throw ApiError.unauthorized('Invalid credentials');
    }

    if (!user.isActive) {
      throw ApiError.unauthorized('Your account has been deactivated');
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

    res.status(200).json(
      ApiResponse.success('Logged in successfully', { token, user: userResponse })
    );
  } catch (err) {
    next(err);
  }
};

// Get current logged in user
export const getMe = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const user = req.user;
    
    if (!user) {
      throw ApiError.unauthorized('Not authenticated');
    }

    res.status(200).json(ApiResponse.success('Profile', user));
  } catch (err) {
    next(err);
  }
};

// Update profile
export const updateProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.id || req.user?._id;
    
    if (!userId) {
      throw ApiError.unauthorized('Not authenticated');
    }

    // Only allow updating certain fields
    const { name, email, avatar, phone } = req.body;
    const updateData: any = {};
    
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (avatar) updateData.avatar = avatar;
    if (phone) updateData.phone = phone;

    const updated = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updated) {
      throw ApiError.notFound('User not found');
    }

    res.status(200).json(ApiResponse.success('Profile updated', updated));
  } catch (err) {
    next(err);
  }
};

// Change password
export const changePassword = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.id || req.user?._id;
    
    if (!userId) {
      throw ApiError.unauthorized('Not authenticated');
    }

    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      throw ApiError.badRequest('Current and new password are required');
    }

    if (newPassword.length < 8) {
      throw ApiError.badRequest('New password must be at least 8 characters');
    }

    const user = await User.findById(userId).select('+password');
    
    if (!user) {
      throw ApiError.notFound('User not found');
    }

    if (!user.password) {
      throw ApiError.unauthorized('Current password is incorrect');
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    
    if (!isMatch) {
      throw ApiError.unauthorized('Current password is incorrect');
    }

    user.password = newPassword; // Will be hashed by pre-save hook
    await user.save();

    const token = signToken(user._id.toString());

    res.status(200).json(
      ApiResponse.success('Password changed successfully', { token })
    );
  } catch (err) {
    next(err);
  }
};

// Create admin (super_admin only)
export const createAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      throw ApiError.badRequest('Name, email and password are required');
    }

    // Check if email exists
    const existingUser = await User.findOne({ email });
    
    if (existingUser) {
      throw ApiError.conflict('Email already registered');
    }

    // Only allow creating admin or editor roles
    const allowedRoles = ['admin', 'editor'];
    const userRole = allowedRoles.includes(role) ? role : 'admin';

    const admin = await User.create({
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

    res.status(201).json(ApiResponse.success('Admin created', adminResponse));
  } catch (err) {
    next(err);
  }
};

// Get all admins
export const getAllAdmins = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const admins = await User.find({
      role: { $in: ['admin', 'super_admin', 'editor'] },
    }).select('-password');

    res.status(200).json(ApiResponse.success('Admins', admins));
  } catch (err) {
    next(err);
  }
};

// Delete admin
export const deleteAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const currentUserId = req.user?.id || req.user?._id;

    // Prevent self-deletion
    if (currentUserId?.toString() === id) {
      throw ApiError.badRequest('You cannot delete your own account');
    }

    const admin = await User.findByIdAndDelete(id);
    
    if (!admin) {
      throw ApiError.notFound('Admin not found');
    }

    res.status(200).json(ApiResponse.success('Admin deleted'));
  } catch (err) {
    next(err);
  }
};