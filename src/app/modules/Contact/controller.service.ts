import { Contact } from './contact.model';
import { IContact } from './contact.interface';

// Create Contact
const createContact = async (contactData: IContact) => {
  const contact = await Contact.create(contactData);
  return contact;
};

// Update Contact
const updateContact = async (id: string, payload: Partial<IContact>) => {
  const updatedContact = await Contact.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  return updatedContact;
};

// Get All Contacts
const getAllContacts = async () => {
  const contacts = await Contact.find();
  return contacts;
};

// Get Contact by ID
const getContactById = async (id: string) => {
  const contact = await Contact.findById(id);
  return contact;
};

export const ContactService = {
  createContact,
  updateContact,
  getAllContacts,
  getContactById,
};
