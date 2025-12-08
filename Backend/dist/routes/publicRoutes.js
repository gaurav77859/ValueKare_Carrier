"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/publicRoutes.ts
const express_1 = require("express");
const homeController_1 = require("../controllers/homeController");
const aboutController_1 = require("../controllers/aboutController");
const servicesController_1 = require("../controllers/servicesController");
const solutionsController_1 = require("../controllers/solutionsController");
const careersController_1 = require("../controllers/careersController");
const blogsController_1 = require("../controllers/blogsController");
const galleryController_1 = require("../controllers/galleryController");
const clientsController_1 = require("../controllers/clientsController");
const contactController_1 = require("../controllers/contactController");
const applicationsController_1 = require("../controllers/applicationsController");
const upload_1 = require("../middleware/upload");
const validation_1 = require("../middleware/validation");
const schemas_1 = require("../validators/schemas");
const router = (0, express_1.Router)();
// Home
router.get('/home', homeController_1.getHomeContent);
// About
router.get('/about', aboutController_1.getAboutContent);
// Services
router.get('/services', servicesController_1.getAllServices);
router.get('/services/:slug', servicesController_1.getServiceBySlug);
// Solutions
router.get('/solutions', solutionsController_1.getAllSolutions);
router.get('/solutions/industries', solutionsController_1.getIndustries);
router.get('/solutions/:slug', solutionsController_1.getSolutionBySlug);
// Careers
router.get('/careers', careersController_1.getAllCareers);
router.get('/careers/departments', careersController_1.getDepartments);
router.get('/careers/:slug', careersController_1.getCareerBySlug);
// Applications
router.post('/applications', (0, upload_1.uploadSingle)('resume'), (0, validation_1.validate)(schemas_1.jobApplicationSchema), applicationsController_1.submitApplication);
// Blogs
router.get('/blogs', blogsController_1.getAllBlogs);
router.get('/blogs/categories', blogsController_1.getCategories);
router.get('/blogs/tags', blogsController_1.getTags);
router.get('/blogs/:slug', blogsController_1.getBlogBySlug);
// Gallery
router.get('/gallery', galleryController_1.getAllGalleryItems);
router.get('/gallery/categories', galleryController_1.getGalleryCategories);
// Clients
router.get('/clients', clientsController_1.getAllClients);
router.get('/clients/testimonials', clientsController_1.getClientTestimonials);
// Contact
router.get('/contact', contactController_1.getContactInfo);
router.post('/contact', (0, validation_1.validate)(schemas_1.contactSubmissionSchema), contactController_1.submitContactForm);
exports.default = router;
//# sourceMappingURL=publicRoutes.js.map