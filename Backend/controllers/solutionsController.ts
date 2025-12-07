// src/controllers/solutionsController.ts
import { Request, Response, NextFunction } from 'express';
import { Solution } from '../models/Solution';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService'; // fixed import
import { parseQueryParams } from '../utils/helpers';

/**
 * Build a typed sort object for Mongoose:
 * - field: string (defaults to provided defaultField)
 * - ord: 1 | -1 (derived from order input)
 */
const buildSortObj = (sort: unknown, order: unknown, defaultField = 'createdAt') => {
  const field = String(sort || defaultField);
  const ord =
    order === 1 || order === -1
      ? (order as 1 | -1)
      : (order === 'asc' ? 1 : -1);
  const sortObj: Record<string, 1 | -1> = { [field]: ord };
  return sortObj;
};

/**
 * Build combined sort with primary 'order' (ascending by default)
 * and optional secondary user-provided sort (e.g. sort=createdAt&order=desc).
 *
 * Example result: { order: 1, createdAt: -1 }
 */
const buildCombinedSort = (sort: unknown, order: unknown) => {
  const primary: Record<string, 1 | -1> = { order: 1 }; // default primary sort
  // If the requested sort is 'order', don't duplicate
  const field = String(sort || '');
  if (!field || field === 'order') return primary;

  const secondary = buildSortObj(sort, order, 'createdAt');
  return { ...primary, ...secondary };
};

// Public
export const getAllSolutions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = { isActive: true };

    if (req.query.industry) {
      filter.industry = req.query.industry as string;
    }
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const sortObj = buildCombinedSort(sort, order);

    const [solutions, total] = await Promise.all([
      Solution.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .select('-fullDescription -caseStudies'),
      Solution.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Solutions', solutions, {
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

export const getSolutionBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const solution = await Solution.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!solution) {
      throw ApiError.notFound('Solution not found');
    }

    res.status(200).json(ApiResponse.success('Solution', solution));
  } catch (error) {
    next(error);
  }
};

export const getIndustries = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const industries = await Solution.distinct('industry', { isActive: true });
    res.status(200).json(ApiResponse.success('Industries', industries));
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllSolutionsAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const sortObj = buildSortObj(sort, order, 'createdAt');

    const [solutions, total] = await Promise.all([
      Solution.find().sort(sortObj).skip(skip).limit(limit),
      Solution.countDocuments(),
    ]);

    res.status(200).json(
      ApiResponse.success('Solutions', solutions, {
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

export const createSolution = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let imageUrl = req.body.image;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'solutions');
      imageUrl = result.url;
    }

    const solution = await Solution.create({
      ...req.body,
      image: imageUrl,
    });

    res.status(201).json(ApiResponse.success('Solution created', solution));
  } catch (error) {
    next(error);
  }
};

export const updateSolution = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const solution = await Solution.findById(req.params.id);

    if (!solution) {
      throw ApiError.notFound('Solution not found');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'solutions');
      req.body.image = result.url;
    }

    Object.assign(solution, req.body);
    await solution.save();

    res.status(200).json(ApiResponse.success('Solution updated', solution));
  } catch (error) {
    next(error);
  }
};

export const deleteSolution = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const solution = await Solution.findByIdAndDelete(req.params.id);

    if (!solution) {
      throw ApiError.notFound('Solution not found');
    }

    res.status(200).json(ApiResponse.success('Solution deleted'));
  } catch (error) {
    next(error);
  }
};

export const reorderSolutions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { orders } = req.body;

    await Promise.all(
      orders.map(({ id, order }: { id: string; order: number }) =>
        Solution.findByIdAndUpdate(id, { order })
      )
    );

    res.status(200).json(ApiResponse.success('Solutions reordered'));
  } catch (error) {
    next(error);
  }
};
