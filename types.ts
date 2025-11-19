export interface SalesHistory {
  week: string;
  sales: number;
}

export interface DemandForecast {
  week: string;
  predictedSales: number;
  range: [number, number];
}

export interface Product {
  id: string;
  name: string;
  category: string;
  location: string;
  supplier: string;
  stockLevel: number;
  lastRestockDate: string;
  salesLast30Days: number; // This will now represent the most recent 30 days for context
  costPerUnit: number;
  leadTimeDays: number;
  salesHistory: SalesHistory[];
  demandForecast: DemandForecast[];
}

export interface ReorderRecommendation {
  productId: string;
  productName: string;
  currentStock: number;
  predictedSales: number;
  reorderQuantity: number;
  reason: string;
}

export interface ProcessedReorderRecommendation extends ReorderRecommendation {
  safetyStock: number;
  leadTimeDays: number;
  supplier: string;
}

export interface Alert {
  productId: string;
  productName: string;
  metric: string;
  value: string;
  type: 'FAST_MOVING' | 'STAGNANT';
}

export interface AiResponse {
  reorderRecommendations: ReorderRecommendation[];
  fastMovingItems: { productId: string; productName: string; metric: string; value: string; }[];
  stagnantItems: { productId: string; productName: string; metric: string; value: string; }[];
  strategicInsights: string[];
}

export type HealthStatus = 'Reorder Soon' | 'Overstock' | 'Healthy' | 'Critical Risk';

export interface ProcessedProduct extends Product {
  daysOfSupply: number;
  optimalStock: number;
  healthStatus: HealthStatus;
  salesInPeriod: number;
}

export interface CategoryValueData {
  category: string;
  value: number;
}

export interface TurnoverHistoryData {
  month: string;
  turnoverRate: number;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
}

export interface SupplierPerformanceData {
  supplierName: string;
  averageLeadTime: number;
  onTimeDeliveryRate: number; // Mocked for demonstration
  qualityScore: number; // Mocked for demonstration
  skuCount: number;
}