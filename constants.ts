import { Product, TurnoverHistoryData } from './types';

export const MOCK_INVENTORY_DATA: Product[] = [
  {
    id: 'SKU-001',
    name: 'Organic Coffee Beans',
    category: 'Groceries',
    location: 'Warehouse A',
    supplier: 'Global Coffee Inc.',
    stockLevel: 15,
    lastRestockDate: '2023-10-15',
    salesLast30Days: 135, // Updated to reflect last 4 weeks
    costPerUnit: 12.50,
    leadTimeDays: 7,
    salesHistory: [
      { week: 'W34', sales: 25 }, { week: 'W35', sales: 28 }, { week: 'W36', sales: 26 }, { week: 'W37', sales: 30 },
      { week: 'W38', sales: 32 }, { week: 'W39', sales: 29 }, { week: 'W40', sales: 31 }, { week: 'W41', sales: 33 },
      { week: 'W42', sales: 34 }, { week: 'W43', sales: 30 }, { week: 'W44', sales: 28 }, { week: 'W45', sales: 32 },
      { week: 'W46', sales: 35 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 38, range: [34, 42] }, { week: 'W48', predictedSales: 40, range: [35, 45] }, { week: 'W49', predictedSales: 42, range: [36, 48] }, { week: 'W50', predictedSales: 45, range: [38, 52] },
    ],
  },
  {
    id: 'SKU-002',
    name: 'Wireless Mouse',
    category: 'Electronics',
    location: 'Warehouse B',
    supplier: 'Tech Supplies Ltd.',
    stockLevel: 45,
    lastRestockDate: '2023-10-01',
    salesLast30Days: 85, // Updated to reflect last 4 weeks
    costPerUnit: 25.00,
    leadTimeDays: 14,
     salesHistory: [
      { week: 'W34', sales: 18 }, { week: 'W35', sales: 20 }, { week: 'W36', sales: 19 }, { week: 'W37', sales: 21 },
      { week: 'W38', sales: 23 }, { week: 'W39', sales: 20 }, { week: 'W40', sales: 22 }, { week: 'W41', sales: 24 },
      { week: 'W42', sales: 21 }, { week: 'W43', sales: 20 }, { week: 'W44', sales: 22 }, { week: 'W45', sales: 18 },
      { week: 'W46', sales: 25 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 24, range: [20, 28] }, { week: 'W48', predictedSales: 26, range: [22, 30] }, { week: 'W49', predictedSales: 25, range: [21, 29] }, { week: 'W50', predictedSales: 28, range: [23, 33] },
    ],
  },
  {
    id: 'SKU-003',
    name: 'Yoga Mat',
    category: 'Fitness',
    location: 'Warehouse A',
    supplier: 'FitLife Goods',
    stockLevel: 80,
    lastRestockDate: '2023-09-20',
    salesLast30Days: 51, // Updated to reflect last 4 weeks
    costPerUnit: 15.75,
    leadTimeDays: 10,
    salesHistory: [
      { week: 'W34', sales: 10 }, { week: 'W35', sales: 12 }, { week: 'W36', sales: 11 }, { week: 'W37', sales: 13 },
      { week: 'W38', sales: 15 }, { week: 'W39', sales: 14 }, { week: 'W40', sales: 12 }, { week: 'W41', sales: 16 },
      { week: 'W42', sales: 13 }, { week: 'W43', sales: 12 }, { week: 'W44', sales: 15 }, { week: 'W45', sales: 10 },
      { week: 'W46', sales: 14 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 15, range: [11, 19] }, { week: 'W48', predictedSales: 16, range: [12, 20] }, { week: 'W49', predictedSales: 18, range: [14, 22] }, { week: 'W50', predictedSales: 20, range: [15, 25] },
    ],
  },
  {
    id: 'SKU-004',
    name: 'Bluetooth Speaker',
    category: 'Electronics',
    location: 'Warehouse C',
    supplier: 'Tech Supplies Ltd.',
    stockLevel: 22,
    lastRestockDate: '2023-10-10',
    salesLast30Days: 115, // Updated to reflect last 4 weeks
    costPerUnit: 45.00,
    leadTimeDays: 14,
    salesHistory: [
      { week: 'W34', sales: 20 }, { week: 'W35', sales: 24 }, { week: 'W36', sales: 22 }, { week: 'W37', sales: 26 },
      { week: 'W38', sales: 28 }, { week: 'W39', sales: 25 }, { week: 'W40', sales: 27 }, { week: 'W41', sales: 29 },
      { week: 'W42', sales: 31 }, { week: 'W43', sales: 25 }, { week: 'W44', sales: 22 }, { week: 'W45', sales: 28 },
      { week: 'W46', sales: 30 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 32, range: [28, 36] }, { week: 'W48', predictedSales: 35, range: [30, 40] }, { week: 'W49', predictedSales: 33, range: [29, 38] }, { week: 'W50', predictedSales: 38, range: [32, 44] },
    ],
  },
  {
    id: 'SKU-005',
    name: 'Stainless Steel Water Bottle',
    category: 'Kitchenware',
    location: 'Warehouse B',
    supplier: 'Home Essentials Co.',
    stockLevel: 150,
    lastRestockDate: '2023-09-05',
    salesLast30Days: 210, // Updated to reflect last 4 weeks
    costPerUnit: 10.00,
    leadTimeDays: 5,
    salesHistory: [
      { week: 'W34', sales: 40 }, { week: 'W35', sales: 42 }, { week: 'W36', sales: 45 }, { week: 'W37', sales: 48 },
      { week: 'W38', sales: 52 }, { week: 'W39', sales: 50 }, { week: 'W40', sales: 53 }, { week: 'W41', sales: 55 },
      { week: 'W42', sales: 58 }, { week: 'W43', sales: 50 }, { week: 'W44', sales: 45 }, { week: 'W45', sales: 55 },
      { week: 'W46', sales: 60 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 62, range: [55, 69] }, { week: 'W48', predictedSales: 65, range: [58, 72] }, { week: 'W49', predictedSales: 68, range: [60, 76] }, { week: 'W50', predictedSales: 70, range: [62, 78] },
    ],
  },
  {
    id: 'SKU-006',
    name: 'Winter Scarf',
    category: 'Apparel',
    location: 'Warehouse C',
    supplier: 'Fashion Forward',
    stockLevel: 200,
    lastRestockDate: '2023-08-15',
    salesLast30Days: 7, // Updated to reflect last 4 weeks
    costPerUnit: 18.00,
    leadTimeDays: 20,
    salesHistory: [
      { week: 'W34', sales: 1 }, { week: 'W35', sales: 0 }, { week: 'W36', sales: 2 }, { week: 'W37', sales: 1 },
      { week: 'W38', sales: 0 }, { week: 'W39', sales: 1 }, { week: 'W40', sales: 2 }, { week: 'W41', sales: 1 },
      { week: 'W42', sales: 3 }, { week: 'W43', sales: 1 }, { week: 'W44', sales: 2 }, { week: 'W45', sales: 1 },
      { week: 'W46', sales: 3 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 10, range: [5, 15] }, { week: 'W48', predictedSales: 25, range: [18, 32] }, { week: 'W49', predictedSales: 40, range: [30, 50] }, { week: 'W50', predictedSales: 55, range: [45, 65] },
    ],
  },
  {
    id: 'SKU-007',
    name: 'Scented Candle',
    category: 'Home Goods',
    location: 'Warehouse A',
    supplier: 'Home Essentials Co.',
    stockLevel: 90,
    lastRestockDate: '2023-10-02',
    salesLast30Days: 75, // Updated to reflect last 4 weeks
    costPerUnit: 8.50,
    leadTimeDays: 7,
    salesHistory: [
      { week: 'W34', sales: 15 }, { week: 'W35', sales: 17 }, { week: 'W36', sales: 16 }, { week: 'W37', sales: 18 },
      { week: 'W38', sales: 20 }, { week: 'W39', sales: 19 }, { week: 'W40', sales: 21 }, { week: 'W41', sales: 22 },
      { week: 'W42', sales: 18 }, { week: 'W43', sales: 18 }, { week: 'W44', sales: 20 }, { week: 'W45', sales: 15 },
      { week: 'W46', sales: 22 },
    ],
    demandForecast: [
      { week: 'W47', predictedSales: 24, range: [20, 28] }, { week: 'W48', predictedSales: 25, range: [21, 30] }, { week: 'W49', predictedSales: 28, range: [23, 33] }, { week: 'W50', predictedSales: 30, range: [25, 36] },
    ],
  },
];

export const MOCK_TURNOVER_HISTORY: TurnoverHistoryData[] = [
  { month: 'May', turnoverRate: 1.8 },
  { month: 'Jun', turnoverRate: 2.1 },
  { month: 'Jul', turnoverRate: 1.9 },
  { month: 'Aug', turnoverRate: 2.3 },
  { month: 'Sep', turnoverRate: 2.5 },
  { month: 'Oct', turnoverRate: 2.2 },
];

export const TEMPLATE_INVENTORY_DATA: Product[] = [
  {
    id: "SKU-999",
    name: "Example Product",
    category: "Sample Category",
    location: "Warehouse A",
    supplier: "Sample Supplier Inc.",
    stockLevel: 100,
    lastRestockDate: "YYYY-MM-DD",
    salesLast30Days: 50,
    costPerUnit: 19.99,
    leadTimeDays: 10,
    salesHistory: [
      { week: "W42", sales: 10 },
      { week: "W43", sales: 15 },
      { week: "W44", sales: 12 },
      { week: "W45", sales: 13 }
    ],
    demandForecast: [
      { week: "W46", predictedSales: 15, range: [12, 18] },
      { week: "W47", predictedSales: 16, range: [13, 19] }
    ]
  }
];
