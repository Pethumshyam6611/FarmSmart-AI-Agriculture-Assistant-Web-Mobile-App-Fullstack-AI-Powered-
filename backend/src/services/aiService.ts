import { geminiModel, geminiVisionModel } from '../config/gemini';
import { DiseaseDetectionResult, FertilizerRecommendation, IrrigationRecommendation, MarketPrediction } from '../types';
import logger from '../config/logger';

export class AIService {
  /**
   * Detect crop disease from image
   */
  async detectDisease(imageBase64: string, cropName?: string): Promise<DiseaseDetectionResult> {
    try {
      const prompt = `You are an expert agricultural pathologist. Analyze this crop image and provide detailed disease diagnosis.

${cropName ? `Crop Type: ${cropName}` : ''}

Provide a JSON response with the following structure:
{
  "diseaseName": "Name of the disease or 'Healthy' if no disease detected",
  "confidence": 0.0-1.0,
  "severity": "LOW | MEDIUM | HIGH | CRITICAL",
  "description": "Detailed description of the disease",
  "symptoms": ["symptom1", "symptom2", ...],
  "treatment": {
    "immediate": ["action1", "action2", ...],
    "preventive": ["prevention1", "prevention2", ...]
  },
  "fertilizers": [
    {"name": "fertilizer name", "dosage": "recommended dosage"}
  ],
  "pesticides": [
    {"name": "pesticide name", "dosage": "recommended dosage", "applicationMethod": "spray/drench/etc"}
  ]
}`;

      const result = await geminiVisionModel.generateContent([
        prompt,
        {
          inlineData: {
            data: imageBase64,
            mimeType: 'image/jpeg',
          },
        },
      ]);

      const response = await result.response;
      const text = response.text();

      // Parse JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Disease detection error:', error);
      throw new Error('Failed to detect disease');
    }
  }

  /**
   * Generate fertilizer recommendations
   */
  async getFertilizerRecommendation(
    cropName: string,
    soilType: string,
    fieldSize: number,
    currentStage: string
  ): Promise<FertilizerRecommendation> {
    try {
      const prompt = `You are an agricultural expert. Provide fertilizer recommendations for the following:

Crop: ${cropName}
Soil Type: ${soilType}
Field Size: ${fieldSize} acres
Current Growth Stage: ${currentStage}

Provide a JSON response with this structure:
{
  "cropName": "${cropName}",
  "soilType": "${soilType}",
  "recommendations": [
    {
      "nutrient": "N/P/K/etc",
      "quantity": "amount per acre",
      "applicationTiming": "when to apply",
      "method": "how to apply"
    }
  ],
  "organicAlternatives": ["alternative1", "alternative2"]
}`;

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Fertilizer recommendation error:', error);
      throw new Error('Failed to generate fertilizer recommendation');
    }
  }

  /**
   * Generate irrigation recommendations
   */
  async getIrrigationRecommendation(
    cropName: string,
    soilType: string,
    weatherCondition: string,
    fieldSize: number
  ): Promise<IrrigationRecommendation> {
    try {
      const prompt = `You are an irrigation expert. Provide irrigation recommendations for:

Crop: ${cropName}
Soil Type: ${soilType}
Current Weather: ${weatherCondition}
Field Size: ${fieldSize} acres

Provide a JSON response:
{
  "frequency": "how often to irrigate",
  "duration": "how long each session",
  "method": "drip/sprinkler/flood/etc",
  "waterRequirement": total liters needed,
  "schedule": [
    {"day": "Monday/Tuesday/etc", "time": "morning/evening"}
  ]
}`;

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Irrigation recommendation error:', error);
      throw new Error('Failed to generate irrigation recommendation');
    }
  }

  /**
   * Predict market prices and generate recommendations
   */
  async predictMarketPrice(
    cropName: string,
    currentPrice: number,
    historicalPrices: number[],
    season: string
  ): Promise<MarketPrediction> {
    try {
      const prompt = `You are a market analyst. Analyze and predict crop prices:

Crop: ${cropName}
Current Price: ₹${currentPrice}/quintal
Historical Prices (last 30 days): ${historicalPrices.join(', ')}
Season: ${season}

Provide a JSON response:
{
  "currentPrice": ${currentPrice},
  "predictedPrice": predicted price for next 2 weeks,
  "trend": "RISING | FALLING | STABLE",
  "confidence": 0.0-1.0,
  "riskScore": 0.0-1.0 (higher means riskier to hold),
  "bestSellingPeriod": "when to sell for best price",
  "recommendation": "detailed recommendation for the farmer"
}`;

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Market prediction error:', error);
      throw new Error('Failed to predict market prices');
    }
  }

  /**
   * Generate crop calendar
   */
  async generateCropCalendar(cropName: string, plantingDate: Date, fieldSize: number) {
    try {
      const prompt = `You are an agricultural expert. Generate a detailed crop calendar for:

Crop: ${cropName}
Planting Date: ${plantingDate.toISOString().split('T')[0]}
Field Size: ${fieldSize} acres

Provide a JSON array of activities:
[
  {
    "activityType": "PLANTING|FERTILIZING|IRRIGATION|PESTICIDE|WEEDING|HARVESTING",
    "activityName": "activity name",
    "description": "what to do",
    "daysAfterPlanting": number of days
  }
]

Include all activities from planting to harvesting.`;

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Crop calendar generation error:', error);
      throw new Error('Failed to generate crop calendar');
    }
  }

  /**
   * Analyze weather and provide farming advice
   */
  async analyzeWeatherForFarming(
    weatherData: any,
    cropName: string,
    currentStage: string
  ) {
    try {
      const prompt = `You are a weather analyst for agriculture. Analyze this weather data and provide farming advice:

Weather: ${JSON.stringify(weatherData)}
Crop: ${cropName}
Current Growth Stage: ${currentStage}

Provide a JSON response:
{
  "alerts": ["alert1", "alert2"],
  "recommendations": ["recommendation1", "recommendation2"],
  "risks": ["risk1", "risk2"],
  "actions": ["action1", "action2"]
}`;

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      throw new Error('Invalid AI response format');
    } catch (error) {
      logger.error('Weather analysis error:', error);
      throw new Error('Failed to analyze weather');
    }
  }
}

export default new AIService();
