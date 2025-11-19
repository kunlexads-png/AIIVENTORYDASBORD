import React from 'react';
import { ProcessedProduct } from '../types';

interface InventoryHealthTableProps {
  data: ProcessedProduct[];
}

const HealthStatusBadge: React.FC<{ status: ProcessedProduct['healthStatus'] }> = ({ status }) => {
  const baseClasses = "px-3 py-1 text-xs font-semibold rounded-full inline-block";
  const statusClasses = {
    'Critical Risk': 'bg-red-600/30 text-red-300',
    'Reorder Soon': 'bg-red-500/20 text-red-400',
    'Overstock': 'bg-amber-500/20 text-amber-400',
    'Healthy': 'bg-emerald-500/20 text-emerald-400',
  };

  return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};


const InventoryHealthTable: React.FC<InventoryHealthTableProps> = ({ data }) => {
  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="font-semibold">No inventory data to display.</p>
        <p className="text-sm">Try adjusting your filters or uploading new data.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-300">
        <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
          <tr>
            <th scope="col" className="p-4 rounded-tl-lg">Product</th>
            <th scope="col" className="p-4 text-center">Current Stock</th>
            <th scope="col" className="p-4 text-center hidden md:table-cell">Optimal Stock</th>
            <th scope="col" className="p-4 text-center">Days of Supply</th>
            <th scope="col" className="p-4 text-center rounded-tr-lg">Action Needed</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors duration-200">
              <td className="p-4 font-medium text-white">{item.name}</td>
              <td className="p-4 text-center">{item.stockLevel.toLocaleString()}</td>
              <td className="p-4 text-center hidden md:table-cell">{item.optimalStock.toLocaleString()}</td>
              <td className="p-4 text-center">
                {isFinite(item.daysOfSupply) ? item.daysOfSupply.toFixed(0) : '∞'}
              </td>
              <td className="p-4 text-center">
                <HealthStatusBadge status={item.healthStatus} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryHealthTable;