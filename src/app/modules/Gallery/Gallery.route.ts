import express from 'express';
import { GalleryImageController } from './gallery.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/',auth('admin'),GalleryImageController.createGalleryImage);
router.get('/',GalleryImageController.getAllGalleryImages);
router.delete('/:id',auth('admin'),GalleryImageController.deleteGalleryImage);

export const GalleryImageRoutes = router;
