
import React, { useMemo } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { Product } from '../types';

interface DemandForecastChartProps {
  data: Product[];
}

const DemandForecastChart: React.FC<DemandForecastChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    const aggregated = new Map<string, { week: string; sales: number; predictedSales: number | null; range: [number, number] | null }>();

    data.forEach(product => {
      product.salesHistory.forEach(({ week, sales }) => {
        if (!aggregated.has(week)) {
          aggregated.set(week, { week, sales: 0, predictedSales: null, range: null });
        }
        const current = aggregated.get(week)!;
        current.sales += sales;
      });

      product.demandForecast.forEach(({ week, predictedSales, range }) => {
        if (!aggregated.has(week)) {
          aggregated.set(week, { week, sales: 0, predictedSales: 0, range: [0, 0] });
        }
        const current = aggregated.get(week)!;
        if (current.predictedSales === null) current.predictedSales = 0;
        if (current.range === null) current.range = [0, 0];
        
        current.predictedSales += predictedSales;
        current.range[0] += range[0];
        current.range[1] += range[1];
      });
    });

    const sortedData = Array.from(aggregated.values()).sort((a, b) => {
      const numA = parseInt(a.week.substring(1));
      const numB = parseInt(b.week.substring(1));
      return numA - numB;
    });

    // To connect the last historical point with the first forecast point
    if (sortedData.length > 1) {
        for(let i = 0; i < sortedData.length - 1; i++) {
            if (sortedData[i].sales !== 0 && sortedData[i+1].predictedSales !== null) {
                sortedData[i+1].sales = sortedData[i].sales;
                break; // connect only the first one
            }
        }
    }

    return sortedData;
  }, [data]);

  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <ComposedChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="week" stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1e1e1e', 
              borderColor: '#3c3c3c',
              color: '#e5e7eb'
            }}
            cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
          />
          <Legend wrapperStyle={{ color: '#9ca3af', paddingTop: '15px' }} />
          <Area type="monotone" dataKey="range" fill="#f59e0b" stroke="#f59e0b" fillOpacity={0.2} strokeOpacity={0} name="Forecast Range" />
          <Line type="monotone" dataKey="sales" stroke="#38bdf8" strokeWidth={2} name="Actual Sales" dot={{ r: 4 }} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="predictedSales" stroke="#f59e0b" strokeWidth={2} name="Predicted Sales" strokeDasharray="5 5" dot={{ r: 4 }} activeDot={{ r: 6 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DemandForecastChart;
