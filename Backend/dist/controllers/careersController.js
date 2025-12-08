"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toggleCareerStatus = exports.deleteCareer = exports.updateCareer = exports.createCareer = exports.getAllCareersAdmin = exports.getDepartments = exports.getCareerBySlug = exports.getAllCareers = void 0;
const Career_1 = require("../models/Career");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const helpers_1 = require("../utils/helpers");
// Helper: build a typed sort object
const buildSortObj = (sort, order) => {
    const field = String(sort || 'createdAt'); // default field
    const ord = order === 1 || order === -1 ? order : (order === 'asc' ? 1 : -1);
    const sortObj = { [field]: ord };
    return sortObj;
};
// Public
const getAllCareers = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = { isActive: true };
        if (req.query.department) {
            filter.department = req.query.department;
        }
        if (req.query.locationType) {
            filter.locationType = req.query.locationType;
        }
        if (req.query.employmentType) {
            filter.employmentType = req.query.employmentType;
        }
        if (req.query.experienceLevel) {
            filter.experienceLevel = req.query.experienceLevel;
        }
        if (req.query.search) {
            const q = String(req.query.search);
            filter.$or = [
                { title: { $regex: q, $options: 'i' } },
                { department: { $regex: q, $options: 'i' } },
                { skills: { $in: [new RegExp(q, 'i')] } },
            ];
        }
        const sortObj = buildSortObj(sort, order);
        const [careers, total] = await Promise.all([
            Career_1.Career.find(filter)
                .sort(sortObj)
                .skip(skip)
                .limit(limit)
                .select('-responsibilities -requirements -niceToHave'),
            Career_1.Career.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Careers', careers, {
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
exports.getAllCareers = getAllCareers;
const getCareerBySlug = async (req, res, next) => {
    try {
        const career = await Career_1.Career.findOne({
            slug: req.params.slug,
            isActive: true,
        });
        if (!career) {
            throw ApiError_1.ApiError.notFound('Career not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Career', career));
    }
    catch (error) {
        next(error);
    }
};
exports.getCareerBySlug = getCareerBySlug;
const getDepartments = async (req, res, next) => {
    try {
        const departments = await Career_1.Career.distinct('department', { isActive: true });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Departments', departments));
    }
    catch (error) {
        next(error);
    }
};
exports.getDepartments = getDepartments;
// Admin
const getAllCareersAdmin = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = {};
        if (req.query.isActive !== undefined) {
            filter.isActive = req.query.isActive === 'true';
        }
        const sortObj = buildSortObj(sort, order);
        const [careers, total] = await Promise.all([
            Career_1.Career.find(filter).sort(sortObj).skip(skip).limit(limit),
            Career_1.Career.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Careers', careers, {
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
exports.getAllCareersAdmin = getAllCareersAdmin;
const createCareer = async (req, res, next) => {
    try {
        const career = await Career_1.Career.create(req.body);
        res.status(201).json(ApiResponse_1.ApiResponse.success('Career created', career));
    }
    catch (error) {
        next(error);
    }
};
exports.createCareer = createCareer;
const updateCareer = async (req, res, next) => {
    try {
        const career = await Career_1.Career.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!career) {
            throw ApiError_1.ApiError.notFound('Career not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Career updated', career));
    }
    catch (error) {
        next(error);
    }
};
exports.updateCareer = updateCareer;
const deleteCareer = async (req, res, next) => {
    try {
        const career = await Career_1.Career.findByIdAndDelete(req.params.id);
        if (!career) {
            throw ApiError_1.ApiError.notFound('Career not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Career deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteCareer = deleteCareer;
const toggleCareerStatus = async (req, res, next) => {
    try {
        const career = await Career_1.Career.findById(req.params.id);
        if (!career) {
            throw ApiError_1.ApiError.notFound('Career not found');
        }
        career.isActive = !career.isActive;
        await career.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Career status updated', career));
    }
    catch (error) {
        next(error);
    }
};
exports.toggleCareerStatus = toggleCareerStatus;
//# sourceMappingURL=careersController.js.map