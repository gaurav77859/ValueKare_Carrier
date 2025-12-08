import { Request, Response, NextFunction } from 'express';
export declare const getAllBlogs: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getBlogBySlug: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getCategories: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getTags: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllBlogsAdmin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createBlog: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateBlog: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteBlog: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const togglePublishStatus: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=blogsController.d.ts.map