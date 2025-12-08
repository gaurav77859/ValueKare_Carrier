"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorderServices = exports.deleteService = exports.updateService = exports.createService = exports.getServiceBySlug = exports.getAllServices = void 0;
const Service_1 = require("../models/Service");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
const helpers_1 = require("../utils/helpers");
// Public
const getAllServices = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isActive: true };
        if (req.query.featured === 'true') {
            filter.isFeatured = true;
        }
        const [services, total] = await Promise.all([
            Service_1.Service.find(filter)
                .sort({ [sort]: order })
                .skip(skip)
                .limit(limit),
            Service_1.Service.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Services', services, {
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
exports.getAllServices = getAllServices;
const getServiceBySlug = async (req, res, next) => {
    try {
        const service = await Service_1.Service.findOne({
            slug: req.params.slug,
            isActive: true,
        });
        if (!service) {
            throw ApiError_1.ApiError.notFound('Service not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Service', service));
    }
    catch (error) {
        next(error);
    }
};
exports.getServiceBySlug = getServiceBySlug;
// Admin
const createService = async (req, res, next) => {
    try {
        let imageUrl = req.body.image;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'services');
            imageUrl = result.url;
        }
        const service = await Service_1.Service.create({
            ...req.body,
            image: imageUrl,
        });
        res.status(201).json(ApiResponse_1.ApiResponse.success('Service created', service));
    }
    catch (error) {
        next(error);
    }
};
exports.createService = createService;
const updateService = async (req, res, next) => {
    try {
        const service = await Service_1.Service.findById(req.params.id);
        if (!service) {
            throw ApiError_1.ApiError.notFound('Service not found');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'services');
            req.body.image = result.url;
        }
        Object.assign(service, req.body);
        await service.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Service updated', service));
    }
    catch (error) {
        next(error);
    }
};
exports.updateService = updateService;
const deleteService = async (req, res, next) => {
    try {
        const service = await Service_1.Service.findByIdAndDelete(req.params.id);
        if (!service) {
            throw ApiError_1.ApiError.notFound('Service not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Service deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteService = deleteService;
const reorderServices = async (req, res, next) => {
    try {
        const { orders } = req.body; // Array of { id, order }
        await Promise.all(orders.map(({ id, order }) => Service_1.Service.findByIdAndUpdate(id, { order })));
        res.status(200).json(ApiResponse_1.ApiResponse.success('Services reordered'));
    }
    catch (error) {
        next(error);
    }
};
exports.reorderServices = reorderServices;
//# sourceMappingURL=servicesController.js.map