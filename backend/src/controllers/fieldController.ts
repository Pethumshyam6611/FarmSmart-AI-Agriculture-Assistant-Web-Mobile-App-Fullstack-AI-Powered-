import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const createField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, sizeInAcres, location, latitude, longitude, soilType, irrigationType } = req.body;

    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const field = await prisma.field.create({
      data: {
        farmerId: farmerProfile.id,
        name,
        sizeInAcres,
        location,
        latitude,
        longitude,
        soilType,
        irrigationType,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Field created successfully',
      data: field,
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
        message: 'Failed to create field',
      });
    }
  }
};

export const getFields = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const fields = await prisma.field.findMany({
      where: {
        farmerId: farmerProfile.id,
      },
      include: {
        crops: {
          where: {
            status: {
              in: ['PLANTED', 'GROWING'],
            },
          },
        },
      },
    });

    res.json({
      success: true,
      data: fields,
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
        message: 'Failed to fetch fields',
      });
    }
  }
};

export const updateField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { fieldId } = req.params;
    const updates = req.body;

    const field = await prisma.field.update({
      where: { id: fieldId },
      data: updates,
    });

    res.json({
      success: true,
      message: 'Field updated successfully',
      data: field,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update field',
    });
  }
};

export const deleteField = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { fieldId } = req.params;

    await prisma.field.delete({
      where: { id: fieldId },
    });

    res.json({
      success: true,
      message: 'Field deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete field',
    });
  }
};
