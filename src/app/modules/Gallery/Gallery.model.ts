import { Schema, model } from 'mongoose';
import { IGalleryImage } from './Gallery.interface';

const galleryImageSchema = new Schema<IGalleryImage>(
  {
    url: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const GalleryImage = model<IGalleryImage>('GalleryImage', galleryImageSchema);
