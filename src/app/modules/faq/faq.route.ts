import express from 'express';
import { FAQController } from './faq.controller';
import auth from '../../middlewares/auth';

const router = express.Router();

router.post('/',auth('admin'),FAQController.createFAQ);
router.get('/', FAQController.getAllFAQs);
router.delete('/:id',auth('admin'),FAQController.deleteFAQ);

export const FAQRoutes = router;
