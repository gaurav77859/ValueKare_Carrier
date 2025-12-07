// src/controllers/applicationsController.ts
import { Request, Response, NextFunction } from 'express';
import { JobApplication } from '../models/JobApplication';
import { Career } from '../models/Career';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { uploadToCloudinary } from '../services/fileService';
import {
  sendApplicationConfirmation,
  sendNewApplicationNotification,
} from '../services/emailService';
import { parseQueryParams } from '../utils/helpers';

// Public - Submit Application
export const submitApplication = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { jobId } = req.body;

    // Verify job exists and is active
    const job = await Career.findOne({ _id: jobId, isActive: true });
    if (!job) {
      throw ApiError.notFound('Job not found or no longer accepting applications');
    }

    // Check if already applied
    const existingApplication = await JobApplication.findOne({
      jobId,
      email: req.body.email,
    });
    if (existingApplication) {
      throw ApiError.conflict('You have already applied for this position');
    }

    // Handle resume upload
    let resumeUrl = req.body.resume;
    if (req.file) {
      const result = await uploadToCloudinary(req.file.path, 'resumes');
      resumeUrl = result.url;
    }

    const application = await JobApplication.create({
      ...req.body,
      resume: resumeUrl,
    });

    // Update applications count
    await Career.findByIdAndUpdate(jobId, {
      $inc: { applicationsCount: 1 },
    });

    // Send emails (best-effort)
    try {
      await sendApplicationConfirmation(
        req.body.email,
        `${req.body.firstName} ${req.body.lastName}`,
        job.title
      );
      await sendNewApplicationNotification(
        `${req.body.firstName} ${req.body.lastName}`,
        job.title
      );
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    res.status(201).json(
      ApiResponse.success('Application submitted successfully', {
        id: application._id,
      })
    );
  } catch (error) {
    next(error);
  }
};

// Admin
export const getAllApplications = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = {};

    if (req.query.status) {
      filter.status = req.query.status as string;
    }
    if (req.query.jobId) {
      filter.jobId = req.query.jobId as string;
    }

    const [applications, total] = await Promise.all([
      JobApplication.find(filter)
        .sort({ [sort]: order as 1 | -1 })
        .skip(skip)
        .limit(limit),
      JobApplication.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Applications', applications, {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      })
    );
  } catch (error) {
    next(error);
  }
};

export const getApplicationById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const application = await JobApplication.findById(req.params.id).populate(
      'jobId'
    );

    if (!application) {
      throw ApiError.notFound('Application not found');
    }

    res.status(200).json(ApiResponse.success('Application', application));
  } catch (error) {
    next(error);
  }
};

export const updateApplicationStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { status, note, interviewDate } = req.body;

    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      throw ApiError.notFound('Application not found');
    }

    application.status = status;

    if (note) {
      application.notes = application.notes || [];
      application.notes.push({
        content: note,
        addedBy: (req as any).admin?.name || 'Admin',
        addedAt: new Date(),
      });
    }

    if (interviewDate) {
      application.interviewDate = new Date(interviewDate);
    }

    await application.save();

    res.status(200).json(ApiResponse.success('Application updated', application));
  } catch (error) {
    next(error);
  }
};

export const deleteApplication = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const application = await JobApplication.findByIdAndDelete(req.params.id);

    if (!application) {
      throw ApiError.notFound('Application not found');
    }

    // Decrement applications count (guard against missing jobId)
    if (application.jobId) {
      await Career.findByIdAndUpdate(application.jobId, {
        $inc: { applicationsCount: -1 },
      });
    }

    res.status(200).json(ApiResponse.success('Application deleted'));
  } catch (error) {
    next(error);
  }
};

export const getApplicationStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await JobApplication.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const totalApplications = await JobApplication.countDocuments();
    const thisMonth = await JobApplication.countDocuments({
      createdAt: {
        $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      },
    });

    res.status(200).json(
      ApiResponse.success('Application Stats', {
        byStatus: stats,
        total: totalApplications,
        thisMonth,
      })
    );
  } catch (error) {
    next(error);
  }
};
