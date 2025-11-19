import React, { useState } from 'react';
import { Upload, FileSpreadsheet } from 'lucide-react';
import { Product, SalesHistory, DemandForecast } from '../types';
import { TEMPLATE_INVENTORY_DATA } from '../constants';

interface InventoryUploadProps {
  onUpload: (data: Product[]) => void;
  setIsLoading: (isLoading: boolean) => void;
}

const InventoryUpload: React.FC<InventoryUploadProps> = ({ onUpload, setIsLoading }) => {
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const toCsv = (products: Product[]): string => {
    const headers = [
      "id", "name", "category", "location", "supplier", "stockLevel", 
      "lastRestockDate", "salesLast30Days", "costPerUnit", "leadTimeDays", 
      "salesHistory", "demandForecast"
    ];

    const serializeSalesHistory = (history: SalesHistory[] = []) => 
      history.map(h => `${h.week}:${h.sales}`).join('|');

    const serializeDemandForecast = (forecast: DemandForecast[] = []) =>
      forecast.map(f => `${f.week}:${f.predictedSales}:${f.range.join('-')}`).join('|');
      
    const rows = products.map(p => [
      p.id,
      `"${p.name.replace(/"/g, '""')}"`,
      p.category,
      p.location,
      p.supplier,
      p.stockLevel,
      p.lastRestockDate,
      p.salesLast30Days,
      p.costPerUnit,
      p.leadTimeDays,
      `"${serializeSalesHistory(p.salesHistory)}"`,
      `"${serializeDemandForecast(p.demandForecast)}"`,
    ].join(','));
    
    return [headers.join(','), ...rows].join('\n');
  };

  const fromCsv = (csvString: string): Product[] => {
    const lines = csvString.trim().replace(/\r\n/g, '\n').split('\n');
    if (lines.length < 2) {
        throw new Error("CSV file must have a header and at least one data row.");
    }
    const headers = lines[0].split(',').map(h => h.trim());
    const products: Product[] = [];

    const deserializeSalesHistory = (str: string = ""): SalesHistory[] => {
        if (!str || str === '""') return [];
        return str.replace(/"/g, '').split('|').map(item => {
            const [week, sales] = item.split(':');
            if (!week || !sales) return null;
            return { week, sales: parseInt(sales, 10) };
        }).filter((item): item is SalesHistory => item !== null);
    };

    const deserializeDemandForecast = (str: string = ""): DemandForecast[] => {
        if (!str || str === '""') return [];
        return str.replace(/"/g, '').split('|').map(item => {
            const [week, predictedSales, rangeStr] = item.split(':');
            if (!week || !predictedSales || !rangeStr) return null;
            const range = rangeStr.split('-').map(Number);
            if (range.length !== 2) return null;
            return { week, predictedSales: parseInt(predictedSales, 10), range: [range[0], range[1]] as [number, number] };
        }).filter((item): item is DemandForecast => item !== null);
    };

    for (let i = 1; i < lines.length; i++) {
        if (!lines[i]) continue;
        const values = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
        const productData: any = {};
        
        headers.forEach((header, index) => {
            let value = values[index];
            if (typeof value === 'string') {
                value = value.trim().replace(/^"|"$/g, '').replace(/""/g, '"');
            }
            productData[header] = value;
        });

        products.push({
            id: productData.id,
            name: productData.name,
            category: productData.category,
            location: productData.location,
            supplier: productData.supplier,
            stockLevel: parseInt(productData.stockLevel, 10),
            lastRestockDate: productData.lastRestockDate,
            salesLast30Days: parseInt(productData.salesLast30Days, 10),
            costPerUnit: parseFloat(productData.costPerUnit),
            leadTimeDays: parseInt(productData.leadTimeDays, 10),
            salesHistory: deserializeSalesHistory(productData.salesHistory),
            demandForecast: deserializeDemandForecast(productData.demandForecast),
        });
    }
    return products;
  }
  
  const handleDownloadTemplate = () => {
    const csvString = toCsv(TEMPLATE_INVENTORY_DATA);
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "inventory_template.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setError(null);
      setSuccessMessage(null);
      setFileName(file.name);
      setIsLoading(true);

      const reader = new FileReader();

      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          if (!content) throw new Error("File is empty.");
          
          let products: Product[];
          
          if (file.type === 'application/json' || file.name.endsWith('.json')) {
             products = JSON.parse(content);
          } else if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
             products = fromCsv(content);
          } else {
            throw new Error('Unsupported file type. Please upload a CSV or JSON file.');
          }

          if (Array.isArray(products) && products.length > 0) {
            onUpload(products);
            setSuccessMessage(`Successfully uploaded and processed ${products.length} products from ${file.name}.`);
          } else {
            throw new Error("Parsed data is not a valid array of products or is empty.");
          }
        } catch (err: any) {
          setError(`Failed to parse file. ${err.message || 'Please check format.'}`);
          setSuccessMessage(null);
        } finally {
            setIsLoading(false);
        }
      };

      reader.onerror = () => {
        setError('Failed to read the file.');
        setSuccessMessage(null);
        setIsLoading(false);
      }

      reader.readAsText(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
          <h3 className="text-md font-semibold text-white">Update Inventory Data</h3>
          <button
              onClick={handleDownloadTemplate}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-gray-600 text-gray-300 rounded-lg hover:bg-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
              title="Download CSV template for Excel"
          >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Download Template</span>
          </button>
      </div>

      <p className="text-sm text-gray-400">
        Upload a CSV (for Excel) or JSON file with your inventory data. The app is pre-loaded with sample data.
      </p>
      <label htmlFor="file-upload" className="cursor-pointer group">
        <div className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-gray-600 rounded-lg hover:border-cyan-500 hover:bg-gray-700/50 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-8 h-8 mb-2 text-gray-500 group-hover:text-cyan-400" />
            <p className="text-sm text-gray-400 group-hover:text-cyan-400">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
          </div>
          <input id="file-upload" type="file" className="hidden" accept=".csv,.json" onChange={handleFileChange} />
        </div>
      </label>
      {successMessage && <p className="text-sm text-emerald-400">{successMessage}</p>}
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
};

export default InventoryUpload;