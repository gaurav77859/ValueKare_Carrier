// src/controllers/aboutController.ts
import { Request, Response, NextFunction } from 'express';
import { About } from '../models/About';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';

// Public
export const getAboutContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const about = await About.findOne({ isActive: true });

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    res.status(200).json(ApiResponse.success('About content', about));
  } catch (error) {
    next(error);
  }
};

// Admin
export const updateAboutContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let about = await About.findOne();

    if (!about) {
      about = new About(req.body);
    } else {
      Object.assign(about, req.body);
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'about');
      about.companyImage = result.url;
    }

    await about.save();

    res.status(200).json(ApiResponse.success('About content updated', about));
  } catch (error) {
    next(error);
  }
};

// Team Members
export const addTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found. Create about content first.');
    }

    let imageUrl = req.body.image;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'team');
      imageUrl = result.url;
    }

    about.teamMembers.push({
      ...req.body,
      image: imageUrl,
    });

    await about.save();

    res.status(200).json(ApiResponse.success('Team member added', about));
  } catch (error) {
    next(error);
  }
};

export const updateTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    const idx = parseInt(index);
    if (idx < 0 || idx >= about.teamMembers.length) {
      throw ApiError.badRequest('Invalid team member index');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'team');
      req.body.image = result.url;
    }

    about.teamMembers[idx] = {
      ...about.teamMembers[idx],
      ...req.body,
    };

    await about.save();

    res.status(200).json(ApiResponse.success('Team member updated', about));
  } catch (error) {
    next(error);
  }
};

export const removeTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    about.teamMembers.splice(parseInt(index), 1);
    await about.save();

    res.status(200).json(ApiResponse.success('Team member removed', about));
  } catch (error) {
    next(error);
  }
};

// Values
export const addValue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    about.values.push(req.body);
    await about.save();

    res.status(200).json(ApiResponse.success('Value added', about));
  } catch (error) {
    next(error);
  }
};

export const removeValue = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    about.values.splice(parseInt(index), 1);
    await about.save();

    res.status(200).json(ApiResponse.success('Value removed', about));
  } catch (error) {
    next(error);
  }
};

// History Timeline
export const addHistoryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    about.history.push(req.body);
    await about.save();

    res.status(200).json(ApiResponse.success('History item added', about));
  } catch (error) {
    next(error);
  }
};

export const removeHistoryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const about = await About.findOne();

    if (!about) {
      throw ApiError.notFound('About content not found');
    }

    about.history.splice(parseInt(index), 1);
    await about.save();

    res.status(200).json(ApiResponse.success('History item removed', about));
  } catch (error) {
    next(error);
  }
};