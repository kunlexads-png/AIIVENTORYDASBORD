import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Product, ReorderRecommendation, Alert, AiResponse, ProcessedProduct, HealthStatus, ProcessedReorderRecommendation, SupplierPerformanceData } from './types';
import { MOCK_INVENTORY_DATA } from './constants';
import { generateInventoryInsights } from './services/geminiService';
import Header from './components/Header';
import StatCard from './components/StatCard';
import ReorderRecommendations from './components/ReorderRecommendations';
import AiInsights from './components/AiInsights';
import CategoryFilter from './components/CategoryFilter';
import DemandForecastChart from './components/DemandForecastChart';
import InventoryHealthTable from './components/InventoryHealthTable';
import SearchBar from './components/SearchBar';
import InventoryMovementSection from './components/InventoryMovementSection';
import SettingsPanel from './components/SettingsPanel';
import { Package, DollarSign, Repeat, AlertCircle, Target, Truck } from 'lucide-react';
import Auth from './components/Auth';
import LicenseAgreement from './components/LicenseAgreement';
import AiChatAssistant from './components/AiChatAssistant';
import SupplierPerformance from './components/SupplierPerformance';
import Navbar from './components/Navbar';

type TimeRange = 'Last 30 Days' | 'Last 90 Days';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [agreementAccepted, setAgreementAccepted] = useState<boolean>(() => {
    return localStorage.getItem('licenseAgreementAccepted') === 'true';
  });
  const [inventoryData, setInventoryData] = useState<Product[]>(MOCK_INVENTORY_DATA);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [selectedSupplier, setSelectedSupplier] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [timeRange, setTimeRange] = useState<TimeRange>('Last 30 Days');
  const [recommendations, setRecommendations] = useState<ReorderRecommendation[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [strategicInsights, setStrategicInsights] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [safetyStockDays, setSafetyStockDays] = useState<number>(14);
  const [criticalStockoutThreshold, setCriticalStockoutThreshold] = useState<number>(10);

  const processAiResponse = (response: AiResponse | null) => {
    if (!response) {
        setRecommendations([]);
        setAlerts([]);
        setStrategicInsights([]);
        return;
    };
    
    setRecommendations(response.reorderRecommendations || []);
    setStrategicInsights(response.strategicInsights || []);
    
    const fastMovers: Alert[] = (response.fastMovingItems || []).map(item => ({ ...item, type: 'FAST_MOVING' }));
    const stagnant: Alert[] = (response.stagnantItems || []).map(item => ({ ...item, type: 'STAGNANT' }));
    setAlerts([...fastMovers, ...stagnant]);
  };

  const analyzeInventory = useCallback(async (data: Product[], period: TimeRange) => {
    setIsLoading(true);
    setError(null);
    try {
      const aiResponse = await generateInventoryInsights(data, period);
      if (aiResponse) {
        processAiResponse(aiResponse);
      } else {
        throw new Error("Received an empty response from the AI service.");
      }
    } catch (err) {
      console.error("Error analyzing inventory:", err);
      setError("Failed to get insights from AI. Please try again.");
      processAiResponse(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const { categories, locations, suppliers } = useMemo(() => {
    const allCategories = [...new Set(inventoryData.map(p => p.category))].sort();
    const allLocations = [...new Set(inventoryData.map(p => p.location))].sort();
    const allSuppliers = [...new Set(inventoryData.map(p => p.supplier))].sort();
    return {
      categories: ['All', ...allCategories],
      locations: ['All', ...allLocations],
      suppliers: ['All', ...allSuppliers]
    };
  }, [inventoryData]);

  const filteredData = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return inventoryData.filter(p => 
      (lowercasedSearchTerm === '' || p.name.toLowerCase().includes(lowercasedSearchTerm) || p.id.toLowerCase().includes(lowercasedSearchTerm)) &&
      (selectedCategory === 'All' || p.category === selectedCategory) &&
      (selectedLocation === 'All' || p.location === selectedLocation) &&
      (selectedSupplier === 'All' || p.supplier === selectedSupplier)
    );
  }, [inventoryData, selectedCategory, selectedLocation, selectedSupplier, searchTerm]);

  const dataWithSalesPeriod = useMemo(() => {
    const weeksToConsider = timeRange === 'Last 30 Days' ? 4 : 12;
    return filteredData.map(p => {
        const relevantSalesHistory = p.salesHistory.slice(-weeksToConsider);
        const salesInPeriod = relevantSalesHistory.reduce((sum, week) => sum + week.sales, 0);
        return { ...p, salesInPeriod };
    });
  }, [filteredData, timeRange]);

  const handleReanalyze = useCallback(() => {
    if (filteredData.length > 0) {
      analyzeInventory(filteredData, timeRange);
    }
  }, [filteredData, timeRange, analyzeInventory]);

  useEffect(() => {
    if (isAuthenticated) {
        handleReanalyze();
    }
  }, [isAuthenticated, handleReanalyze]);

  const handleDataUpload = (newData: Product[]) => {
    setInventoryData(newData);
    setSelectedCategory('All');
    setSelectedLocation('All');
    setSelectedSupplier('All');
    setSearchTerm('');
    setTimeRange('Last 30 Days');
  };

  const processedData: ProcessedProduct[] = useMemo(() => {
    const daysInPeriod = timeRange === 'Last 30 Days' ? 30 : 90;
    return dataWithSalesPeriod.map(p => {
      const dailySales = p.salesInPeriod / daysInPeriod;
      const daysOfSupply = dailySales > 0 ? p.stockLevel / dailySales : Infinity;
      const optimalStock = Math.ceil(dailySales * (p.leadTimeDays + safetyStockDays));
      const criticalStockLevel = optimalStock * (criticalStockoutThreshold / 100);

      let healthStatus: HealthStatus;
      if (p.stockLevel <= criticalStockLevel && p.stockLevel > 0) {
        healthStatus = 'Critical Risk';
      } else if (daysOfSupply < p.leadTimeDays + (safetyStockDays / 2)) {
        healthStatus = 'Reorder Soon';
      } else if (daysOfSupply > 90) { 
        healthStatus = 'Overstock';
      } else {
        healthStatus = 'Healthy';
      }

      return { ...p, daysOfSupply, optimalStock, healthStatus, salesInPeriod: p.salesInPeriod };
    });
  }, [dataWithSalesPeriod, timeRange, safetyStockDays, criticalStockoutThreshold]);
  
  const supplierPerformanceData: SupplierPerformanceData[] = useMemo(() => {
    const productsBySupplier = inventoryData.reduce((acc, product) => {
        if (!acc[product.supplier]) {
            acc[product.supplier] = [];
        }
        acc[product.supplier].push(product);
        return acc;
    }, {} as Record<string, Product[]>);

    // Mock data for metrics not available in the dataset
    const mockOnTimeRates: { [key: string]: number } = {
        'Global Coffee Inc.': 98.5,
        'Tech Supplies Ltd.': 95.2,
        'FitLife Goods': 89.8,
        'Home Essentials Co.': 99.1,
        'Fashion Forward': 92.4,
    };
    const mockQualityScores: { [key: string]: number } = {
        'Global Coffee Inc.': 99.8,
        'Tech Supplies Ltd.': 97.5,
        'FitLife Goods': 96.2,
        'Home Essentials Co.': 98.9,
        'Fashion Forward': 94.1,
    };

    return Object.entries(productsBySupplier).map(([supplierName, products]) => {
        const totalLeadTime = products.reduce((sum, p) => sum + p.leadTimeDays, 0);
        const averageLeadTime = products.length > 0 ? totalLeadTime / products.length : 0;
        
        return {
            supplierName,
            averageLeadTime: parseFloat(averageLeadTime.toFixed(1)),
            onTimeDeliveryRate: mockOnTimeRates[supplierName] || 95,
            qualityScore: mockQualityScores[supplierName] || 98,
            skuCount: products.length,
        };
    });
  }, [inventoryData]);

  const processedRecommendations: ProcessedReorderRecommendation[] = useMemo(() => {
    return recommendations.map(rec => {
        const product = inventoryData.find(p => p.id === rec.productId);
        if (!product) {
            return null;
        }
        const safetyStock = rec.reorderQuantity + rec.currentStock - rec.predictedSales;
        return {
            ...rec,
            safetyStock: safetyStock > 0 ? safetyStock : 0, // Safety stock can't be negative
            leadTimeDays: product.leadTimeDays,
            supplier: product.supplier
        };
    }).filter((rec): rec is ProcessedReorderRecommendation => rec !== null);
  }, [recommendations, inventoryData]);
  
  const categoryValueData = useMemo(() => {
    const valueByCategory = processedData.reduce((acc, item) => {
        const value = item.stockLevel * item.costPerUnit;
        if (!acc[item.category]) {
            acc[item.category] = 0;
        }
        acc[item.category] += value;
        return acc;
    }, {} as Record<string, number>);

    return Object.entries(valueByCategory)
        .map(([category, value]) => ({ category, value }))
        .sort((a, b) => b.value - a.value);
  }, [processedData]);

  // Key Metrics Calculations
  const totalSKUs = processedData.length;
  const totalInventoryValue = processedData.reduce((sum, item) => sum + item.stockLevel * item.costPerUnit, 0);
  
  const totalSalesInPeriod = processedData.reduce((sum, item) => sum + item.salesInPeriod, 0);
  const totalStock = processedData.reduce((sum, item) => sum + item.stockLevel, 0);
  const stockTurnoverRate = totalStock > 0 ? (totalSalesInPeriod / totalStock) : 0;
  
  const stockoutItems = processedData.filter(item => item.stockLevel === 0).length;
  const stockoutRate = totalSKUs > 0 ? (stockoutItems / totalSKUs) * 100 : 0;

  const forecastAccuracy = 92.5; // Mock data as it cannot be calculated from current dataset

  const totalLeadTime = processedData.reduce((sum, item) => sum + item.leadTimeDays, 0);
  const averageLeadTime = totalSKUs > 0 ? totalLeadTime / totalSKUs : 0;

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };
  
  const handleAcceptAgreement = () => {
    localStorage.setItem('licenseAgreementAccepted', 'true');
    setAgreementAccepted(true);
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  if (!agreementAccepted) {
    return <LicenseAgreement onAccept={handleAcceptAgreement} />;
  }

  return (
    <div className="relative min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div aria-hidden="true" className="absolute top-0 -left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob"></div>
      <div aria-hidden="true" className="absolute top-1/4 -right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:2s]"></div>
      <div aria-hidden="true" className="absolute -bottom-1/4 left-1/3 w-96 h-96 bg-amber-500/10 rounded-full mix-blend-lighten filter blur-3xl opacity-40 animate-blob [animation-delay:4s]"></div>
      
      <div className="relative">
        <Header onLogout={handleLogout} />
        <Navbar />
        <main className="p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-8">
            
            <div id="dashboard-overview" className="scroll-mt-nav space-y-8">
              <SearchBar onSearch={setSearchTerm} />

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                <StatCard title="Total SKUs" value={totalSKUs.toLocaleString()} icon={<Package className="w-8 h-8 text-cyan-400" />} />
                <StatCard title="Inventory Value" value={`$${totalInventoryValue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`} icon={<DollarSign className="w-8 h-8 text-emerald-500" />} />
                <StatCard title="Turnover Rate" value={stockTurnoverRate.toFixed(2)} icon={<Repeat className="w-8 h-8 text-cyan-400" />} />
                <StatCard title="Stockout Rate" value={`${stockoutRate.toFixed(1)}%`} icon={<AlertCircle className="w-8 h-8 text-amber-500" />} />
                <StatCard title="Forecast Accuracy" value={`${forecastAccuracy.toFixed(1)}%`} icon={<Target className="w-8 h-8 text-emerald-500" />} />
                <StatCard title="Avg. Lead Time" value={`${averageLeadTime.toFixed(1)} days`} icon={<Truck className="w-8 h-8 text-cyan-400" />} />
              </div>

              <div className="bg-gray-800 p-6 rounded-2xl shadow-lg space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <CategoryFilter
                      title="Filter by Time Range"
                      items={['Last 30 Days', 'Last 90 Days']}
                      selectedItem={timeRange}
                      onSelectItem={(item) => setTimeRange(item as TimeRange)}
                    />
                    <CategoryFilter
                      title="Filter by Category"
                      items={categories}
                      selectedItem={selectedCategory}
                      onSelectItem={setSelectedCategory}
                    />
                    <CategoryFilter
                      title="Filter by Location"
                      items={locations}
                      selectedItem={selectedLocation}
                      onSelectItem={setSelectedLocation}
                    />
                    <CategoryFilter
                      title="Filter by Supplier"
                      items={suppliers}
                      selectedItem={selectedSupplier}
                      onSelectItem={setSelectedSupplier}
                    />
                </div>
              </div>
              
              <SettingsPanel
                safetyStockDays={safetyStockDays}
                onSafetyStockChange={setSafetyStockDays}
                criticalStockoutThreshold={criticalStockoutThreshold}
                onCriticalStockoutThresholdChange={setCriticalStockoutThreshold}
                onReanalyze={handleReanalyze}
                onUpload={handleDataUpload}
                setIsLoading={setIsLoading}
                isLoading={isLoading}
              />

              <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-white">Demand Forecast: Actual vs. Predicted</h2>
                <DemandForecastChart data={filteredData} />
              </div>
            </div>

            <div id="ai-recommendations" className="scroll-mt-nav grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-gray-800 p-6 rounded-2xl shadow-lg">
                <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                    <h2 className="text-xl font-bold text-white">AI Reorder Recommendations</h2>
                </div>
                {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</div>}
                <ReorderRecommendations recommendations={processedRecommendations} isLoading={isLoading} />
              </div>

              <div className="space-y-8">
                <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
                  <h2 className="text-xl font-bold mb-4 text-white">AI Insights & Alerts</h2>
                  <AiInsights alerts={alerts} strategicInsights={strategicInsights} isLoading={isLoading} />
                </div>
              </div>
            </div>

            <div id="inventory-health" className="scroll-mt-nav bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold mb-4 text-white">Inventory Health</h2>
              <InventoryHealthTable data={processedData} />
            </div>

            <div id="supplier-performance" className="scroll-mt-nav bg-gray-800 p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold mb-4 text-white">Supplier Performance</h2>
                <SupplierPerformance data={supplierPerformanceData} />
            </div>
            
            <div id="detailed-analysis" className="scroll-mt-nav">
                <InventoryMovementSection data={processedData} categoryValueData={categoryValueData} />
            </div>
          </div>
        </main>
        <footer className="text-center p-4 text-sm text-gray-600">
          Developed by Kunlex
        </footer>
      </div>
      <AiChatAssistant inventoryData={processedData} />
    </div>
  );
};

export default App;