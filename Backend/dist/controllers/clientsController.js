"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorderClients = exports.deleteClient = exports.updateClient = exports.createClient = exports.getAllClientsAdmin = exports.getClientTestimonials = exports.getAllClients = void 0;
const Client_1 = require("../models/Client");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
const helpers_1 = require("../utils/helpers");
const buildSortObj = (sort, order) => {
    const field = String(sort || 'order'); // default to 'order' field
    const ord = order === 1 || order === -1
        ? order
        : (order === 'asc' ? 1 : -1); // fallback: treat anything else as desc (-1)
    const sortObj = { [field]: ord };
    return sortObj;
};
// Public
const getAllClients = async (req, res, next) => {
    try {
        const { page, limit, skip } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isActive: true };
        if (req.query.featured === 'true') {
            filter.isFeatured = true;
        }
        const [clients, total] = await Promise.all([
            Client_1.Client.find(filter).sort({ order: 1 }).skip(skip).limit(limit),
            Client_1.Client.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Clients', clients, {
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
exports.getAllClients = getAllClients;
const getClientTestimonials = async (req, res, next) => {
    try {
        const clients = await Client_1.Client.find({
            isActive: true,
            'testimonial.content': { $exists: true, $ne: '' },
        })
            .select('name logo testimonial')
            .sort({ order: 1 });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Testimonials', clients));
    }
    catch (error) {
        next(error);
    }
};
exports.getClientTestimonials = getClientTestimonials;
// Admin
const getAllClientsAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        // build a safe, typed sort object
        const sortObj = buildSortObj(sort, order);
        const [clients, total] = await Promise.all([
            Client_1.Client.find().sort(sortObj).skip(skip).limit(limit),
            Client_1.Client.countDocuments(),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Clients', clients, {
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
exports.getAllClientsAdmin = getAllClientsAdmin;
const createClient = async (req, res, next) => {
    try {
        let logoUrl = req.body.logo;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'clients');
            logoUrl = result.url;
        }
        const client = await Client_1.Client.create({
            ...req.body,
            logo: logoUrl,
        });
        res.status(201).json(ApiResponse_1.ApiResponse.success('Client created', client));
    }
    catch (error) {
        next(error);
    }
};
exports.createClient = createClient;
const updateClient = async (req, res, next) => {
    try {
        const client = await Client_1.Client.findById(req.params.id);
        if (!client) {
            throw ApiError_1.ApiError.notFound('Client not found');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'clients');
            req.body.logo = result.url;
        }
        Object.assign(client, req.body);
        await client.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Client updated', client));
    }
    catch (error) {
        next(error);
    }
};
exports.updateClient = updateClient;
const deleteClient = async (req, res, next) => {
    try {
        const client = await Client_1.Client.findByIdAndDelete(req.params.id);
        if (!client) {
            throw ApiError_1.ApiError.notFound('Client not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Client deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteClient = deleteClient;
const reorderClients = async (req, res, next) => {
    try {
        const { orders } = req.body;
        await Promise.all(orders.map(({ id, order }) => Client_1.Client.findByIdAndUpdate(id, { order })));
        res.status(200).json(ApiResponse_1.ApiResponse.success('Clients reordered'));
    }
    catch (error) {
        next(error);
    }
};
exports.reorderClients = reorderClients;
//# sourceMappingURL=clientsController.js.map