import { Request, Response, NextFunction } from 'express';
export declare const getAllServices: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getServiceBySlug: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createService: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateService: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteService: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const reorderServices: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=servicesController.d.ts.map