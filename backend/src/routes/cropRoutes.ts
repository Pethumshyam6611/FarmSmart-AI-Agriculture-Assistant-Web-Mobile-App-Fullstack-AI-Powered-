import { Router } from 'express';
import {
  createCrop,
  getCrops,
  updateCrop,
  deleteCrop,
  scanDiseaseFromImage,
} from '../controllers/cropController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', createCrop);
router.get('/', getCrops);
router.put('/:cropId', updateCrop);
router.delete('/:cropId', deleteCrop);
router.post('/:cropId/disease-scan', scanDiseaseFromImage);

export default router;
