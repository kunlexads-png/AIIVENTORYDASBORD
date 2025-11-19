import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ProcessedProduct } from '../types';

interface HealthPieChartProps {
  data: ProcessedProduct[];
}

// FIX: Added 'Critical Risk' to the COLORS object to match the HealthStatus type.
const COLORS: { [key in ProcessedProduct['healthStatus']]: string } = {
  'Healthy': '#10b981',      // emerald-500
  'Overstock': '#f59e0b',    // amber-500
  'Reorder Soon': '#ef4444', // red-500
  'Critical Risk': '#dc2626', // red-600
};

const HealthPieChart: React.FC<HealthPieChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    const counts = data.reduce((acc, product) => {
      acc[product.healthStatus] = (acc[product.healthStatus] || 0) + 1;
      return acc;
    }, {} as Record<ProcessedProduct['healthStatus'], number>);

    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [data]);

  if (chartData.length === 0) {
    return <div className="text-center text-gray-500 py-10">No health data to display.</div>
  };

  return (
    <div style={{ width: '100%', height: 300 }}>
       <h3 className="text-lg font-bold text-white mb-4 text-center">Inventory Health Distribution</h3>
      <ResponsiveContainer>
        <PieChart>
          <Tooltip
            contentStyle={{ backgroundColor: '#1e1e1e', borderColor: '#3c3c3c' }}
            cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
          />
          <Legend iconType="circle" wrapperStyle={{ color: '#9ca3af', fontSize: '14px' }} />
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={90}
            innerRadius={40}
            paddingAngle={5}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} stroke={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HealthPieChart;