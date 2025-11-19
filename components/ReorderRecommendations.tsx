
import React, { useState } from 'react';
import { ProcessedReorderRecommendation } from '../types';
import { Download, Send } from 'lucide-react';

interface ReorderRecommendationsProps {
  recommendations: ProcessedReorderRecommendation[];
  isLoading: boolean;
}

const SkeletonRow: React.FC = () => (
  <tr className="border-b border-gray-700 animate-pulse">
    <td className="p-4"><div className="w-4 h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4 hidden md:table-cell"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4 hidden sm:table-cell"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4 hidden lg:table-cell"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4 hidden lg:table-cell"><div className="h-4 bg-gray-600 rounded"></div></td>
    <td className="p-4"><div className="h-4 bg-gray-600 rounded w-8"></div></td>
  </tr>
);

const ReorderRecommendations: React.FC<ReorderRecommendationsProps> = ({ recommendations, isLoading }) => {
  const [selectedIds, setSelectedIds] = useState(new Set<string>());

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const allIds = new Set(recommendations.map(r => r.productId));
      setSelectedIds(allIds);
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectItem = (productId: string, isChecked: boolean) => {
    const newSelectedIds = new Set(selectedIds);
    if (isChecked) {
      newSelectedIds.add(productId);
    } else {
      newSelectedIds.delete(productId);
    }
    setSelectedIds(newSelectedIds);
  };

  const handleGeneratePurchaseOrder = () => {
    const selectedItems = recommendations.filter(item => selectedIds.has(item.productId));
    if (selectedItems.length === 0) return;

    // Sort by supplier to group them in the CSV
    selectedItems.sort((a, b) => a.supplier.localeCompare(b.supplier));

    const headers = ["Supplier", "Product ID", "Product Name", "Reorder Quantity"];
    const rows = selectedItems.map(item => [
      `"${item.supplier.replace(/"/g, '""')}"`,
      item.productId,
      `"${item.productName.replace(/"/g, '""')}"`,
      item.reorderQuantity,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `purchase_order_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  const handleSendOrder = (item: ProcessedReorderRecommendation) => {
    alert(`Mock Action: Order for ${item.reorderQuantity} units of "${item.productName}" sent to ${item.supplier}.`);
  };
  
  const TableContent = () => {
    if (isLoading) {
      return (
        <tbody>
          {[...Array(3)].map((_, i) => <SkeletonRow key={i} />)}
        </tbody>
      );
    }

    if (recommendations.length === 0) {
      return (
        <tbody>
          <tr>
            <td colSpan={8} className="text-center py-12 text-gray-500">
              <p className="font-semibold">No reorder recommendations at this time.</p>
              <p className="text-sm">All stock levels appear to be optimal based on current data.</p>
            </td>
          </tr>
        </tbody>
      );
    }

    return (
      <tbody>
        {recommendations.map((item) => (
          <tr key={item.productId} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors duration-200">
            <td className="p-4">
              <input
                type="checkbox"
                className="w-4 h-4 text-cyan-600 bg-gray-900 border-gray-600 rounded focus:ring-cyan-500 ring-offset-gray-800 focus:ring-2"
                checked={selectedIds.has(item.productId)}
                onChange={(e) => handleSelectItem(item.productId, e.target.checked)}
                aria-label={`Select ${item.productName}`}
              />
            </td>
            <td className="p-4 font-medium text-white">{item.productName}</td>
            <td className="p-4 text-center hidden md:table-cell">{item.predictedSales}</td>
            <td className="p-4 text-center font-bold text-cyan-400 text-lg">{item.reorderQuantity}</td>
            <td className="p-4 text-center hidden sm:table-cell">{item.safetyStock}</td>
            <td className="p-4 text-center hidden lg:table-cell">{item.leadTimeDays} days</td>
            <td className="p-4 hidden lg:table-cell">{item.supplier}</td>
            <td className="p-4 text-center">
              <button 
                onClick={() => handleSendOrder(item)}
                className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-gray-600 rounded-full transition-colors"
                aria-label={`Send order for ${item.productName}`}
                title="Send Order"
              >
                <Send className="w-4 h-4" />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    );
  };

  return (
    <div className="space-y-4">
       {recommendations.length > 0 && !isLoading && (
        <div className="flex justify-end">
          <button 
            onClick={handleGeneratePurchaseOrder}
            disabled={selectedIds.size === 0}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-gray-800 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Generate Purchase Order ({selectedIds.size})
          </button>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-300">
          <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
            <tr>
              <th scope="col" className="p-4 rounded-tl-lg">
                <input
                    type="checkbox"
                    className="w-4 h-4 text-cyan-600 bg-gray-900 border-gray-600 rounded focus:ring-cyan-500 ring-offset-gray-800 focus:ring-2"
                    onChange={handleSelectAll}
                    checked={!isLoading && recommendations.length > 0 && selectedIds.size === recommendations.length}
                    aria-label="Select all recommendations"
                  />
              </th>
              <th scope="col" className="p-4">Product</th>
              <th scope="col" className="p-4 text-center hidden md:table-cell">Predicted Demand</th>
              <th scope="col" className="p-4 text-center text-cyan-400 font-bold">Reorder Qty</th>
              <th scope="col" className="p-4 text-center hidden sm:table-cell">Safety Stock</th>
              <th scope="col" className="p-4 text-center hidden lg:table-cell">Lead Time</th>
              <th scope="col" className="p-4 hidden lg:table-cell">Supplier</th>
              <th scope="col" className="p-4 text-center rounded-tr-lg">Actions</th>
            </tr>
          </thead>
          <TableContent />
        </table>
      </div>
    </div>
  );
};

export default ReorderRecommendations;
