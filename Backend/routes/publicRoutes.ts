// src/routes/publicRoutes.ts
import { Router } from 'express';
import { getHomeContent } from '../controllers/homeController';
import { getAboutContent } from '../controllers/aboutController';
import { getAllServices, getServiceBySlug } from '../controllers/servicesController';
import { getAllSolutions, getSolutionBySlug, getIndustries } from '../controllers/solutionsController';
import { getAllCareers, getCareerBySlug, getDepartments } from '../controllers/careersController';
import { getAllBlogs, getBlogBySlug, getCategories, getTags } from '../controllers/blogsController';
import { getAllGalleryItems, getGalleryCategories } from '../controllers/galleryController';
import { getAllClients, getClientTestimonials } from '../controllers/clientsController';
import { getContactInfo, submitContactForm } from '../controllers/contactController';
import { submitApplication } from '../controllers/applicationsController';
import { uploadSingle } from '../middleware/upload';
import { validate } from '../middleware/validation';
import { jobApplicationSchema, contactSubmissionSchema } from '../validators/schemas';

const router = Router();

// Home
router.get('/home', getHomeContent);

// About
router.get('/about', getAboutContent);

// Services
router.get('/services', getAllServices);
router.get('/services/:slug', getServiceBySlug);

// Solutions
router.get('/solutions', getAllSolutions);
router.get('/solutions/industries', getIndustries);
router.get('/solutions/:slug', getSolutionBySlug);

// Careers
router.get('/careers', getAllCareers);
router.get('/careers/departments', getDepartments);
router.get('/careers/:slug', getCareerBySlug);

// Applications
router.post(
  '/applications',
  uploadSingle('resume'),
  validate(jobApplicationSchema),
  submitApplication
);

// Blogs
router.get('/blogs', getAllBlogs);
router.get('/blogs/categories', getCategories);
router.get('/blogs/tags', getTags);
router.get('/blogs/:slug', getBlogBySlug);

// Gallery
router.get('/gallery', getAllGalleryItems);
router.get('/gallery/categories', getGalleryCategories);

// Clients
router.get('/clients', getAllClients);
router.get('/clients/testimonials', getClientTestimonials);

// Contact
router.get('/contact', getContactInfo);
router.post('/contact', validate(contactSubmissionSchema), submitContactForm);

export default router;