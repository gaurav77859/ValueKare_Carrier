// src/services/fileService.ts
import cloudinary from '../src/cloudinary';
import fs from 'fs';
import path from 'path';

interface UploadResult {
  url: string;
  publicId: string;
}

export const uploadToCloudinary = async (
  filePath: string,
  folder: string = 'company-portal'
): Promise<UploadResult> => {
  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    resource_type: 'auto',
  });

  // Remove local file after upload
  fs.unlinkSync(filePath);

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
};

export const deleteFromCloudinary = async (publicId: string): Promise<void> => {
  await cloudinary.uploader.destroy(publicId);
};

export const uploadMultipleToCloudinary = async (
  filePaths: string[],
  folder: string = 'company-portal'
): Promise<UploadResult[]> => {
  const results = await Promise.all(
    filePaths.map((filePath) => uploadToCloudinary(filePath, folder))
  );
  return results;
};

export const getLocalFilePath = (filename: string): string => {
  return path.join(process.cwd(), 'uploads', filename);
};