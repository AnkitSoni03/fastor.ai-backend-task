import express from 'express';
import {
  getUnclaimedLeads,
  getMyLeads,
  claimLead,
  getAllLeads
} from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/unclaimed', protect, getUnclaimedLeads);
router.get('/my-leads', protect, getMyLeads);
router.post('/claim/:id', protect, claimLead);
router.get('/all', protect, getAllLeads);

export default router;
