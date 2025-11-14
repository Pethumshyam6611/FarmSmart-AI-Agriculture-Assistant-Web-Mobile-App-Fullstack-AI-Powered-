import { Response } from 'express';
import { AuthRequest } from '../types';
import prisma from '../config/database';
import { AppError } from '../middleware/errorHandler';

export const createExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { category, description, amount, date, receiptUrl, notes } = req.body;

    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const expense = await prisma.expense.create({
      data: {
        farmerId: farmerProfile.id,
        category,
        description,
        amount: parseFloat(amount),
        date: new Date(date),
        receiptUrl,
        notes,
      },
    });

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: expense,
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
        message: 'Failed to create expense',
      });
    }
  }
};

export const getExpenses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { startDate, endDate, category } = req.query;

    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const where: any = {
      farmerId: farmerProfile.id,
    };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate as string);
      if (endDate) where.date.lte = new Date(endDate as string);
    }

    if (category) {
      where.category = category;
    }

    const expenses = await prisma.expense.findMany({
      where,
      orderBy: {
        date: 'desc',
      },
    });

    res.json({
      success: true,
      data: expenses,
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
        message: 'Failed to fetch expenses',
      });
    }
  }
};

export const getExpenseSummary = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const farmerProfile = await prisma.farmerProfile.findUnique({
      where: { userId: req.user?.userId },
    });

    if (!farmerProfile) {
      throw new AppError('Farmer profile not found', 404);
    }

    const currentMonth = new Date();
    currentMonth.setDate(1);
    currentMonth.setHours(0, 0, 0, 0);

    const expenses = await prisma.expense.findMany({
      where: {
        farmerId: farmerProfile.id,
        date: {
          gte: currentMonth,
        },
      },
    });

    const totalExpense = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const categoryBreakdown = expenses.reduce((acc: any, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        totalExpense,
        categoryBreakdown,
        expenseCount: expenses.length,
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
        message: 'Failed to fetch expense summary',
      });
    }
  }
};

export const updateExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { expenseId } = req.params;
    const updates = req.body;

    const expense = await prisma.expense.update({
      where: { id: expenseId },
      data: updates,
    });

    res.json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update expense',
    });
  }
};

export const deleteExpense = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { expenseId } = req.params;

    await prisma.expense.delete({
      where: { id: expenseId },
    });

    res.json({
      success: true,
      message: 'Expense deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete expense',
    });
  }
};
