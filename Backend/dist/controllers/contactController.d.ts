import { Request, Response, NextFunction } from 'express';
export declare const getContactInfo: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const submitContactForm: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateContactInfo: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllSubmissions: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getSubmissionById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateSubmissionStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const replyToSubmission: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteSubmission: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getSubmissionStats: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=contactController.d.ts.map