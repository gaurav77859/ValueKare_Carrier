"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeWhyChooseUs = exports.addWhyChooseUs = exports.removeStat = exports.addStat = exports.updateHomeContent = exports.getHomeContent = void 0;
const Home_1 = require("../models/Home");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
// Public
const getHomeContent = async (req, res, next) => {
    try {
        const home = await Home_1.Home.findOne({ isActive: true });
        if (!home) {
            throw ApiError_1.ApiError.notFound('Home content not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Home content', home));
    }
    catch (error) {
        next(error);
    }
};
exports.getHomeContent = getHomeContent;
// Admin
const updateHomeContent = async (req, res, next) => {
    try {
        let home = await Home_1.Home.findOne();
        if (!home) {
            home = new Home_1.Home(req.body);
        }
        else {
            Object.assign(home, req.body);
        }
        // Handle image upload
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'home');
            home.heroImage = result.url;
        }
        await home.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Home content updated', home));
    }
    catch (error) {
        next(error);
    }
};
exports.updateHomeContent = updateHomeContent;
const addStat = async (req, res, next) => {
    try {
        const home = await Home_1.Home.findOne();
        if (!home) {
            throw ApiError_1.ApiError.notFound('Home content not found');
        }
        home.featuredStats.push(req.body);
        await home.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Stat added', home));
    }
    catch (error) {
        next(error);
    }
};
exports.addStat = addStat;
const removeStat = async (req, res, next) => {
    try {
        const { index } = req.params;
        const home = await Home_1.Home.findOne();
        if (!home) {
            throw ApiError_1.ApiError.notFound('Home content not found');
        }
        home.featuredStats.splice(parseInt(index), 1);
        await home.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Stat removed', home));
    }
    catch (error) {
        next(error);
    }
};
exports.removeStat = removeStat;
const addWhyChooseUs = async (req, res, next) => {
    try {
        const home = await Home_1.Home.findOne();
        if (!home) {
            throw ApiError_1.ApiError.notFound('Home content not found');
        }
        home.whyChooseUs.push(req.body);
        await home.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Why Choose Us item added', home));
    }
    catch (error) {
        next(error);
    }
};
exports.addWhyChooseUs = addWhyChooseUs;
const removeWhyChooseUs = async (req, res, next) => {
    try {
        const { index } = req.params;
        const home = await Home_1.Home.findOne();
        if (!home) {
            throw ApiError_1.ApiError.notFound('Home content not found');
        }
        home.whyChooseUs.splice(parseInt(index), 1);
        await home.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Why Choose Us item removed', home));
    }
    catch (error) {
        next(error);
    }
};
exports.removeWhyChooseUs = removeWhyChooseUs;
//# sourceMappingURL=homeController.js.map