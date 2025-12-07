import { Request, Response, NextFunction } from 'express';
import { Blog } from '../models/Blog';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';
import { parseQueryParams } from '../utils/helpers';

// Public
export const getAllBlogs = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = { isPublished: true };

    if (req.query.category) {
      filter.category = req.query.category as string;
    }
    if (req.query.tag) {
      filter.tags = { $in: [req.query.tag as string] };
    }
    if (req.query.featured === 'true') {
      filter.isFeatured = true;
    }
    if (req.query.search) {
      const q = req.query.search as string;
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { excerpt: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } },
      ];
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .sort({ [sort]: order as 1 | -1 })
        .skip(skip)
        .limit(limit),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Blogs', blogs, {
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

export const getBlogBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, isPublished: true },
      { $inc: { views: 1 } },
      { new: true }
    );

    if (!blog) {
      throw ApiError.notFound('Blog not found');
    }

    // Get related blogs
    const relatedBlogs = await Blog.find({
      _id: { $ne: blog._id },
      isPublished: true,
      $or: [{ category: blog.category }, { tags: { $in: blog.tags } }],
    })
      .limit(3)
      .select('title slug excerpt featuredImage publishedAt');

    res.status(200).json(ApiResponse.success('Blog', { blog, relatedBlogs }));
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const categories = await Blog.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.status(200).json(ApiResponse.success('Categories', categories));
  } catch (error) {
    next(error);
  }
};

export const getTags = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const tags = await Blog.aggregate([
      { $match: { isPublished: true } },
      { $unwind: '$tags' },
      { $group: { _id: '$tags', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 },
    ]);
    res.status(200).json(ApiResponse.success('Tags', tags));
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllBlogsAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = {};

    if (req.query.isPublished !== undefined) {
      filter.isPublished = (req.query.isPublished as string) === 'true';
    }

    const [blogs, total] = await Promise.all([
      Blog.find(filter)
        .sort({ [sort]: order as 1 | -1 })
        .skip(skip)
        .limit(limit),
      Blog.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Blogs', blogs, {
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

export const createBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let featuredImageUrl = req.body.featuredImage;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'blogs');
      featuredImageUrl = result.url;
    }

    const blog = await Blog.create({
      ...req.body,
      featuredImage: featuredImageUrl,
    });

    res.status(201).json(ApiResponse.success('Blog created', blog));
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      throw ApiError.notFound('Blog not found');
    }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'blogs');
      req.body.featuredImage = result.url;
    }

    Object.assign(blog, req.body);
    await blog.save();

    res.status(200).json(ApiResponse.success('Blog updated', blog));
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      throw ApiError.notFound('Blog not found');
    }

    res.status(200).json(ApiResponse.success('Blog deleted'));
  } catch (error) {
    next(error);
  }
};

export const togglePublishStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      throw ApiError.notFound('Blog not found');
    }

    blog.isPublished = !blog.isPublished;
    if (blog.isPublished && !blog.publishedAt) {
      blog.publishedAt = new Date();
    }
    await blog.save();

    res.status(200).json(ApiResponse.success('Blog status updated', blog));
  } catch (error) {
    next(error);
  }
};
