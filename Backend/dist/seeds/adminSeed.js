"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// src/seeds/adminSeed.ts
const mongoose_1 = __importDefault(require("mongoose"));
const User_1 = require("../models/User");
const env_1 = require("../src/config/env");
const seedAdmin = async () => {
    try {
        await mongoose_1.default.connect(env_1.config.mongodb.uri);
        console.log('Connected to MongoDB');
        const existingAdmin = await User_1.User.findOne({ email: env_1.config.admin.email });
        if (existingAdmin) {
            console.log('Admin already exists');
        }
        else {
            await User_1.User.create({
                name: 'Super Admin',
                email: env_1.config.admin.email,
                password: env_1.config.admin.password,
                role: 'super_admin',
                isActive: true,
            });
            console.log('✅ Super Admin created successfully');
            console.log(`   Email: ${env_1.config.admin.email}`);
            console.log(`   Password: ${env_1.config.admin.password}`);
        }
        await mongoose_1.default.disconnect();
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};
seedAdmin();
//# sourceMappingURL=adminSeed.js.map