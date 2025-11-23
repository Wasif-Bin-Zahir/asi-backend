import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { GalleryImageService } from './gallery.service';

const createGalleryImage = catchAsync(async (req: Request, res: Response) => {
  const result = await GalleryImageService.createGalleryImage(req.body);
  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Gallery image uploaded successfully',
    data: result,
  });
});

const getAllGalleryImages = catchAsync(async (_req: Request, res: Response) => {
  const result = await GalleryImageService.getAllGalleryImages();
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Gallery images retrieved successfully',
    data: result,
  });
});

const deleteGalleryImage = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await GalleryImageService.deleteGalleryImage(id);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Gallery image deleted successfully',
    data: result,
  });
});

export const GalleryImageController = {
  createGalleryImage,
  getAllGalleryImages,
  deleteGalleryImage,
};
