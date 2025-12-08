"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorderSolutions = exports.deleteSolution = exports.updateSolution = exports.createSolution = exports.getAllSolutionsAdmin = exports.getIndustries = exports.getSolutionBySlug = exports.getAllSolutions = void 0;
const Solution_1 = require("../models/Solution");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService"); // fixed import
const helpers_1 = require("../utils/helpers");
/**
 * Build a typed sort object for Mongoose:
 * - field: string (defaults to provided defaultField)
 * - ord: 1 | -1 (derived from order input)
 */
const buildSortObj = (sort, order, defaultField = 'createdAt') => {
    const field = String(sort || defaultField);
    const ord = order === 1 || order === -1
        ? order
        : (order === 'asc' ? 1 : -1);
    const sortObj = { [field]: ord };
    return sortObj;
};
/**
 * Build combined sort with primary 'order' (ascending by default)
 * and optional secondary user-provided sort (e.g. sort=createdAt&order=desc).
 *
 * Example result: { order: 1, createdAt: -1 }
 */
const buildCombinedSort = (sort, order) => {
    const primary = { order: 1 }; // default primary sort
    // If the requested sort is 'order', don't duplicate
    const field = String(sort || '');
    if (!field || field === 'order')
        return primary;
    const secondary = buildSortObj(sort, order, 'createdAt');
    return { ...primary, ...secondary };
};
// Public
const getAllSolutions = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isActive: true };
        if (req.query.industry) {
            filter.industry = req.query.industry;
        }
        if (req.query.featured === 'true') {
            filter.isFeatured = true;
        }
        const sortObj = buildCombinedSort(sort, order);
        const [solutions, total] = await Promise.all([
            Solution_1.Solution.find(filter)
                .sort(sortObj)
                .skip(skip)
                .limit(limit)
                .select('-fullDescription -caseStudies'),
            Solution_1.Solution.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solutions', solutions, {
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
exports.getAllSolutions = getAllSolutions;
const getSolutionBySlug = async (req, res, next) => {
    try {
        const solution = await Solution_1.Solution.findOne({
            slug: req.params.slug,
            isActive: true,
        });
        if (!solution) {
            throw ApiError_1.ApiError.notFound('Solution not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solution', solution));
    }
    catch (error) {
        next(error);
    }
};
exports.getSolutionBySlug = getSolutionBySlug;
const getIndustries = async (req, res, next) => {
    try {
        const industries = await Solution_1.Solution.distinct('industry', { isActive: true });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Industries', industries));
    }
    catch (error) {
        next(error);
    }
};
exports.getIndustries = getIndustries;
// Admin
const getAllSolutionsAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const sortObj = buildSortObj(sort, order, 'createdAt');
        const [solutions, total] = await Promise.all([
            Solution_1.Solution.find().sort(sortObj).skip(skip).limit(limit),
            Solution_1.Solution.countDocuments(),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solutions', solutions, {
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
exports.getAllSolutionsAdmin = getAllSolutionsAdmin;
const createSolution = async (req, res, next) => {
    try {
        let imageUrl = req.body.image;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'solutions');
            imageUrl = result.url;
        }
        const solution = await Solution_1.Solution.create({
            ...req.body,
            image: imageUrl,
        });
        res.status(201).json(ApiResponse_1.ApiResponse.success('Solution created', solution));
    }
    catch (error) {
        next(error);
    }
};
exports.createSolution = createSolution;
const updateSolution = async (req, res, next) => {
    try {
        const solution = await Solution_1.Solution.findById(req.params.id);
        if (!solution) {
            throw ApiError_1.ApiError.notFound('Solution not found');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'solutions');
            req.body.image = result.url;
        }
        Object.assign(solution, req.body);
        await solution.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solution updated', solution));
    }
    catch (error) {
        next(error);
    }
};
exports.updateSolution = updateSolution;
const deleteSolution = async (req, res, next) => {
    try {
        const solution = await Solution_1.Solution.findByIdAndDelete(req.params.id);
        if (!solution) {
            throw ApiError_1.ApiError.notFound('Solution not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solution deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteSolution = deleteSolution;
const reorderSolutions = async (req, res, next) => {
    try {
        const { orders } = req.body;
        await Promise.all(orders.map(({ id, order }) => Solution_1.Solution.findByIdAndUpdate(id, { order })));
        res.status(200).json(ApiResponse_1.ApiResponse.success('Solutions reordered'));
    }
    catch (error) {
        next(error);
    }
};
exports.reorderSolutions = reorderSolutions;
//# sourceMappingURL=solutionsController.js.map