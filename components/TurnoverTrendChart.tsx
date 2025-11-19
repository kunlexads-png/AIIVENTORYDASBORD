import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_TURNOVER_HISTORY } from '../constants';

const TurnoverTrendChart: React.FC = () => {
  return (
    <div style={{ width: '100%', height: 300 }}>
      <h3 className="text-lg font-bold text-white mb-4 text-center">Turnover Rate Over Time</h3>
      <ResponsiveContainer>
        <LineChart
          data={MOCK_TURNOVER_HISTORY}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="month" stroke="#9ca3af" tick={{ fontSize: 12 }} />
          <YAxis stroke="#9ca3af" tick={{ fontSize: 12 }} domain={['dataMin - 0.5', 'dataMax + 0.5']} />
          <Tooltip
             contentStyle={{ backgroundColor: '#1e1e1e', borderColor: '#3c3c3c' }}
             cursor={{fill: 'rgba(100, 116, 139, 0.1)'}}
          />
          <Legend wrapperStyle={{ color: '#9ca3af' }} />
          <Line type="monotone" dataKey="turnoverRate" name="Turnover Rate" stroke="#22d3ee" strokeWidth={2} activeDot={{ r: 8 }} dot={{r: 4}} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TurnoverTrendChart;
