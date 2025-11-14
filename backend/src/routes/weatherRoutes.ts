import { Router } from 'express';
import { getWeather, getWeatherAlerts, checkSevereWeather } from '../controllers/weatherController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.use(authenticate);

router.get('/', getWeather);
router.get('/alerts', getWeatherAlerts);
router.get('/severe', checkSevereWeather);

export default router;
