import React, { useState } from 'react';
import { Settings, ChevronDown, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import InventoryUpload from './InventoryUpload';

interface SettingsPanelProps {
  safetyStockDays: number;
  onSafetyStockChange: (days: number) => void;
  criticalStockoutThreshold: number;
  onCriticalStockoutThresholdChange: (percentage: number) => void;
  onReanalyze: () => void;
  onUpload: (data: Product[]) => void;
  setIsLoading: (isLoading: boolean) => void;
  isLoading: boolean;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  safetyStockDays,
  onSafetyStockChange,
  criticalStockoutThreshold,
  onCriticalStockoutThresholdChange,
  onReanalyze,
  onUpload,
  setIsLoading,
  isLoading
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-800 rounded-2xl shadow-lg transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center">
          <Settings className="w-5 h-5 mr-3 text-cyan-400" />
          <h2 className="text-lg font-bold text-white">Advanced Settings & AI Controls</h2>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-gray-400 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="p-6 border-t border-gray-700 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="md:col-span-1 space-y-6">
            <h3 className="text-md font-semibold text-white">Model Parameters</h3>
            <div className="space-y-2">
              <label htmlFor="safety-stock" className="block text-sm font-medium text-gray-300">
                Safety Stock Duration: <span className="font-bold text-cyan-400">{safetyStockDays} days</span>
              </label>
              <input
                id="safety-stock"
                type="range"
                min="0"
                max="30"
                value={safetyStockDays}
                onChange={(e) => onSafetyStockChange(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="critical-threshold" className="block text-sm font-medium text-gray-300">
                Critical Stockout Threshold: <span className="font-bold text-cyan-400">{criticalStockoutThreshold}%</span>
              </label>
              <input
                id="critical-threshold"
                type="range"
                min="0"
                max="50"
                step="5"
                value={criticalStockoutThreshold}
                onChange={(e) => onCriticalStockoutThresholdChange(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
            </div>
             <button
                onClick={onReanalyze}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:bg-gray-600 disabled:cursor-not-allowed"
            >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Analyzing...' : 'Re-Analyze Data'}
            </button>
          </div>

          <div className="md:col-span-2">
             <InventoryUpload onUpload={onUpload} setIsLoading={setIsLoading} />
          </div>

        </div>
      )}
    </div>
  );
};

export default SettingsPanel;