import { GoogleGenerativeAI } from '@google/generative-ai';
import logger from './logger';

if (!process.env.GEMINI_API_KEY) {
  logger.warn('⚠️  GEMINI_API_KEY not found in environment variables');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-pro' });
export const geminiVisionModel = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

export default genAI;
