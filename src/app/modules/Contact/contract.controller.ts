import { Request, Response } from 'express';
import { IContact } from './contact.interface';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { ContactService } from './controller.service';

// Create Contact
const createContact = catchAsync(async (req: Request, res: Response) => {
  const contactData: IContact = req.body;
  const result = await ContactService.createContact(contactData);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: 'Contact created successfully',
    data: result,
  });
});

// Get All Contacts
const getAllContacts = catchAsync(async (_req: Request, res: Response) => {
  const result = await ContactService.getAllContacts();

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'All contacts retrieved successfully',
    data: result,
  });
});

// Get Contact by ID
const getContactById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ContactService.getContactById(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Contact retrieved successfully',
    data: result,
  });
});

// Update Contact
const updateContact = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const updateData: Partial<IContact> = req.body;

  const result = await ContactService.updateContact(id, updateData);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: 'Contact updated successfully',
    data: result,
  });
});

export const ContactController = {
  createContact,
  getAllContacts,
  getContactById,
  updateContact,
};
