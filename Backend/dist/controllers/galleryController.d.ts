import { Request, Response, NextFunction } from 'express';
export declare const getAllGalleryItems: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getGalleryCategories: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getAllGalleryItemsAdmin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createGalleryItem: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateGalleryItem: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteGalleryItem: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const bulkUploadGallery: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const reorderGallery: (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=galleryController.d.ts.map