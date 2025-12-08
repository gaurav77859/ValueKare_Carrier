"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorderGallery = exports.bulkUploadGallery = exports.deleteGalleryItem = exports.updateGalleryItem = exports.createGalleryItem = exports.getAllGalleryItemsAdmin = exports.getGalleryCategories = exports.getAllGalleryItems = void 0;
const Gallery_1 = require("../models/Gallery");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
const helpers_1 = require("../utils/helpers");
const buildSortObj = (sort, order, defaultField = 'order') => {
    const field = String(sort || defaultField);
    const ord = order === 1 || order === -1
        ? order
        : (order === 'asc' ? 1 : -1);
    const sortObj = { [field]: ord };
    return sortObj;
};
// Public
const getAllGalleryItems = async (req, res, next) => {
    try {
        const { page, limit, skip } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isActive: true };
        if (req.query.category) {
            filter.category = req.query.category;
        }
        const [items, total] = await Promise.all([
            Gallery_1.Gallery.find(filter).sort({ order: 1 }).skip(skip).limit(limit),
            Gallery_1.Gallery.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Gallery items', items, {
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
exports.getAllGalleryItems = getAllGalleryItems;
const getGalleryCategories = async (req, res, next) => {
    try {
        const categories = await Gallery_1.Gallery.distinct('category', { isActive: true });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Categories', categories));
    }
    catch (error) {
        next(error);
    }
};
exports.getGalleryCategories = getGalleryCategories;
// Admin
const getAllGalleryItemsAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const sortObj = buildSortObj(sort, order, 'order');
        const [items, total] = await Promise.all([
            Gallery_1.Gallery.find().sort(sortObj).skip(skip).limit(limit),
            Gallery_1.Gallery.countDocuments(),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Gallery items', items, {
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
exports.getAllGalleryItemsAdmin = getAllGalleryItemsAdmin;
const createGalleryItem = async (req, res, next) => {
    try {
        if (!req.file) {
            throw ApiError_1.ApiError.badRequest('Image is required');
        }
        const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'gallery');
        const item = await Gallery_1.Gallery.create({
            ...req.body,
            image: result.url,
        });
        res.status(201).json(ApiResponse_1.ApiResponse.success('Gallery item created', item));
    }
    catch (error) {
        next(error);
    }
};
exports.createGalleryItem = createGalleryItem;
const updateGalleryItem = async (req, res, next) => {
    try {
        const item = await Gallery_1.Gallery.findById(req.params.id);
        if (!item) {
            throw ApiError_1.ApiError.notFound('Gallery item not found');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'gallery');
            req.body.image = result.url;
        }
        Object.assign(item, req.body);
        await item.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Gallery item updated', item));
    }
    catch (error) {
        next(error);
    }
};
exports.updateGalleryItem = updateGalleryItem;
const deleteGalleryItem = async (req, res, next) => {
    try {
        const item = await Gallery_1.Gallery.findByIdAndDelete(req.params.id);
        if (!item) {
            throw ApiError_1.ApiError.notFound('Gallery item not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Gallery item deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteGalleryItem = deleteGalleryItem;
const bulkUploadGallery = async (req, res, next) => {
    try {
        const files = req.files;
        if (!files || files.length === 0) {
            throw ApiError_1.ApiError.badRequest('At least one image is required');
        }
        const items = await Promise.all(files.map(async (file, index) => {
            const result = await (0, fileService_1.uploadToCloudinary)(file.path, 'gallery');
            return Gallery_1.Gallery.create({
                title: req.body.title || `Gallery Image ${index + 1}`,
                category: req.body.category || 'General',
                image: result.url,
                order: index,
            });
        }));
        res.status(201).json(ApiResponse_1.ApiResponse.success('Gallery items created', items));
    }
    catch (error) {
        next(error);
    }
};
exports.bulkUploadGallery = bulkUploadGallery;
const reorderGallery = async (req, res, next) => {
    try {
        const { orders } = req.body;
        await Promise.all(orders.map(({ id, order }) => Gallery_1.Gallery.findByIdAndUpdate(id, { order })));
        res.status(200).json(ApiResponse_1.ApiResponse.success('Gallery reordered'));
    }
    catch (error) {
        next(error);
    }
};
exports.reorderGallery = reorderGallery;
//# sourceMappingURL=galleryController.js.map