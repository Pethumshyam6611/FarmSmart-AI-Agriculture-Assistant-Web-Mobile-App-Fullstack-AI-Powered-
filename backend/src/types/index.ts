import { Request } from 'express';
import { UserRole } from '@prisma/client';

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

export interface AuthRequest extends Request {
  user?: JwtPayload;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  skip: number;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  description: string;
  forecast: Array<{
    date: string;
    temp: number;
    condition: string;
  }>;
}

export interface DiseaseDetectionResult {
  diseaseName: string;
  confidence: number;
  severity: string;
  description: string;
  symptoms: string[];
  treatment: {
    immediate: string[];
    preventive: string[];
  };
  fertilizers: Array<{
    name: string;
    dosage: string;
  }>;
  pesticides: Array<{
    name: string;
    dosage: string;
    applicationMethod: string;
  }>;
}

export interface IrrigationRecommendation {
  frequency: string;
  duration: string;
  method: string;
  waterRequirement: number;
  schedule: Array<{
    day: string;
    time: string;
  }>;
}

export interface FertilizerRecommendation {
  cropName: string;
  soilType: string;
  recommendations: Array<{
    nutrient: string;
    quantity: string;
    applicationTiming: string;
    method: string;
  }>;
  organicAlternatives: string[];
}

export interface MarketPrediction {
  currentPrice: number;
  predictedPrice: number;
  trend: 'RISING' | 'FALLING' | 'STABLE';
  confidence: number;
  riskScore: number;
  bestSellingPeriod: string;
  recommendation: string;
}
