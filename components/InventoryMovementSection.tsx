import React from 'react';
import { ProcessedProduct, CategoryValueData } from '../types';
import HealthPieChart from './HealthPieChart';
import TurnoverTrendChart from './TurnoverTrendChart';
import MoversChart from './MoversChart';
import CategoryValueChart from './CategoryValueChart';

interface InventoryMovementSectionProps {
  data: ProcessedProduct[];
  categoryValueData: CategoryValueData[];
}

const InventoryMovementSection: React.FC<InventoryMovementSectionProps> = ({ data, categoryValueData }) => {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold mb-6 text-white">Inventory Analysis: Health, Value &amp; Turnover</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8 items-center">
        <HealthPieChart data={data} />
        <CategoryValueChart data={categoryValueData} />
        <TurnoverTrendChart />
      </div>
      <div className="mt-8 border-t border-gray-700 pt-8">
        <MoversChart data={data} />
      </div>
    </div>
  );
};

export default InventoryMovementSection;