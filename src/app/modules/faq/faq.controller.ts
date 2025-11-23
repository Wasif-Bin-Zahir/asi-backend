import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { FAQService } from './faq.service';

const createFAQ = catchAsync(async (req: Request, res: Response) => {
  const result = await FAQService.createFAQ(req.body);
  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'FAQ created successfully',
    data: result,
  });
});

const getAllFAQs = catchAsync(async (_req: Request, res: Response) => {
  const result = await FAQService.getAllFAQs();
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'FAQs retrieved successfully',
    data: result,
  });
});

const deleteFAQ = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await FAQService.deleteFAQ(id);
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'FAQ deleted successfully',
    data: result,
  });
});

export const FAQController = {
  createFAQ,
  getAllFAQs,
  deleteFAQ,
};
