import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import weatherService from '../services/weatherService';
import { AppError } from '../middleware/errorHandler';

export const getWeather = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      throw new AppError('Latitude and longitude are required', 400);
    }

    const weather = await weatherService.getWeatherForecast(
      parseFloat(latitude as string),
      parseFloat(longitude as string)
    );

    res.json({
      success: true,
      data: weather,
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
        message: 'Failed to fetch weather data',
      });
    }
  }
};

export const getWeatherAlerts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const alerts = await prisma.weatherAlert.findMany({
      where: {
        isActive: true,
        state: farmerProfile.state,
        district: farmerProfile.district,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: alerts,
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
        message: 'Failed to fetch weather alerts',
      });
    }
  }
};

export const checkSevereWeather = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { latitude, longitude } = req.query;

    if (!latitude || !longitude) {
      throw new AppError('Latitude and longitude are required', 400);
    }

    const alerts = await weatherService.detectSevereWeather(
      parseFloat(latitude as string),
      parseFloat(longitude as string)
    );

    res.json({
      success: true,
      data: alerts,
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
        message: 'Failed to check severe weather',
      });
    }
  }
};
