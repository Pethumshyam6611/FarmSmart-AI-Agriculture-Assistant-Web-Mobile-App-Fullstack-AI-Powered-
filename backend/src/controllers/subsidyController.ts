import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const getSubsidies = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const subsidies = await prisma.subsidy.findMany({
      where: {
        farmerId: farmerProfile.id,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: subsidies,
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
        message: 'Failed to fetch subsidies',
      });
    }
  }
};

export const applySubsidy = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { schemeName, schemeCode, description, appliedAmount } = req.body;

    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const subsidy = await prisma.subsidy.create({
      data: {
        farmerId: farmerProfile.id,
        schemeName,
        schemeCode,
        description,
        appliedAmount: parseFloat(appliedAmount),
        status: 'APPLIED',
        applicationDate: new Date(),
      },
    });

    res.status(201).json({
      success: true,
      message: 'Subsidy application submitted successfully',
      data: subsidy,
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
        message: 'Failed to apply for subsidy',
      });
    }
  }
};

export const updateSubsidyStatus = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { subsidyId } = req.params;
    const { status, approvedAmount, disbursedAmount, remarks } = req.body;

    const updates: any = { status };

    if (status === 'APPROVED') {
      updates.approvalDate = new Date();
      if (approvedAmount) updates.approvedAmount = parseFloat(approvedAmount);
    }

    if (status === 'DISBURSED') {
      updates.disbursementDate = new Date();
      if (disbursedAmount) updates.disbursedAmount = parseFloat(disbursedAmount);
    }

    if (remarks) updates.remarks = remarks;

    const subsidy = await prisma.subsidy.update({
      where: { id: subsidyId },
      data: updates,
    });

    res.json({
      success: true,
      message: 'Subsidy status updated successfully',
      data: subsidy,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update subsidy status',
    });
  }
};
