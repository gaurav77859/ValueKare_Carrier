// src/routes/index.ts
import { Router } from 'express';
import { protect, authorize } from '../middleware/auth';
import { uploadSingle, uploadMultiple } from '../middleware/upload';

// Home Controllers
import {
  updateHomeContent,
  addStat,
  removeStat,
  addWhyChooseUs,
  removeWhyChooseUs,
} from '../controllers/homeController';

// Services Controllers
import {
  createService,
  updateService,
  deleteService,
  reorderServices,
} from '../controllers/servicesController';

// Careers Controllers
import {
  getAllCareersAdmin,
  createCareer,
  updateCareer,
  deleteCareer,
  toggleCareerStatus,
} from '../controllers/careersController';

// Blogs Controllers
import {
  getAllBlogsAdmin,
  createBlog,
  updateBlog,
  deleteBlog,
  togglePublishStatus,
} from '../controllers/blogsController';

// Applications Controllers
import {
  getAllApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
  getApplicationStats,
} from '../controllers/applicationsController';

const router = Router();

// Protect all admin routes
router.use(protect);

// Home Management
router.put('/home', uploadSingle('heroImage'), updateHomeContent);
router.post('/home/stats', addStat);
router.delete('/home/stats/:index', removeStat);
router.post('/home/why-choose-us', addWhyChooseUs);
router.delete('/home/why-choose-us/:index', removeWhyChooseUs);

// Services Management
router.post('/services', uploadSingle('image'), createService);
router.put('/services/:id', uploadSingle('image'), updateService);
router.delete(
  '/services/:id',
  authorize('super_admin', 'admin'),
  deleteService
);
router.patch('/services/reorder', reorderServices);

// Careers Management
router.get('/careers', getAllCareersAdmin);
router.post('/careers', createCareer);
router.put('/careers/:id', updateCareer);
router.delete(
  '/careers/:id',
  authorize('super_admin', 'admin'),
  deleteCareer
);
router.patch('/careers/:id/toggle-status', toggleCareerStatus);

// Blogs Management
router.get('/blogs', getAllBlogsAdmin);
router.post('/blogs', uploadSingle('featuredImage'), createBlog);
router.put('/blogs/:id', uploadSingle('featuredImage'), updateBlog);
router.delete('/blogs/:id', authorize('super_admin', 'admin'), deleteBlog);
router.patch('/blogs/:id/toggle-publish', togglePublishStatus);

// Applications Management
router.get('/applications', getAllApplications);
router.get('/applications/stats', getApplicationStats);
router.get('/applications/:id', getApplicationById);
router.patch('/applications/:id/status', updateApplicationStatus);
router.delete(
  '/applications/:id',
  authorize('super_admin', 'admin'),
  deleteApplication
);

// Add more admin routes for other sections...

export default router;
