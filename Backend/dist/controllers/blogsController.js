"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.togglePublishStatus = exports.deleteBlog = exports.updateBlog = exports.createBlog = exports.getAllBlogsAdmin = exports.getTags = exports.getCategories = exports.getBlogBySlug = exports.getAllBlogs = void 0;
const Blog_1 = require("../models/Blog");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
const helpers_1 = require("../utils/helpers");
// Public
const getAllBlogs = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isPublished: true };
        if (req.query.category) {
            filter.category = req.query.category;
        }
        if (req.query.tag) {
            filter.tags = { $in: [req.query.tag] };
        }
        if (req.query.featured === 'true') {
            filter.isFeatured = true;
        }
        if (req.query.search) {
            const q = req.query.search;
            filter.$or = [
                { title: { $regex: q, $options: 'i' } },
                { excerpt: { $regex: q, $options: 'i' } },
                { tags: { $in: [new RegExp(q, 'i')] } },
            ];
        }
        const [blogs, total] = await Promise.all([
            Blog_1.Blog.find(filter)
                .sort({ [sort]: order })
                .skip(skip)
                .limit(limit),
            Blog_1.Blog.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blogs', blogs, {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.getAllBlogs = getAllBlogs;
const getBlogBySlug = async (req, res, next) => {
    try {
        const blog = await Blog_1.Blog.findOneAndUpdate({ slug: req.params.slug, isPublished: true }, { $inc: { views: 1 } }, { new: true });
        if (!blog) {
            throw ApiError_1.ApiError.notFound('Blog not found');
        }
        // Get related blogs
        const relatedBlogs = await Blog_1.Blog.find({
            _id: { $ne: blog._id },
            isPublished: true,
            $or: [{ category: blog.category }, { tags: { $in: blog.tags } }],
        })
            .limit(3)
            .select('title slug excerpt featuredImage publishedAt');
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blog', { blog, relatedBlogs }));
    }
    catch (error) {
        next(error);
    }
};
exports.getBlogBySlug = getBlogBySlug;
const getCategories = async (req, res, next) => {
    try {
        const categories = await Blog_1.Blog.aggregate([
            { $match: { isPublished: true } },
            { $group: { _id: '$category', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Categories', categories));
    }
    catch (error) {
        next(error);
    }
};
exports.getCategories = getCategories;
const getTags = async (req, res, next) => {
    try {
        const tags = await Blog_1.Blog.aggregate([
            { $match: { isPublished: true } },
            { $unwind: '$tags' },
            { $group: { _id: '$tags', count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 20 },
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Tags', tags));
    }
    catch (error) {
        next(error);
    }
};
exports.getTags = getTags;
// Admin
const getAllBlogsAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = {};
        if (req.query.isPublished !== undefined) {
            filter.isPublished = req.query.isPublished === 'true';
        }
        const [blogs, total] = await Promise.all([
            Blog_1.Blog.find(filter)
                .sort({ [sort]: order })
                .skip(skip)
                .limit(limit),
            Blog_1.Blog.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blogs', blogs, {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.getAllBlogsAdmin = getAllBlogsAdmin;
const createBlog = async (req, res, next) => {
    try {
        let featuredImageUrl = req.body.featuredImage;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'blogs');
            featuredImageUrl = result.url;
        }
        const blog = await Blog_1.Blog.create({
            ...req.body,
            featuredImage: featuredImageUrl,
        });
        res.status(201).json(ApiResponse_1.ApiResponse.success('Blog created', blog));
    }
    catch (error) {
        next(error);
    }
};
exports.createBlog = createBlog;
const updateBlog = async (req, res, next) => {
    try {
        const blog = await Blog_1.Blog.findById(req.params.id);
        if (!blog) {
            throw ApiError_1.ApiError.notFound('Blog not found');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'blogs');
            req.body.featuredImage = result.url;
        }
        Object.assign(blog, req.body);
        await blog.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blog updated', blog));
    }
    catch (error) {
        next(error);
    }
};
exports.updateBlog = updateBlog;
const deleteBlog = async (req, res, next) => {
    try {
        const blog = await Blog_1.Blog.findByIdAndDelete(req.params.id);
        if (!blog) {
            throw ApiError_1.ApiError.notFound('Blog not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blog deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteBlog = deleteBlog;
const togglePublishStatus = async (req, res, next) => {
    try {
        const blog = await Blog_1.Blog.findById(req.params.id);
        if (!blog) {
            throw ApiError_1.ApiError.notFound('Blog not found');
        }
        blog.isPublished = !blog.isPublished;
        if (blog.isPublished && !blog.publishedAt) {
            blog.publishedAt = new Date();
        }
        await blog.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Blog status updated', blog));
    }
    catch (error) {
        next(error);
    }
};
exports.togglePublishStatus = togglePublishStatus;
//# sourceMappingURL=blogsController.js.map