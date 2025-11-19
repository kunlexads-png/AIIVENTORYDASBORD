import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { ProcessedProduct } from '../types';

interface MoversChartProps {
  data: ProcessedProduct[];
}

const MoversChart: React.FC<MoversChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    const withTurnover = data.map(p => ({
      id: p.id,
      name: p.name,
      turnover: p.stockLevel > 0 ? parseFloat((p.salesInPeriod / p.stockLevel).toFixed(2)) : 0,
    })).sort((a, b) => b.turnover - a.turnover);

    const fastMovers = withTurnover.slice(0, 5);
    const fastMoverIds = new Set(fastMovers.map(p => p.id));

    const slowMoverCandidates = withTurnover.filter(p => p.turnover > 0 && !fastMoverIds.has(p.id));
    const slowMovers = slowMoverCandidates.slice(-5);

    const combined = [...fastMovers, ...slowMovers];

    return combined.map(p => ({
        name: p.name.length > 20 ? `${p.name.substring(0, 20)}...` : p.name,
        turnover: p.turnover,
        type: fastMoverIds.has(p.id) ? 'Fast Mover' : 'Slow Mover'
    }));
  }, [data]);
  
  if (chartData.length === 0) return <div className="text-center text-gray-500 py-10">Not enough data for mover analysis.</div>;

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-gray-800 border border-gray-700 p-3 rounded-lg shadow-lg">
          <p className="font-bold text-white">{data.name}</p>
          <p className="text-sm" style={{ color: data.type === 'Fast Mover' ? '#22d3ee' : '#f59e0b' }}>
            {data.type}: {data.turnover}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: '100%', height: 400 }}>
       <h3 className="text-lg font-bold text-white mb-4 text-center">Fast vs. Slow Moving Items</h3>
      <ResponsiveContainer>
        <BarChart
          layout="vertical"
          data={chartData}
          margin={{ top: 5, right: 30, left: 30, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis type="number" stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" stroke="#9ca3af" tick={{ fontSize: 10 }} width={120} interval={0} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
          />
          <Bar dataKey="turnover">
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.type === 'Fast Mover' ? '#22d3ee' : '#f59e0b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MoversChart;
