import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { CategoryValueData } from '../types';

interface CategoryValueChartProps {
  data: CategoryValueData[];
}

const COLORS = ['#10b981', '#22d3ee', '#f59e0b', '#38bdf8', '#a78bfa'];

const CategoryValueChart: React.FC<CategoryValueChartProps> = ({ data }) => {
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-gray-800 border border-gray-700 p-3 rounded-lg shadow-lg">
          <p className="font-bold text-white">{label}</p>
          <p className="text-emerald-400">{`Total Value: $${payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</p>
        </div>
      );
    }
    return null;
  };

  if (!data || data.length === 0) {
    return (
       <div style={{ width: '100%', height: 300 }} className="flex items-center justify-center">
            <p className="text-gray-500">No category value data available.</p>
       </div>
    );
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
       <h3 className="text-lg font-bold text-white mb-4 text-center">Inventory Value by Category</h3>
      <ResponsiveContainer>
        <BarChart
          data={data}
          margin={{
            top: 5,
            right: 20,
            left: 30,
            bottom: 5,
          }}
          barSize={25}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="category" interval={0} angle={-30} textAnchor="end" height={60} stroke="#9ca3af" tick={{ fontSize: 10 }} />
          <YAxis 
            stroke="#9ca3af" 
            tick={{ fontSize: 12 }} 
            tickFormatter={(value) => `$${(Number(value) / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            content={<CustomTooltip />}
            cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
          />
          <Bar dataKey="value" name="Inventory Value">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryValueChart;
