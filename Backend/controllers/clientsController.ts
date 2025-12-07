// src/controllers/clientsController.ts
import { Request, Response, NextFunction } from 'express';
import { Client } from '../models/Client';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';
import { parseQueryParams } from '../utils/helpers';

const buildSortObj = (sort: unknown, order: unknown) => {
  const field = String(sort || 'order'); // default to 'order' field
  const ord =
    order === 1 || order === -1
      ? (order as 1 | -1)
      : (order === 'asc' ? 1 : -1); // fallback: treat anything else as desc (-1)
  const sortObj: Record<string, 1 | -1> = { [field]: ord };
  return sortObj;
};

// Public
export const getAllClients = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip } = parseQueryParams(req.query);

    const filter: any = { isActive: true };

    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }

    const [clients, total] = await Promise.all([
      Client.find(filter).sort({ order: 1 }).skip(skip).limit(limit),
      Client.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Clients', clients, {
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

export const getClientTestimonials = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const clients = await Client.find({
      isActive: true,
      'testimonial.content': { $exists: true, $ne: '' },
    })
      .select('name logo testimonial')
      .sort({ order: 1 });

    res.status(200).json(ApiResponse.success('Testimonials', clients));
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllClientsAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    // build a safe, typed sort object
    const sortObj = buildSortObj(sort, order);

    const [clients, total] = await Promise.all([
      Client.find().sort(sortObj).skip(skip).limit(limit),
      Client.countDocuments(),
    ]);

    res.status(200).json(
      ApiResponse.success('Clients', clients, {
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

export const createClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let logoUrl = req.body.logo;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'clients');
      logoUrl = result.url;
    }

    const client = await Client.create({
      ...req.body,
      logo: logoUrl,
    });

    res.status(201).json(ApiResponse.success('Client created', client));
  } catch (error) {
    next(error);
  }
};

export const updateClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const client = await Client.findById(req.params.id);

    if (!client) {
      throw ApiError.notFound('Client not found');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'clients');
      req.body.logo = result.url;
    }

    Object.assign(client, req.body);
    await client.save();

    res.status(200).json(ApiResponse.success('Client updated', client));
  } catch (error) {
    next(error);
  }
};

export const deleteClient = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);

    if (!client) {
      throw ApiError.notFound('Client not found');
    }

    res.status(200).json(ApiResponse.success('Client deleted'));
  } catch (error) {
    next(error);
  }
};

export const reorderClients = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { orders } = req.body;

    await Promise.all(
      orders.map(({ id, order }: { id: string; order: number }) =>
        Client.findByIdAndUpdate(id, { order })
      )
    );

    res.status(200).json(ApiResponse.success('Clients reordered'));
  } catch (error) {
    next(error);
  }
};
