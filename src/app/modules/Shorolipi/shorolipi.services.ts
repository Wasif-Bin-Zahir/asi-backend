// src/app/modules/shorolipi/shorolipi.service.ts
import { StatusCodes } from 'http-status-codes';
import AppError from '../../errors/AppError';
import { Shorolipi } from './shorolipi.model';
import { IShorolipi } from './shorolipi.interface';

// Create Shorolipi
const createShorolipi = async (data: IShorolipi) => {
  const shorolipi = await Shorolipi.create(data);
  return shorolipi;
};

// Get All Shorolipi
const getAllShorolipi = async () => {
  const shorolipis = await Shorolipi.find().sort({ createdAt: -1 });
  return shorolipis;
};

// Get Shorolipi by ID
const getShorolipiById = async (id: string) => {
  const shorolipi = await Shorolipi.findById(id);

  if (!shorolipi) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Shorolipi not found');
  }

  return shorolipi;
};

// Update Shorolipi
const updateShorolipi = async (id: string, updateData: Partial<IShorolipi>) => {
  const shorolipi = await Shorolipi.findById(id);

  if (!shorolipi) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Shorolipi not found');
  }

  const updatedShorolipi = await Shorolipi.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  return updatedShorolipi;
};

// Delete Shorolipi
const deleteShorolipi = async (id: string) => {
  const shorolipi = await Shorolipi.findByIdAndDelete(id);

  if (!shorolipi) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Shorolipi not found');
  }

  return shorolipi;
};

export const ShorolipiService = {
  createShorolipi,
  getAllShorolipi,
  getShorolipiById,
  updateShorolipi,
  deleteShorolipi,
};
