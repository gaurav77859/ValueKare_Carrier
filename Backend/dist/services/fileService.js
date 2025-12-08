"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLocalFilePath = exports.uploadMultipleToCloudinary = exports.deleteFromCloudinary = exports.uploadToCloudinary = void 0;
// src/services/fileService.ts
const cloudinary_1 = __importDefault(require("../src/cloudinary"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const uploadToCloudinary = async (filePath, folder = 'company-portal') => {
    const result = await cloudinary_1.default.uploader.upload(filePath, {
        folder,
        resource_type: 'auto',
    });
    // Remove local file after upload
    fs_1.default.unlinkSync(filePath);
    return {
        url: result.secure_url,
        publicId: result.public_id,
    };
};
exports.uploadToCloudinary = uploadToCloudinary;
const deleteFromCloudinary = async (publicId) => {
    await cloudinary_1.default.uploader.destroy(publicId);
};
exports.deleteFromCloudinary = deleteFromCloudinary;
const uploadMultipleToCloudinary = async (filePaths, folder = 'company-portal') => {
    const results = await Promise.all(filePaths.map((filePath) => (0, exports.uploadToCloudinary)(filePath, folder)));
    return results;
};
exports.uploadMultipleToCloudinary = uploadMultipleToCloudinary;
const getLocalFilePath = (filename) => {
    return path_1.default.join(process.cwd(), 'uploads', filename);
};
exports.getLocalFilePath = getLocalFilePath;
//# sourceMappingURL=fileService.js.map