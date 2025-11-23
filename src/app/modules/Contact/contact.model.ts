import { Schema, model } from 'mongoose';
import { IContact } from './contact.interface';

const contactSchema = new Schema<IContact>(
  {
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
    },
    facebook: {
      type: String,
      required: [true, 'Facebook URL is required'],
    },
    whatsapp: {
      type: String,
      required: [true, 'WhatsApp number is required'],
    },
    emergencyNumber: {
      type: String,
      required: [true, 'Emergency number is required'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Contact = model<IContact>('Contact', contactSchema);
