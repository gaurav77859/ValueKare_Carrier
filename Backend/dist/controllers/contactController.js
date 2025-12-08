"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSubmissionStats = exports.deleteSubmission = exports.replyToSubmission = exports.updateSubmissionStatus = exports.getSubmissionById = exports.getAllSubmissions = exports.updateContactInfo = exports.submitContactForm = exports.getContactInfo = void 0;
const Contact_1 = require("../models/Contact");
const ContactSubmission_1 = require("../models/ContactSubmission");
const ApiError_1 = require("../utils/ApiError");
const ApiResponse_1 = require("../utils/ApiResponse");
const emailService_1 = require("../services/emailService");
const helpers_1 = require("../utils/helpers");
const env_1 = require("../src/config/env");
/**
 * Build a typed sort object for Mongoose so TS can pick the correct overload.
 */
const buildSortObj = (sort, order) => {
    const field = String(sort || 'createdAt'); // default field
    const ord = order === 1 || order === -1
        ? order
        : (order === 'asc' ? 1 : -1);
    const sortObj = { [field]: ord };
    return sortObj;
};
// Public - Get Contact Info
const getContactInfo = async (req, res, next) => {
    try {
        const contact = await Contact_1.Contact.findOne({ isActive: true });
        if (!contact) {
            throw ApiError_1.ApiError.notFound('Contact information not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Contact info', contact));
    }
    catch (error) {
        next(error);
    }
};
exports.getContactInfo = getContactInfo;
// Public - Submit Contact Form
const submitContactForm = async (req, res, next) => {
    try {
        const submission = await ContactSubmission_1.ContactSubmission.create({
            ...req.body,
            ipAddress: req.ip,
            userAgent: req.get('User-Agent'),
        });
        // Send confirmation email to user
        try {
            await (0, emailService_1.sendContactConfirmation)(req.body.email, req.body.name);
        }
        catch (emailError) {
            console.error('Failed to send confirmation email:', emailError);
        }
        // Notify admin
        try {
            if (env_1.config.admin.email) {
                await (0, emailService_1.sendEmail)({
                    to: env_1.config.admin.email,
                    subject: `New Contact Form Submission: ${req.body.subject}`,
                    html: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${req.body.name}</p>
            <p><strong>Email:</strong> ${req.body.email}</p>
            <p><strong>Phone:</strong> ${req.body.phone || 'Not provided'}</p>
            <p><strong>Company:</strong> ${req.body.company || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${req.body.subject}</p>
            <p><strong>Message:</strong></p>
            <p>${req.body.message}</p>
          `,
                });
            }
        }
        catch (emailError) {
            console.error('Failed to send admin notification:', emailError);
        }
        res.status(201).json(ApiResponse_1.ApiResponse.success('Message sent successfully', {
            id: submission._id,
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.submitContactForm = submitContactForm;
// Admin - Update Contact Info
const updateContactInfo = async (req, res, next) => {
    try {
        let contact = await Contact_1.Contact.findOne();
        if (!contact) {
            contact = new Contact_1.Contact(req.body);
        }
        else {
            Object.assign(contact, req.body);
        }
        await contact.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Contact info updated', contact));
    }
    catch (error) {
        next(error);
    }
};
exports.updateContactInfo = updateContactInfo;
// Admin - Get All Submissions
const getAllSubmissions = async (req, res, next) => {
    try {
        const { page, limit, skip, sort, order } = (0, helpers_1.parseQueryParams)(req.query);
        const filter = {};
        if (req.query.status) {
            filter.status = req.query.status;
        }
        const sortObj = buildSortObj(sort, order);
        const [submissions, total] = await Promise.all([
            ContactSubmission_1.ContactSubmission.find(filter)
                .sort(sortObj)
                .skip(skip)
                .limit(limit),
            ContactSubmission_1.ContactSubmission.countDocuments(filter),
        ]);
        res.status(200).json(ApiResponse_1.ApiResponse.success('Submissions', submissions, {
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
exports.getAllSubmissions = getAllSubmissions;
// Admin - Get Single Submission
const getSubmissionById = async (req, res, next) => {
    try {
        const submission = await ContactSubmission_1.ContactSubmission.findById(req.params.id);
        if (!submission) {
            throw ApiError_1.ApiError.notFound('Submission not found');
        }
        // Mark as read if new
        if (submission.status === 'new') {
            submission.status = 'read';
            await submission.save();
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Submission', submission));
    }
    catch (error) {
        next(error);
    }
};
exports.getSubmissionById = getSubmissionById;
// Admin - Update Submission Status
const updateSubmissionStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const submission = await ContactSubmission_1.ContactSubmission.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!submission) {
            throw ApiError_1.ApiError.notFound('Submission not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Status updated', submission));
    }
    catch (error) {
        next(error);
    }
};
exports.updateSubmissionStatus = updateSubmissionStatus;
// Admin - Reply to Submission
const replyToSubmission = async (req, res, next) => {
    try {
        const { replyMessage } = req.body;
        const submission = await ContactSubmission_1.ContactSubmission.findById(req.params.id);
        if (!submission) {
            throw ApiError_1.ApiError.notFound('Submission not found');
        }
        // Send reply email
        await (0, emailService_1.sendEmail)({
            to: submission.email,
            subject: `Re: ${submission.subject}`,
            html: `
        <div style="font-family: Arial, sans-serif;">
          <p>Dear ${submission.name},</p>
          <p>${replyMessage}</p>
          <hr>
          <p style="color: #666; font-size: 12px;">
            This is in response to your message: "${submission.message.substring(0, 100)}..."
          </p>
        </div>
      `,
        });
        submission.status = 'replied';
        await submission.save();
        res.status(200).json(ApiResponse_1.ApiResponse.success('Reply sent', submission));
    }
    catch (error) {
        next(error);
    }
};
exports.replyToSubmission = replyToSubmission;
// Admin - Delete Submission
const deleteSubmission = async (req, res, next) => {
    try {
        const submission = await ContactSubmission_1.ContactSubmission.findByIdAndDelete(req.params.id);
        if (!submission) {
            throw ApiError_1.ApiError.notFound('Submission not found');
        }
        res.status(200).json(ApiResponse_1.ApiResponse.success('Submission deleted'));
    }
    catch (error) {
        next(error);
    }
};
exports.deleteSubmission = deleteSubmission;
// Admin - Get Submission Stats
const getSubmissionStats = async (req, res, next) => {
    try {
        const stats = await ContactSubmission_1.ContactSubmission.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                },
            },
        ]);
        const total = await ContactSubmission_1.ContactSubmission.countDocuments();
        const today = await ContactSubmission_1.ContactSubmission.countDocuments({
            createdAt: {
                $gte: new Date(new Date().setHours(0, 0, 0, 0)),
            },
        });
        res.status(200).json(ApiResponse_1.ApiResponse.success('Submission Stats', {
            byStatus: stats,
            total,
            today,
        }));
    }
    catch (error) {
        next(error);
    }
};
exports.getSubmissionStats = getSubmissionStats;
//# sourceMappingURL=contactController.js.map