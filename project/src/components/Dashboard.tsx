import React from 'react';
import MetricCard from './MetricCard';
import Chart from './Chart';
import AWSServiceCard from './AWSServiceCard';
import { 
  DollarSign, 
  Database, 
  Clock, 
  Zap,
  Cloud,
  BarChart3,
  Cpu,
  Server
} from 'lucide-react';

const Dashboard = () => {
  const metrics = [
    {
      title: 'Total Processing Cost',
      value: '$1,245.32',
      change: '-5.3% MoM',
      trend: 'down' as const,
      subtitle: 'Month-to-date',
      icon: DollarSign,
      color: 'bg-green-600'
    },
    {
      title: 'Data Processed',
      value: '2.4 TB',
      change: '+12% MoM',
      trend: 'up' as const,
      subtitle: 'Month-to-date',
      icon: Database,
      color: 'bg-blue-600'
    },
    {
      title: 'Query Latency',
      value: '217 ms',
      change: '-15% MoM',
      trend: 'down' as const,
      subtitle: 'Average response time',
      icon: Clock,
      color: 'bg-purple-600'
    },
    {
      title: 'API Requests',
      value: '3.8M',
      change: '+8.2% WoW',
      trend: 'up' as const,
      subtitle: 'Last 7 days',
      icon: Zap,
      color: 'bg-orange-600'
    }
  ];

  const marketData = [
    { name: 'S&P 500', value: 4150, color: '#3b82f6' },
    { name: 'Nasdaq', value: 12800, color: '#10b981' },
    { name: 'Dow Jones', value: 33500, color: '#f59e0b' }
  ];

  const tradingData = [
    { name: 'Equities', value: 15, color: '#3b82f6' },
    { name: 'Bonds', value: 8, color: '#10b981' },
    { name: 'Derivatives', value: 12, color: '#f59e0b' }
  ];

  const awsServices = [
    {
      title: 'Lambda Functions',
      service: 'AWS Lambda',
      status: 'healthy' as const,
      icon: Zap,
      metrics: [
        { label: 'Active Functions', value: '47' },
        { label: 'Invocations/min', value: '1.2K' },
        { label: 'Error Rate', value: '0.1%' },
        { label: 'Duration Avg', value: '145ms' }
      ]
    },
    {
      title: 'Data Storage',
      service: 'Amazon S3',
      status: 'healthy' as const,
      icon: Cloud,
      metrics: [
        { label: 'Total Objects', value: '2.4M' },
        { label: 'Storage Used', value: '847 GB' },
        { label: 'Requests/hour', value: '15.2K' },
        { label: 'Transfer Rate', value: '99.9%' }
      ]
    },
    {
      title: 'Query Engine',
      service: 'Amazon Athena',
      status: 'warning' as const,
      icon: BarChart3,
      metrics: [
        { label: 'Queries Today', value: '847' },
        { label: 'Data Scanned', value: '1.8 TB' },
        { label: 'Avg Query Time', value: '3.2s' },
        { label: 'Success Rate', value: '98.5%' }
      ]
    },
    {
      title: 'Event Processing',
      service: 'AWS EventBridge',
      status: 'healthy' as const,
      icon: Server,
      metrics: [
        { label: 'Events/minute', value: '2.8K' },
        { label: 'Rules Active', value: '23' },
        { label: 'Success Rate', value: '99.2%' },
        { label: 'Latency P95', value: '45ms' }
      ]
    }
  ];

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Financial Analytics Dashboard
        </h1>
        <p className="text-slate-600">Real-time serverless analytics powered by AWS</p>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Chart
          title="Market Performance"
          data={marketData}
          type="line"
        />
        <Chart
          title="Trading Volume"
          data={tradingData}
          type="bar"
        />
      </div>
      
      {/* AWS Services Monitoring */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">AWS Services Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {awsServices.map((service, index) => (
            <AWSServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
      
      {/* Real-time Processing Pipeline */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">
          Event-Driven Processing Pipeline
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Data Ingestion</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Lambda Processing</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Athena Analytics</span>
            </div>
            <div className="w-8 h-px bg-slate-300"></div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Real-time Output</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-500">Pipeline Status</p>
            <p className="text-lg font-semibold text-green-600">Active</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;