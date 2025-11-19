import React, { useState, useMemo } from 'react';
import { SupplierPerformanceData } from '../types';
// FIX: Imported the missing 'Truck' icon from lucide-react.
import { ArrowUpDown, Clock, CheckCircle, Star, Hash, Info, Truck } from 'lucide-react';

interface SupplierPerformanceProps {
  data: SupplierPerformanceData[];
}

type SortKey = keyof SupplierPerformanceData;
type SortDirection = 'asc' | 'desc';

const InfoTooltip: React.FC<{ text: string }> = ({ text }) => (
    <div className="relative group flex items-center">
        <Info className="w-3.5 h-3.5 text-gray-500 ml-1.5 cursor-help" />
        <div className="absolute bottom-full mb-2 w-48 bg-gray-900 text-white text-xs rounded-lg py-2 px-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg border border-gray-700">
            {text}
        </div>
    </div>
);

const SortableHeader: React.FC<{
  sortKey: SortKey;
  title: string;
  icon: React.ReactNode;
  sortConfig: { key: SortKey; direction: SortDirection } | null;
  onSort: (key: SortKey) => void;
  tooltipText?: string;
}> = ({ sortKey, title, icon, sortConfig, onSort, tooltipText }) => {
  const isSorted = sortConfig?.key === sortKey;
  const directionIcon = isSorted ? (sortConfig.direction === 'asc' ? '▲' : '▼') : '';

  return (
    <th scope="col" className="p-4">
      <div
        className="flex items-center gap-2 cursor-pointer select-none group"
        onClick={() => onSort(sortKey)}
      >
        {icon}
        <span className="group-hover:text-white transition-colors">{title}</span>
        <span className="text-cyan-400 w-3">{directionIcon}</span>
        {tooltipText && <InfoTooltip text={tooltipText} />}
      </div>
    </th>
  );
};

const PerformanceBadge: React.FC<{ value: number }> = ({ value }) => {
    let colorClasses = '';
    if (value >= 98) {
        colorClasses = 'bg-emerald-500/20 text-emerald-400';
    } else if (value >= 95) {
        colorClasses = 'bg-green-500/20 text-green-400';
    } else if (value >= 90) {
        colorClasses = 'bg-amber-500/20 text-amber-400';
    } else {
        colorClasses = 'bg-red-500/20 text-red-400';
    }
    return (
        <span className={`px-3 py-1 text-sm font-semibold rounded-full inline-block ${colorClasses}`}>
            {value.toFixed(1)}%
        </span>
    );
};


const SupplierPerformance: React.FC<SupplierPerformanceProps> = ({ data }) => {
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>(null);

  const sortedData = useMemo(() => {
    if (!sortConfig) return data;
    
    return [...data].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const handleSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="font-semibold">No supplier data to display.</p>
        <p className="text-sm">Upload inventory data to see supplier performance metrics.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-left text-gray-300">
        <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
          <tr>
            <SortableHeader
              sortKey="supplierName"
              title="Supplier"
              icon={<Truck className="w-4 h-4 text-gray-400" />}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
            <SortableHeader
              sortKey="averageLeadTime"
              title="Avg. Lead Time (Days)"
              icon={<Clock className="w-4 h-4 text-gray-400" />}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
            <SortableHeader
              sortKey="onTimeDeliveryRate"
              title="On-Time Delivery"
              icon={<CheckCircle className="w-4 h-4 text-gray-400" />}
              sortConfig={sortConfig}
              onSort={handleSort}
              tooltipText="This is mock data for demonstration purposes, as on-time history is not in the dataset."
            />
             <SortableHeader
              sortKey="qualityScore"
              title="Quality Score"
              icon={<Star className="w-4 h-4 text-gray-400" />}
              sortConfig={sortConfig}
              onSort={handleSort}
              tooltipText="This is mock data for demonstration purposes, as quality metrics are not in the dataset."
            />
            <SortableHeader
              sortKey="skuCount"
              title="SKUs"
              icon={<Hash className="w-4 h-4 text-gray-400" />}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
          </tr>
        </thead>
        <tbody>
          {sortedData.map((supplier) => (
            <tr key={supplier.supplierName} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors duration-200">
              <td className="p-4 font-medium text-white">{supplier.supplierName}</td>
              <td className="p-4 text-center">{supplier.averageLeadTime}</td>
              <td className="p-4 text-center">
                <PerformanceBadge value={supplier.onTimeDeliveryRate} />
              </td>
              <td className="p-4 text-center">
                <PerformanceBadge value={supplier.qualityScore} />
              </td>
              <td className="p-4 text-center">{supplier.skuCount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SupplierPerformance;