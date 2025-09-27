import React from 'react';
import { DivideIcon as LucideIcon, Activity } from 'lucide-react';

interface AWSServiceCardProps {
  title: string;
  service: string;
  status: 'healthy' | 'warning' | 'error';
  metrics: Array<{ label: string; value: string }>;
  icon: LucideIcon;
}

const AWSServiceCard: React.FC<AWSServiceCardProps> = ({
  title,
  service,
  status,
  metrics,
  icon: Icon
}) => {
  const statusColors = {
    healthy: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    error: 'bg-red-100 text-red-700 border-red-200'
  };

  const statusDots = {
    healthy: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500'
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-orange-100 rounded-lg">
            <Icon className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-sm text-slate-500">{service}</p>
          </div>
        </div>
        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border ${statusColors[status]}`}>
          <div className={`w-2 h-2 rounded-full ${statusDots[status]}`}></div>
          <span className="text-xs font-medium capitalize">{status}</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-slate-600">{metric.label}</span>
            <span className="text-sm font-medium text-slate-900">{metric.value}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <Activity className="w-3 h-3" />
          <span>Real-time monitoring active</span>
        </div>
      </div>
    </div>
  );
};

export default AWSServiceCard;