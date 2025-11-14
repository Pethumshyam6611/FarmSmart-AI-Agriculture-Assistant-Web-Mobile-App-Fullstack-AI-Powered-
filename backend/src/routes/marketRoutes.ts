import { Router } from 'express';
import {
  getMarketPrices,
  getPriceTrends,
  predictPrice,
  getMarketPredictions,
} from '../controllers/marketController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/prices', getMarketPrices);
router.get('/trends', getPriceTrends);
router.post('/predict', predictPrice);
router.get('/predictions', getMarketPredictions);

export default router;
