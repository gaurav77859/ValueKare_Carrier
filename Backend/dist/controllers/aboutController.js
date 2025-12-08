"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeHistoryItem = exports.addHistoryItem = exports.removeValue = exports.addValue = exports.removeTeamMember = exports.updateTeamMember = exports.addTeamMember = exports.updateAboutContent = exports.getAboutContent = void 0;
const About_1 = require("../models/About");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
// Public
const getAboutContent = async (req, res, next) => {
    try {
        const about = await About_1.About.findOne({ isActive: true });
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('About content', about));
    }
    catch (error) {
        next(error);
    }
};
exports.getAboutContent = getAboutContent;
// Admin
const updateAboutContent = async (req, res, next) => {
    try {
        let about = await About_1.About.findOne();
        if (!about) {
            about = new About_1.About(req.body);
        }
        else {
            Object.assign(about, req.body);
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'about');
            about.companyImage = result.url;
        }
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('About content updated', about));
    }
    catch (error) {
        next(error);
    }
};
exports.updateAboutContent = updateAboutContent;
// Team Members
const addTeamMember = async (req, res, next) => {
    try {
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found. Create about content first.');
        }
        let imageUrl = req.body.image;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'team');
            imageUrl = result.url;
        }
        about.teamMembers.push({
            ...req.body,
            image: imageUrl,
        });
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Team member added', about));
    }
    catch (error) {
        next(error);
    }
};
exports.addTeamMember = addTeamMember;
const updateTeamMember = async (req, res, next) => {
    try {
        const { index } = req.params;
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        const idx = parseInt(index);
        if (idx < 0 || idx >= about.teamMembers.length) {
            throw ApiError_1.ApiError.badRequest('Invalid team member index');
        }
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'team');
            req.body.image = result.url;
        }
        about.teamMembers[idx] = {
            ...about.teamMembers[idx],
            ...req.body,
        };
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Team member updated', about));
    }
    catch (error) {
        next(error);
    }
};
exports.updateTeamMember = updateTeamMember;
const removeTeamMember = async (req, res, next) => {
    try {
        const { index } = req.params;
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        about.teamMembers.splice(parseInt(index), 1);
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Team member removed', about));
    }
    catch (error) {
        next(error);
    }
};
exports.removeTeamMember = removeTeamMember;
// Values
const addValue = async (req, res, next) => {
    try {
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        about.values.push(req.body);
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Value added', about));
    }
    catch (error) {
        next(error);
    }
};
exports.addValue = addValue;
const removeValue = async (req, res, next) => {
    try {
        const { index } = req.params;
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        about.values.splice(parseInt(index), 1);
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Value removed', about));
    }
    catch (error) {
        next(error);
    }
};
exports.removeValue = removeValue;
// History Timeline
const addHistoryItem = async (req, res, next) => {
    try {
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        about.history.push(req.body);
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('History item added', about));
    }
    catch (error) {
        next(error);
    }
};
exports.addHistoryItem = addHistoryItem;
const removeHistoryItem = async (req, res, next) => {
    try {
        const { index } = req.params;
        const about = await About_1.About.findOne();
        if (!about) {
            throw ApiError_1.ApiError.notFound('About content not found');
        }
        about.history.splice(parseInt(index), 1);
        await about.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('History item removed', about));
    }
    catch (error) {
        next(error);
    }
};
exports.removeHistoryItem = removeHistoryItem;
//# sourceMappingURL=aboutController.js.map