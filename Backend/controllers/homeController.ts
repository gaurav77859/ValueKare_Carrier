// src/controllers/homeController.ts
import { Request, Response, NextFunction } from 'express';
import { Home } from '../models/Home';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';

// Public
export const getHomeContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const home = await Home.findOne({ isActive: true });

    if (!home) {
      throw ApiError.notFound('Home content not found');
    }

    res.status(200).json(ApiResponse.success('Home content', home));
  } catch (error) {
    next(error);
  }
};

// Admin
export const updateHomeContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let home = await Home.findOne();

    if (!home) {
      home = new Home(req.body);
    } else {
      Object.assign(home, req.body);
    }

    // Handle image upload
    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'home');
      home.heroImage = result.url;
    }

    await home.save();

    res.status(200).json(ApiResponse.success('Home content updated', home));
  } catch (error) {
    next(error);
  }
};

export const addStat = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const home = await Home.findOne();

    if (!home) {
      throw ApiError.notFound('Home content not found');
    }

    home.featuredStats.push(req.body);
    await home.save();

    res.status(200).json(ApiResponse.success('Stat added', home));
  } catch (error) {
    next(error);
  }
};

export const removeStat = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const home = await Home.findOne();

    if (!home) {
      throw ApiError.notFound('Home content not found');
    }

    home.featuredStats.splice(parseInt(index), 1);
    await home.save();

    res.status(200).json(ApiResponse.success('Stat removed', home));
  } catch (error) {
    next(error);
  }
};

export const addWhyChooseUs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const home = await Home.findOne();

    if (!home) {
      throw ApiError.notFound('Home content not found');
    }

    home.whyChooseUs.push(req.body);
    await home.save();

    res.status(200).json(ApiResponse.success('Why Choose Us item added', home));
  } catch (error) {
    next(error);
  }
};

export const removeWhyChooseUs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { index } = req.params;
    const home = await Home.findOne();

    if (!home) {
      throw ApiError.notFound('Home content not found');
    }

    home.whyChooseUs.splice(parseInt(index), 1);
    await home.save();

    res.status(200).json(ApiResponse.success('Why Choose Us item removed', home));
  } catch (error) {
    next(error);
  }
};