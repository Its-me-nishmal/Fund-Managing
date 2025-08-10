
import React from 'react';
import Card from '../ui/Card';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => {
  return (
    <Card className="animate-fadeIn transition-transform duration-300 hover:scale-[1.05] hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-2xl font-bold font-mono text-gray-800 dark:text-gray-100">{value}</p>
        </div>
        <div className="p-3 rounded-full" style={{ backgroundColor: `${color}33`, color }}>
          {icon}
        </div>
      </div>
    </Card>
  );
};

export default StatCard;
