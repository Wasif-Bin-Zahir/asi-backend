import express from 'express';
import { ContactController } from './contract.controller';
import auth from '../../middlewares/auth';


const router = express.Router();

router.post('/',auth('admin'),ContactController.createContact);
router.patch('/:id',auth('admin'),ContactController.updateContact);
router.get('/',ContactController.getAllContacts);
router.get('/:id',ContactController.getContactById);

export const ContactRoutes = router;
