// src/controllers/careersController.ts
import { Request, Response, NextFunction } from 'express';
import { Career } from '../models/Career';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { parseQueryParams } from '../utils/helpers';

// Helper: build a typed sort object
const buildSortObj = (sort: unknown, order: unknown) => {
  const field = String(sort || 'createdAt'); // default field
  const ord = order === 1 || order === -1 ? (order as 1 | -1) : (order === 'asc' ? 1 : -1);
  const sortObj: Record<string, 1 | -1> = { [field]: ord };
  return sortObj;
};

// Public
export const getAllCareers = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = { isActive: true };

    if (req.query.department) {
      filter.department = req.query.department as string;
    }
    if (req.query.locationType) {
      filter.locationType = req.query.locationType as string;
    }
    if (req.query.employmentType) {
      filter.employmentType = req.query.employmentType as string;
    }
    if (req.query.experienceLevel) {
      filter.experienceLevel = req.query.experienceLevel as string;
    }
    if (req.query.search) {
      const q = String(req.query.search);
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { department: { $regex: q, $options: 'i' } },
        { skills: { $in: [new RegExp(q, 'i')] } },
      ];
    }

    const sortObj = buildSortObj(sort, order);

    const [careers, total] = await Promise.all([
      Career.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .select('-responsibilities -requirements -niceToHave'),
      Career.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Careers', careers, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      })
    );
  } catch (error) {
    next(error);
  }
};

export const getCareerBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const career = await Career.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!career) {
      throw ApiError.notFound('Career not found');
    }

    res.status(200).json(ApiResponse.success('Career', career));
  } catch (error) {
    next(error);
  }
};

export const getDepartments = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const departments = await Career.distinct('department', { isActive: true });
    res.status(200).json(ApiResponse.success('Departments', departments));
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllCareersAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = {};

    if (req.query.isActive !== undefined) {
      filter.isActive = (req.query.isActive as string) === 'true';
    }

    const sortObj = buildSortObj(sort, order);

    const [careers, total] = await Promise.all([
      Career.find(filter).sort(sortObj).skip(skip).limit(limit),
      Career.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Careers', careers, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      })
    );
  } catch (error) {
    next(error);
  }
};

export const createCareer = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const career = await Career.create(req.body);
    res.status(201).json(ApiResponse.success('Career created', career));
  } catch (error) {
    next(error);
  }
};

export const updateCareer = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const career = await Career.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!career) {
      throw ApiError.notFound('Career not found');
    }

    res.status(200).json(ApiResponse.success('Career updated', career));
  } catch (error) {
    next(error);
  }
};

export const deleteCareer = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const career = await Career.findByIdAndDelete(req.params.id);

    if (!career) {
      throw ApiError.notFound('Career not found');
    }

    res.status(200).json(ApiResponse.success('Career deleted'));
  } catch (error) {
    next(error);
  }
};

export const toggleCareerStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const career = await Career.findById(req.params.id);

    if (!career) {
      throw ApiError.notFound('Career not found');
    }

    career.isActive = !career.isActive;
    await career.save();

    res.status(200).json(ApiResponse.success('Career status updated', career));
  } catch (error) {
    next(error);
  }
};
