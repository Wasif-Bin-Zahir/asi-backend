import express from 'express';
import { OfficeController } from './office.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

// Only admin can manage offices
router.post('/', auth('admin'), OfficeController.createOffice);
router.get('/', OfficeController.getAllOffices);
router.get('/:id',OfficeController.getOfficeById);
router.patch('/:id', auth('admin'), OfficeController.updateOffice);
router.delete('/:id', auth('admin'), OfficeController.deleteOffice);

export const OfficeRoutes = router;
