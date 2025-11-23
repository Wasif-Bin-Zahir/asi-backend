import { Schema, model } from 'mongoose';
import { IOffice } from './office.interface';

const officeSchema = new Schema<IOffice>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Office = model<IOffice>('Office', officeSchema);
