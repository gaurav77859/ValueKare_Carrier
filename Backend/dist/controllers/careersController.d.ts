import { Request, Response, NextFunction } from 'express';
export declare const getAllCareers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getCareerBySlug: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getDepartments: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllCareersAdmin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createCareer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateCareer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteCareer: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const toggleCareerStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=careersController.d.ts.map