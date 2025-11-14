import { Router } from 'express';
import { createField, getFields, updateField, deleteField } from '../controllers/fieldController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/', createField);
router.get('/', getFields);
router.put('/:fieldId', updateField);
router.delete('/:fieldId', deleteField);

export default router;
