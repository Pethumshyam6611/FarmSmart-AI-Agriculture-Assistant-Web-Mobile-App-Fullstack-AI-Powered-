import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import aiService from '../services/aiService';
import { AppError } from '../middleware/errorHandler';

export const getMarketPrices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropName, state, district } = req.query;

    const where: any = {};

    if (cropName) where.cropName = cropName;
    if (state) where.state = state;
    if (district) where.district = district;

    const prices = await prisma.marketPrice.findMany({
      where,
      orderBy: {
        priceDate: 'desc',
      },
      take: 50,
    });

    res.json({
      success: true,
      data: prices,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch market prices',
    });
  }
};

export const getPriceTrends = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropName, market } = req.query;

    if (!cropName || !market) {
      throw new AppError('Crop name and market are required', 400);
    }

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const prices = await prisma.marketPrice.findMany({
      where: {
        cropName: cropName as string,
        market: market as string,
        priceDate: {
          gte: thirtyDaysAgo,
        },
      },
      orderBy: {
        priceDate: 'asc',
      },
    });

    res.json({
      success: true,
      data: prices,
    });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to fetch price trends',
      });
    }
  }
};

export const predictPrice = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropName, market, state, district } = req.body;

    if (!cropName || !market) {
      throw new AppError('Crop name and market are required', 400);
    }

    // Get historical prices
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const historicalPrices = await prisma.marketPrice.findMany({
      where: {
        cropName,
        market,
        priceDate: {
          gte: thirtyDaysAgo,
        },
      },
      orderBy: {
        priceDate: 'desc',
      },
    });

    if (historicalPrices.length === 0) {
      throw new AppError('Insufficient historical data for prediction', 400);
    }

    const currentPrice = historicalPrices[0].pricePerQuintal;
    const prices = historicalPrices.map((p) => p.pricePerQuintal);

    // Get current season
    const month = new Date().getMonth();
    const season =
      month >= 2 && month <= 5
        ? 'Summer'
        : month >= 6 && month <= 9
        ? 'Monsoon'
        : 'Winter';

    // Get AI prediction
    const prediction = await aiService.predictMarketPrice(
      cropName,
      currentPrice,
      prices,
      season
    );

    // Save prediction
    const savedPrediction = await prisma.marketPrediction.create({
      data: {
        cropName,
        market,
        district: district || '',
        state: state || '',
        currentPrice,
        predictedPrice: prediction.predictedPrice,
        predictionDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 2 weeks from now
        trend: prediction.trend,
        confidence: prediction.confidence,
        riskScore: prediction.riskScore,
        recommendation: prediction.recommendation,
      },
    });

    res.json({
      success: true,
      data: savedPrediction,
    });
  } catch (error) {
    if (error instanceof AppError) {
      res.status(error.statusCode).json({
        success: false,
        message: error.message,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to predict price',
      });
    }
  }
};

export const getMarketPredictions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropName } = req.query;

    const where: any = {};
    if (cropName) where.cropName = cropName;

    const predictions = await prisma.marketPrediction.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
      take: 20,
    });

    res.json({
      success: true,
      data: predictions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch predictions',
    });
  }
};
