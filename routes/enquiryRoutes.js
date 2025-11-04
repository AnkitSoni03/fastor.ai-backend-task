import express from 'express';
import { submitEnquiry } from '../controllers/enquiryController.js';

const router = express.Router();

// Public route - no authentication required
router.post('/submit', submitEnquiry);

export default router;