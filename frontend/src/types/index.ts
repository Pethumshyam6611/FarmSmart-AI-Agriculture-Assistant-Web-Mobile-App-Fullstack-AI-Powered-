export interface User {
  id: string;
  email: string;
  role: 'FARMER' | 'AGRONOMIST' | 'MARKET_OFFICER' | 'ADMIN';
  profile: FarmerProfile | null;
}

export interface FarmerProfile {
  id: string;
  fullName: string;
  phoneNumber: string;
  address: string;
  village?: string;
  district: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  bankAccountNumber?: string;
  bankIFSC?: string;
  bankName?: string;
}

export interface Field {
  id: string;
  name: string;
  sizeInAcres: number;
  location: string;
  latitude?: number;
  longitude?: number;
  soilType?: string;
  irrigationType?: string;
  crops?: Crop[];
}

export interface Crop {
  id: string;
  fieldId: string;
  cropName: string;
  variety?: string;
  plantingDate: string;
  expectedHarvestDate?: string;
  status: 'PLANNING' | 'PLANTED' | 'GROWING' | 'HARVESTING' | 'HARVESTED' | 'FAILED';
  estimatedYield?: number;
  diseaseScans?: DiseaseScan[];
  cropCalendars?: CropCalendar[];
}

export interface DiseaseScan {
  id: string;
  cropId: string;
  imageUrl: string;
  diseaseName?: string;
  diseaseDescription?: string;
  confidence?: number;
  severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: 'DETECTED' | 'TREATING' | 'RESOLVED';
  symptoms?: any;
  treatment?: any;
  fertilizers?: any;
  pesticides?: any;
  scanDate: string;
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

export interface WeatherAlert {
  id: string;
  alertType: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title: string;
  description: string;
  startTime: string;
  endTime?: string;
  isActive: boolean;
}

export interface MarketPrice {
  id: string;
  cropName: string;
  variety?: string;
  market: string;
  district: string;
  state: string;
  pricePerQuintal: number;
  priceDate: string;
}

export interface MarketPrediction {
  id: string;
  cropName: string;
  market: string;
  currentPrice: number;
  predictedPrice: number;
  predictionDate: string;
  trend: 'RISING' | 'FALLING' | 'STABLE';
  confidence: number;
  riskScore: number;
  recommendation: string;
}

export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  receiptUrl?: string;
  notes?: string;
}

export interface ExpenseSummary {
  totalExpense: number;
  categoryBreakdown: Record<string, number>;
  expenseCount: number;
}

export interface Subsidy {
  id: string;
  schemeName: string;
  schemeCode?: string;
  description: string;
  eligibleAmount?: number;
  appliedAmount?: number;
  status: 'ELIGIBLE' | 'APPLIED' | 'APPROVED' | 'REJECTED' | 'DISBURSED';
  applicationDate?: string;
}

export interface CropCalendar {
  id: string;
  cropId: string;
  activityType: string;
  activityName: string;
  description?: string;
  scheduledDate: string;
  completedDate?: string;
  isCompleted: boolean;
}

export interface Notification {
  id: string;
  type: 'WEATHER' | 'DISEASE' | 'MARKET' | 'SCHEME' | 'CALENDAR' | 'SYSTEM';
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  createdAt: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData extends LoginCredentials {
  fullName: string;
  phoneNumber: string;
  address: string;
  district: string;
  state: string;
  pincode: string;
  role?: string;
}
