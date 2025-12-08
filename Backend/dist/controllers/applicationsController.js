"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getApplicationStats = exports.deleteApplication = exports.updateApplicationStatus = exports.getApplicationById = exports.getAllApplications = exports.submitApplication = void 0;
const JobApplication_1 = require("../models/JobApplication");
const Career_1 = require("../models/Career");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const fileService_1 = require("../services/fileService");
const emailService_1 = require("../services/emailService");
const helpers_1 = require("../utils/helpers");
// Public - Submit Application
const submitApplication = async (req, res, next) => {
    try {
        const { jobId } = req.body;
        // Verify job exists and is active
        const job = await Career_1.Career.findOne({ _id: jobId, isActive: true });
        if (!job) {
            throw ApiError_1.ApiError.notFound('Job not found or no longer accepting applications');
        }
        // Check if already applied
        const existingApplication = await JobApplication_1.JobApplication.findOne({
            jobId,
            email: req.body.email,
        });
        if (existingApplication) {
            throw ApiError_1.ApiError.conflict('You have already applied for this position');
        }
        // Handle resume upload
        let resumeUrl = req.body.resume;
        if (req.file) {
            const result = await (0, fileService_1.uploadToCloudinary)(req.file.path, 'resumes');
            resumeUrl = result.url;
        }
        const application = await JobApplication_1.JobApplication.create({
            ...req.body,
            resume: resumeUrl,
        });
        // Update applications count
        await Career_1.Career.findByIdAndUpdate(jobId, {
            $inc: { applicationsCount: 1 },
        });
        // Send emails (best-effort)
        try {
            await (0, emailService_1.sendApplicationConfirmation)(req.body.email, `${req.body.firstName} ${req.body.lastName}`, job.title);
            await (0, emailService_1.sendNewApplicationNotification)(`${req.body.firstName} ${req.body.lastName}`, job.title);
        }
        catch (emailError) {
            console.error('Email sending failed:', emailError);
        }
        res.status(201).json(ApiResponse_1.ApiResponse.success('Application submitted successfully', {
            id: application._id,
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.submitApplication = submitApplication;
// Admin
const getAllApplications = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = {};
        if (req.query.status) {
            filter.status = req.query.status;
        }
        if (req.query.jobId) {
            filter.jobId = req.query.jobId;
        }
        const [applications, total] = await Promise.all([
            JobApplication_1.JobApplication.find(filter)
                .sort({ [sort]: order })
                .skip(skip)
                .limit(limit),
            JobApplication_1.JobApplication.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Applications', applications, {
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
exports.getAllApplications = getAllApplications;
const getApplicationById = async (req, res, next) => {
    try {
        const application = await JobApplication_1.JobApplication.findById(req.params.id).populate('jobId');
        if (!application) {
            throw ApiError_1.ApiError.notFound('Application not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Application', application));
    }
    catch (error) {
        next(error);
    }
};
exports.getApplicationById = getApplicationById;
const updateApplicationStatus = async (req, res, next) => {
    try {
        const { status, note, interviewDate } = req.body;
        const application = await JobApplication_1.JobApplication.findById(req.params.id);
        if (!application) {
            throw ApiError_1.ApiError.notFound('Application not found');
        }
        application.status = status;
        if (note) {
            application.notes = application.notes || [];
            application.notes.push({
                content: note,
                addedBy: req.admin?.name || 'Admin',
                addedAt: new Date(),
            });
        }
        if (interviewDate) {
            application.interviewDate = new Date(interviewDate);
        }
        await application.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Application updated', application));
    }
    catch (error) {
        next(error);
    }
};
exports.updateApplicationStatus = updateApplicationStatus;
const deleteApplication = async (req, res, next) => {
    try {
        const application = await JobApplication_1.JobApplication.findByIdAndDelete(req.params.id);
        if (!application) {
            throw ApiError_1.ApiError.notFound('Application not found');
        }
        // Decrement applications count (guard against missing jobId)
        if (application.jobId) {
            await Career_1.Career.findByIdAndUpdate(application.jobId, {
                $inc: { applicationsCount: -1 },
            });
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Application deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteApplication = deleteApplication;
const getApplicationStats = async (req, res, next) => {
    try {
        const stats = await JobApplication_1.JobApplication.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                },
            },
        ]);
        const totalApplications = await JobApplication_1.JobApplication.countDocuments();
        const thisMonth = await JobApplication_1.JobApplication.countDocuments({
            createdAt: {
                $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
            },
        });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Application Stats', {
            byStatus: stats,
            total: totalApplications,
            thisMonth,
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.getApplicationStats = getApplicationStats;
//# sourceMappingURL=applicationsController.js.map