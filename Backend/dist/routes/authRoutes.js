"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// src/routes/authRoutes.ts
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Public routes
router.post('/login', authController_1.login);
// Protected routes (require login)
router.use(auth_1.protect);
router.get('/me', authController_1.getMe);
router.patch('/profile', authController_1.updateProfile);
router.patch('/change-password', authController_1.changePassword);
// Super admin only routes
router.post('/admins', (0, auth_1.authorize)('super_admin'), authController_1.createAdmin);
router.get('/admins', (0, auth_1.authorize)('super_admin'), authController_1.getAllAdmins);
router.delete('/admins/:id', (0, auth_1.authorize)('super_admin'), authController_1.deleteAdmin);
exports.default = router;
//# sourceMappingURL=authRoutes.js.map