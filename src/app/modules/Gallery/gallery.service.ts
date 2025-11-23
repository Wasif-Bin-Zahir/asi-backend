
import { GalleryImage } from './Gallery.model';
import { IGalleryImage } from './Gallery.interface';


const createGalleryImage = async (data: IGalleryImage) => {
  return await GalleryImage.create(data);
};

const getAllGalleryImages = async () => {
  return await GalleryImage.find();
};

const deleteGalleryImage = async (id: string) => {
  const image = await GalleryImage.findByIdAndDelete(id);
  return image;
};

export const GalleryImageService = {
  createGalleryImage,
  getAllGalleryImages,
  deleteGalleryImage,
};
