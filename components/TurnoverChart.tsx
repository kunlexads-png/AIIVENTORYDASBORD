
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Product } from '../types';

interface TurnoverChartProps {
  data: Product[];
}

const TurnoverChart: React.FC<TurnoverChartProps> = ({ data }) => {
  const chartData = data.map(item => ({
    name: item.name.length > 15 ? `${item.name.substring(0, 15)}...` : item.name,
    turnover: item.stockLevel > 0 ? parseFloat((item.salesLast30Days / item.stockLevel).toFixed(2)) : 0,
    productName: item.name, // Full name for tooltip
  }));
  
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800 border border-gray-700 p-3 rounded-lg shadow-lg">
          <p className="font-bold text-white">{data.productName}</p>
          <p className="text-cyan-400">{`Turnover Rate: ${data.turnover}`}</p>
        </div>
      );
    }
    return null;
  };


  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
          barSize={20}
        >
          <XAxis dataKey="name" interval={0} angle={-30} textAnchor="end" height={70} stroke="#9ca3af" tick={{ fontSize: 10 }} />
          <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <Tooltip 
            content={<CustomTooltip />}
            cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
          />
          <Legend wrapperStyle={{ color: '#9ca3af' }} />
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <Bar dataKey="turnover" name="Turnover Rate" fill="#22d3ee" background={{ fill: '#2d2d2d' }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TurnoverChart;
