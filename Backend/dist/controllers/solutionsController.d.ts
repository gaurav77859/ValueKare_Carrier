import { Request, Response, NextFunction } from 'express';
export declare const getAllSolutions: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getSolutionBySlug: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getIndustries: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllSolutionsAdmin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createSolution: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateSolution: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteSolution: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const reorderSolutions: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=solutionsController.d.ts.map