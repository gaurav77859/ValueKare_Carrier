// src/controllers/galleryController.ts
import { Request, Response, NextFunction } from 'express';
import { Gallery } from '../models/Gallery';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';
import { parseQueryParams } from '../utils/helpers';


const buildSortObj = (sort: unknown, order: unknown, defaultField = 'order') => {
  const field = String(sort || defaultField);
  const ord =
    order === 1 || order === -1
      ? (order as 1 | -1)
      : (order === 'asc' ? 1 : -1);
  const sortObj: Record<string, 1 | -1> = { [field]: ord };
  return sortObj;
};

// Public
export const getAllGalleryItems = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip } = parseQueryParams(req.query);

    const filter: any = { isActive: true };

    if (req.query.category) {
      filter.category = req.query.category as string;
    }

    const [items, total] = await Promise.all([
      Gallery.find(filter).sort({ order: 1 }).skip(skip).limit(limit),
      Gallery.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Gallery items', items, {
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

export const getGalleryCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const categories = await Gallery.distinct('category', { isActive: true });
    res.status(200).json(ApiResponse.success('Categories', categories));
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllGalleryItemsAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const sortObj = buildSortObj(sort, order, 'order');

    const [items, total] = await Promise.all([
      Gallery.find().sort(sortObj).skip(skip).limit(limit),
      Gallery.countDocuments(),
    ]);

    res.status(200).json(
      ApiResponse.success('Gallery items', items, {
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

export const createGalleryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    if (!req.file) {
      throw ApiError.badRequest('Image is required');
    }

    const result = await uploadToCloudinary(req.file.path, 'gallery');

    const item = await Gallery.create({
      ...req.body,
      image: result.url,
    });

    res.status(201).json(ApiResponse.success('Gallery item created', item));
  } catch (error) {
    next(error);
  }
};

export const updateGalleryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const item = await Gallery.findById(req.params.id);

    if (!item) {
      throw ApiError.notFound('Gallery item not found');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'gallery');
      req.body.image = result.url;
    }

    Object.assign(item, req.body);
    await item.save();

    res.status(200).json(ApiResponse.success('Gallery item updated', item));
  } catch (error) {
    next(error);
  }
};

export const deleteGalleryItem = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);

    if (!item) {
      throw ApiError.notFound('Gallery item not found');
    }

    res.status(200).json(ApiResponse.success('Gallery item deleted'));
  } catch (error) {
    next(error);
  }
};

export const bulkUploadGallery = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      throw ApiError.badRequest('At least one image is required');
    }

    const items = await Promise.all(
      files.map(async (file, index) => {
        const result = await uploadToCloudinary(file.path, 'gallery');
        return Gallery.create({
          title: req.body.title || `Gallery Image ${index + 1}`,
          category: req.body.category || 'General',
          image: result.url,
          order: index,
        });
      })
    );

    res.status(201).json(ApiResponse.success('Gallery items created', items));
  } catch (error) {
    next(error);
  }
};

export const reorderGallery = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { orders } = req.body;

    await Promise.all(
      orders.map(({ id, order }: { id: string; order: number }) =>
        Gallery.findByIdAndUpdate(id, { order })
      )
    );

    res.status(200).json(ApiResponse.success('Gallery reordered'));
  } catch (error) {
    next(error);
  }
};
