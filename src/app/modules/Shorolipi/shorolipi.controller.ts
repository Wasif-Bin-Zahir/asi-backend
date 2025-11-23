// src/app/modules/shorolipi/shorolipi.controller.ts
import { Request, Response } from 'express';
import { IShorolipi } from './shorolipi.interface';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { ShorolipiService } from './shorolipi.services';

// Create Shorolipi
const createShorolipi = catchAsync(async (req: Request, res: Response) => {
  const shorolipiData: IShorolipi = req.body;
  const result = await ShorolipiService.createShorolipi(shorolipiData);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Shorolipi created successfully',
    data: result,
  });
});

// Get All Shorolipi
const getAllShorolipi = catchAsync(async (_req: Request, res: Response) => {
  const result = await ShorolipiService.getAllShorolipi();

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'All Shorolipi entries retrieved successfully',
    data: result,
  });
});

// Get Shorolipi by ID
const getShorolipiById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ShorolipiService.getShorolipiById(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Shorolipi retrieved successfully',
    data: result,
  });
});

// Update Shorolipi
const updateShorolipi = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData: Partial<IShorolipi> = req.body;
  const result = await ShorolipiService.updateShorolipi(id, updateData);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Shorolipi updated successfully',
    data: result,
  });
});

// Delete Shorolipi
const deleteShorolipi = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ShorolipiService.deleteShorolipi(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Shorolipi deleted successfully',
    data: result,
  });
});

export const ShorolipiController = {
  createShorolipi,
  getAllShorolipi,
  getShorolipiById,
  updateShorolipi,
  deleteShorolipi,
};
