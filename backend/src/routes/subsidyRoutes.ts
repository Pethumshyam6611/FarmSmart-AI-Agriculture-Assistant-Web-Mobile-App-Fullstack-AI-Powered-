import { Router } from 'express';
import {
  getSubsidies,
  applySubsidy,
  updateSubsidyStatus,
} from '../controllers/subsidyController';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getSubsidies);
router.post('/apply', applySubsidy);
router.put('/:subsidyId', authorize('MARKET_OFFICER', 'ADMIN'), updateSubsidyStatus);

export default router;
