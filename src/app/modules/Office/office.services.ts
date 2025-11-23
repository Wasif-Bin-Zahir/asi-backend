import { StatusCodes } from 'http-status-codes';
import AppError from '../../errors/AppError';
import { Office } from './office.model';
import { IOffice } from './office.interface';

// Create Office
const createOffice = async (officeData: IOffice) => {
  const office = await Office.create(officeData);
  return office;
};

// Get All Offices
const getAllOffices = async () => {
  const offices = await Office.find();
  return offices;
};

// Get Office by ID
const getOfficeById = async (id: string) => {
  const office = await Office.findById(id);

  if (!office) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Office not found');
  }

  return office;
};

// Update Office
const updateOffice = async (id: string, updateData: Partial<IOffice>) => {
  const office = await Office.findById(id);

  if (!office) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Office not found');
  }

  const updatedOffice = await Office.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  return updatedOffice;
};

// Delete Office
const deleteOffice = async (id: string) => {
  const office = await Office.findByIdAndDelete(id);
  return office;
};

export const OfficeService = {
  createOffice,
  getAllOffices,
  getOfficeById,
  updateOffice,
  deleteOffice,
};
