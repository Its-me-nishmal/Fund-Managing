
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Card from '../ui/Card';

interface ChartProps {
  type: 'bar' | 'pie' | 'line';
  data: any[];
  title: string;
}

const COLORS = ['#6366F1', '#06B6D4', '#F59E0B', '#22C55E', '#EF4444', '#8B5CF6'];

const ChartComponent: React.FC<ChartProps> = ({ type, data, title }) => {

  const renderChart = () => {
    switch (type) {
      case 'bar':
        return (
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
            <XAxis dataKey="name" stroke="currentColor" />
            <YAxis stroke="currentColor" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(31, 41, 55, 0.8)',
                borderColor: 'rgba(128,128,128,0.5)',
                color: '#fff',
                borderRadius: '0.5rem'
              }}
              cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
            />
            <Legend />
            <Bar dataKey="value" fill="#6366F1" />
          </BarChart>
        );
      case 'pie':
        return (
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                  backgroundColor: 'rgba(31, 41, 55, 0.8)',
                  borderColor: 'rgba(128,128,128,0.5)',
                  color: '#fff',
                  borderRadius: '0.5rem'
              }}
            />
            <Legend />
          </PieChart>
        );
      case 'line':
        return (
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.2)" />
            <XAxis dataKey="name" stroke="currentColor" />
            <YAxis stroke="currentColor" />
            <Tooltip
              contentStyle={{
                  backgroundColor: 'rgba(31, 41, 55, 0.8)',
                  borderColor: 'rgba(128,128,128,0.5)',
                  color: '#fff',
                  borderRadius: '0.5rem'
              }}
              cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}
            />
            <Legend />
            <Line type="monotone" dataKey="incoming" stroke="#22C55E" strokeWidth={2} />
            <Line type="monotone" dataKey="outgoing" stroke="#EF4444" strokeWidth={2} />
          </LineChart>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="animate-fadeIn transition-transform duration-300 hover:scale-[1.02]">
      <h3 className="text-lg font-bold font-heading mb-4 text-gray-800 dark:text-gray-100">{title}</h3>
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default ChartComponent;
