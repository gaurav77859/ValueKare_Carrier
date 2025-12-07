// src/controllers/servicesController.ts
import { Request, Response, NextFunction } from 'express';
import { Service } from '../models/Service';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';
import { parseQueryParams } from '../utils/helpers';

// Public
export const getAllServices = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = { isActive: true };

    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const [services, total] = await Promise.all([
  Service.find(filter)
    .sort({ [sort]: order as 1 | -1 })
    .skip(skip)
    .limit(limit),
  Service.countDocuments(filter),
]);


    res.status(200).json(
      ApiResponse.success('Services', services, {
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

export const getServiceBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const service = await Service.findOne({
      slug: req.params.slug,
      isActive: true,
    });

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    res.status(200).json(ApiResponse.success('Service', service));
  } catch (error) {
    next(error);
  }
};

// Admin
export const createService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let imageUrl = req.body.image;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'services');
      imageUrl = result.url;
    }

    const service = await Service.create({
      ...req.body,
      image: imageUrl,
    });

    res.status(201).json(ApiResponse.success('Service created', service));
  } catch (error) {
    next(error);
  }
};

export const updateService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'services');
      req.body.image = result.url;
    }

    Object.assign(service, req.body);
    await service.save();

    res.status(200).json(ApiResponse.success('Service updated', service));
  } catch (error) {
    next(error);
  }
};

export const deleteService = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      throw ApiError.notFound('Service not found');
    }

    res.status(200).json(ApiResponse.success('Service deleted'));
  } catch (error) {
    next(error);
  }
};

export const reorderServices = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { orders } = req.body; // Array of { id, order }

    await Promise.all(
      orders.map(({ id, order }: { id: string; order: number }) =>
        Service.findByIdAndUpdate(id, { order })
      )
    );

    res.status(200).json(ApiResponse.success('Services reordered'));
  } catch (error) {
    next(error);
  }
};