// src/controllers/contactController.ts
import { Request, Response, NextFunction } from 'express';
import { Contact } from '../models/Contact';
import { ContactSubmission } from '../models/ContactSubmission';
import { ApiError } from '../utils/ApiError';
import { ApiResponse } from '../utils/ApiResponse';
import { sendContactConfirmation, sendEmail } from '../services/emailService';
import { parseQueryParams } from '../utils/helpers';
import { config } from '../src/config/env';

/**
 * Build a typed sort object for Mongoose so TS can pick the correct overload.
 */
const buildSortObj = (sort: unknown, order: unknown) => {
  const field = String(sort || 'createdAt'); // default field
  const ord =
    order === 1 || order === -1
      ? (order as 1 | -1)
      : (order === 'asc' ? 1 : -1);
  const sortObj: Record<string, 1 | -1> = { [field]: ord };
  return sortObj;
};

// Public - Get Contact Info
export const getContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const contact = await Contact.findOne({ isActive: true });

    if (!contact) {
      throw ApiError.notFound('Contact information not found');
    }

    res.status(200).json(ApiResponse.success('Contact info', contact));
  } catch (error) {
    next(error);
  }
};

// Public - Submit Contact Form
export const submitContactForm = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const submission = await ContactSubmission.create({
      ...req.body,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent'),
    });

    // Send confirmation email to user
    try {
      await sendContactConfirmation(req.body.email, req.body.name);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
    }

    // Notify admin
    try {
      if (config.admin.email) {
        await sendEmail({
          to: config.admin.email,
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
    } catch (emailError) {
      console.error('Failed to send admin notification:', emailError);
    }

    res.status(201).json(
      ApiResponse.success('Message sent successfully', {
        id: submission._id,
      })
    );
  } catch (error) {
    next(error);
  }
};

// Admin - Update Contact Info
export const updateContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    let contact = await Contact.findOne();

    if (!contact) {
      contact = new Contact(req.body);
    } else {
      Object.assign(contact, req.body);
    }

    await contact.save();

    res.status(200).json(ApiResponse.success('Contact info updated', contact));
  } catch (error) {
    next(error);
  }
};

// Admin - Get All Submissions
export const getAllSubmissions = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { page, limit, skip, sort, order } = parseQueryParams(req.query);

    const filter: any = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const sortObj = buildSortObj(sort, order);

    const [submissions, total] = await Promise.all([
      ContactSubmission.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      ContactSubmission.countDocuments(filter),
    ]);

    res.status(200).json(
      ApiResponse.success('Submissions', submissions, {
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

// Admin - Get Single Submission
export const getSubmissionById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const submission = await ContactSubmission.findById(req.params.id);

    if (!submission) {
      throw ApiError.notFound('Submission not found');
    }

    // Mark as read if new
    if (submission.status === 'new') {
      submission.status = 'read';
      await submission.save();
    }

    res.status(200).json(ApiResponse.success('Submission', submission));
  } catch (error) {
    next(error);
  }
};

// Admin - Update Submission Status
export const updateSubmissionStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { status } = req.body;

    const submission = await ContactSubmission.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!submission) {
      throw ApiError.notFound('Submission not found');
    }

    res.status(200).json(ApiResponse.success('Status updated', submission));
  } catch (error) {
    next(error);
  }
};

// Admin - Reply to Submission
export const replyToSubmission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { replyMessage } = req.body;

    const submission = await ContactSubmission.findById(req.params.id);

    if (!submission) {
      throw ApiError.notFound('Submission not found');
    }

    // Send reply email
    await sendEmail({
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

    res.status(200).json(ApiResponse.success('Reply sent', submission));
  } catch (error) {
    next(error);
  }
};

// Admin - Delete Submission
export const deleteSubmission = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const submission = await ContactSubmission.findByIdAndDelete(req.params.id);

    if (!submission) {
      throw ApiError.notFound('Submission not found');
    }

    res.status(200).json(ApiResponse.success('Submission deleted'));
  } catch (error) {
    next(error);
  }
};

// Admin - Get Submission Stats
export const getSubmissionStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const stats = await ContactSubmission.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await ContactSubmission.countDocuments();
    const today = await ContactSubmission.countDocuments({
      createdAt: {
        $gte: new Date(new Date().setHours(0, 0, 0, 0)),
      },
    });

    res.status(200).json(
      ApiResponse.success('Submission Stats', {
        byStatus: stats,
        total,
        today,
      })
    );
  } catch (error) {
    next(error);
  }
};
