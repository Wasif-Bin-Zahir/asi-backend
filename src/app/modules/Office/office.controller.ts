import { Request, Response } from 'express';
import { IOffice } from './office.interface';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { OfficeService } from './office.services';

// Create Office
const createOffice = catchAsync(async (req: Request, res: Response) => {
  const officeData: IOffice = req.body;
  const result = await OfficeService.createOffice(officeData);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Office created successfully',
    data: result,
  });
});

// Get All Offices
const getAllOffices = catchAsync(async (_req: Request, res: Response) => {
  const result = await OfficeService.getAllOffices();
  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'All offices retrieved successfully',
    data: result,
  });
});

// Get Office by ID
const getOfficeById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await OfficeService.getOfficeById(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Office retrieved successfully',
    data: result,
  });
});

// Update Office
const updateOffice = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData: Partial<IOffice> = req.body;

  const result = await OfficeService.updateOffice(id, updateData);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Office updated successfully',
    data: result,
  });
});

// Delete Office
const deleteOffice = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await OfficeService.deleteOffice(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Office deleted successfully',
    data: result,
  });
});

export const OfficeController = {
  createOffice,
  getAllOffices,
  getOfficeById,
  updateOffice,
  deleteOffice,
};
