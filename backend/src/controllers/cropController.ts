import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import aiService from '../services/aiService';
import { AppError } from '../middleware/errorHandler';

export const createCrop = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { fieldId, cropName, variety, plantingDate, estimatedYield } = req.body;

    // Verify field belongs to user
    const field = await prisma.field.findFirst({
      where: {
        id: fieldId,
        farmer: {
          userId: req.user?.userId,
        },
      },
    });

    if (!field) {
      throw new AppError('Field not found', 404);
    }

    const crop = await prisma.crop.create({
      data: {
        fieldId,
        cropName,
        variety,
        plantingDate: new Date(plantingDate),
        estimatedYield,
        status: 'PLANTED',
      },
    });

    // Generate crop calendar using AI
    const calendarActivities = await aiService.generateCropCalendar(
      cropName,
      new Date(plantingDate),
      field.sizeInAcres
    );

    // Create calendar entries
    const calendars = await Promise.all(
      calendarActivities.map((activity: any) =>
        prisma.cropCalendar.create({
          data: {
            cropId: crop.id,
            activityType: activity.activityType,
            activityName: activity.activityName,
            description: activity.description,
            scheduledDate: new Date(
              new Date(plantingDate).getTime() + activity.daysAfterPlanting * 24 * 60 * 60 * 1000
            ),
          },
        })
      )
    );

    res.status(201).json({
      success: true,
      message: 'Crop created successfully',
      data: {
        crop,
        calendar: calendars,
      },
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
        message: 'Failed to create crop',
      });
    }
  }
};

export const getCrops = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const crops = await prisma.crop.findMany({
      where: {
        field: {
          farmerId: farmerProfile.id,
        },
      },
      include: {
        field: true,
        diseaseScans: {
          orderBy: { scanDate: 'desc' },
          take: 3,
        },
        cropCalendars: {
          where: {
            isCompleted: false,
          },
          orderBy: { scheduledDate: 'asc' },
          take: 5,
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: crops,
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
        message: 'Failed to fetch crops',
      });
    }
  }
};

export const updateCrop = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropId } = req.params;
    const updates = req.body;

    const crop = await prisma.crop.update({
      where: { id: cropId },
      data: updates,
    });

    res.json({
      success: true,
      message: 'Crop updated successfully',
      data: crop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update crop',
    });
  }
};

export const deleteCrop = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropId } = req.params;

    await prisma.crop.delete({
      where: { id: cropId },
    });

    res.json({
      success: true,
      message: 'Crop deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete crop',
    });
  }
};

export const scanDiseaseFromImage = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { cropId } = req.params;
    const { imageBase64 } = req.body;

    if (!imageBase64) {
      throw new AppError('Image data is required', 400);
    }

    const crop = await prisma.crop.findUnique({
      where: { id: cropId },
    });

    if (!crop) {
      throw new AppError('Crop not found', 404);
    }

    // Detect disease using AI
    const diseaseResult = await aiService.detectDisease(imageBase64, crop.cropName);

    // Save scan result
    const diseaseScan = await prisma.diseaseScan.create({
      data: {
        cropId,
        imageUrl: 'base64_stored', // In production, upload to cloud storage
        diseaseName: diseaseResult.diseaseName,
        diseaseDescription: diseaseResult.description,
        confidence: diseaseResult.confidence,
        severity: diseaseResult.severity as any,
        symptoms: diseaseResult.symptoms,
        treatment: diseaseResult.treatment,
        fertilizers: diseaseResult.fertilizers,
        pesticides: diseaseResult.pesticides,
      },
    });

    // Create notification if disease detected
    if (diseaseResult.diseaseName !== 'Healthy') {
      await prisma.notification.create({
        data: {
          userId: req.user!.userId,
          type: 'DISEASE',
          title: `Disease Detected: ${diseaseResult.diseaseName}`,
          message: `${diseaseResult.diseaseName} detected in your ${crop.cropName}. Severity: ${diseaseResult.severity}`,
          data: { cropId, diseaseScanId: diseaseScan.id },
        },
      });
    }

    res.json({
      success: true,
      message: 'Disease scan completed',
      data: diseaseScan,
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
        message: 'Failed to scan disease',
      });
    }
  }
};
