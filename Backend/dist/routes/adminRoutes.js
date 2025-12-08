"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/index.ts
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const upload_1 = require("../middleware/upload");
// Home Controllers
const homeController_1 = require("../controllers/homeController");
// Services Controllers
const servicesController_1 = require("../controllers/servicesController");
// Careers Controllers
const careersController_1 = require("../controllers/careersController");
// Blogs Controllers
const blogsController_1 = require("../controllers/blogsController");
// Applications Controllers
const applicationsController_1 = require("../controllers/applicationsController");
const router = (0, express_1.Router)();
// Protect all admin routes
router.use(auth_1.protect);
// Home Management
router.put('/home', (0, upload_1.uploadSingle)('heroImage'), homeController_1.updateHomeContent);
router.post('/home/stats', homeController_1.addStat);
router.delete('/home/stats/:index', homeController_1.removeStat);
router.post('/home/why-choose-us', homeController_1.addWhyChooseUs);
router.delete('/home/why-choose-us/:index', homeController_1.removeWhyChooseUs);
// Services Management
router.post('/services', (0, upload_1.uploadSingle)('image'), servicesController_1.createService);
router.put('/services/:id', (0, upload_1.uploadSingle)('image'), servicesController_1.updateService);
router.delete('/services/:id', (0, auth_1.authorize)('super_admin', 'admin'), servicesController_1.deleteService);
router.patch('/services/reorder', servicesController_1.reorderServices);
// Careers Management
router.get('/careers', careersController_1.getAllCareersAdmin);
router.post('/careers', careersController_1.createCareer);
router.put('/careers/:id', careersController_1.updateCareer);
router.delete('/careers/:id', (0, auth_1.authorize)('super_admin', 'admin'), careersController_1.deleteCareer);
router.patch('/careers/:id/toggle-status', careersController_1.toggleCareerStatus);
// Blogs Management
router.get('/blogs', blogsController_1.getAllBlogsAdmin);
router.post('/blogs', (0, upload_1.uploadSingle)('featuredImage'), blogsController_1.createBlog);
router.put('/blogs/:id', (0, upload_1.uploadSingle)('featuredImage'), blogsController_1.updateBlog);
router.delete('/blogs/:id', (0, auth_1.authorize)('super_admin', 'admin'), blogsController_1.deleteBlog);
router.patch('/blogs/:id/toggle-publish', blogsController_1.togglePublishStatus);
// Applications Management
router.get('/applications', applicationsController_1.getAllApplications);
router.get('/applications/stats', applicationsController_1.getApplicationStats);
router.get('/applications/:id', applicationsController_1.getApplicationById);
router.patch('/applications/:id/status', applicationsController_1.updateApplicationStatus);
router.delete('/applications/:id', (0, auth_1.authorize)('super_admin', 'admin'), applicationsController_1.deleteApplication);
// Add more admin routes for other sections...
exports.default = router;
//# sourceMappingURL=adminRoutes.js.map