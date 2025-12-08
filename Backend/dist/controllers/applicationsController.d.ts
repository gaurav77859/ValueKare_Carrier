import { Request, Response, NextFunction } from 'express';
export declare const submitApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllApplications: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getApplicationById: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateApplicationStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteApplication: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getApplicationStats: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=applicationsController.d.ts.map