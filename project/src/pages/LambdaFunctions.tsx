import React from 'react';
import { Zap, Clock, Activity, AlertCircle, CheckCircle, Code, Server } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const LambdaFunctions = () => {
  const lambdaMetrics = [
    {
      title: 'Active Functions',
      value: '47',
      change: '+5 This Month',
      trend: 'up' as const,
      subtitle: 'Currently deployed',
      icon: Zap,
      color: 'bg-orange-600'
    },
    {
      title: 'Total Invocations',
      value: '1.2M',
      change: '+18% MoM',
      trend: 'up' as const,
      subtitle: 'Last 24 hours',
      icon: Activity,
      color: 'bg-blue-600'
    },
    {
      title: 'Avg Duration',
      value: '145ms',
      change: '-12% WoW',
      trend: 'down' as const,
      subtitle: 'Execution time',
      icon: Clock,
      color: 'bg-green-600'
    },
    {
      title: 'Error Rate',
      value: '0.1%',
      change: '-0.05% MoM',
      trend: 'down' as const,
      subtitle: 'Function reliability',
      icon: CheckCircle,
      color: 'bg-purple-600'
    }
  ];

  const functions = [
    {
      name: 'market-data-processor',
      runtime: 'Python 3.9',
      memory: '512 MB',
      timeout: '30s',
      invocations: '245K',
      duration: '120ms',
      errors: '0.05%',
      status: 'healthy'
    },
    {
      name: 'risk-calculator',
      runtime: 'Node.js 18',
      memory: '1024 MB',
      timeout: '60s',
      invocations: '89K',
      duration: '340ms',
      errors: '0.12%',
      status: 'healthy'
    },
    {
      name: 'transaction-validator',
      runtime: 'Python 3.9',
      memory: '256 MB',
      timeout: '15s',
      invocations: '567K',
      duration: '85ms',
      errors: '0.08%',
      status: 'healthy'
    },
    {
      name: 'compliance-checker',
      runtime: 'Java 11',
      memory: '2048 MB',
      timeout: '120s',
      invocations: '12K',
      duration: '890ms',
      errors: '0.25%',
      status: 'warning'
    },
    {
      name: 'analytics-aggregator',
      runtime: 'Python 3.9',
      memory: '1024 MB',
      timeout: '45s',
      invocations: '156K',
      duration: '210ms',
      errors: '0.15%',
      status: 'healthy'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Lambda Functions
        </h1>
        <p className="text-slate-600">Serverless compute functions for real-time financial processing</p>
      </div>

      {/* Lambda Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {lambdaMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Function Architecture */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Serverless Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Event-Driven</h3>
            <p className="text-sm text-slate-600">Functions triggered by market events, API calls, and scheduled tasks</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Auto-Scaling</h3>
            <p className="text-sm text-slate-600">Automatically scales from zero to thousands of concurrent executions</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Server className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Cost-Effective</h3>
            <p className="text-sm text-slate-600">Pay only for compute time consumed, no idle server costs</p>
          </div>
        </div>
      </div>

      {/* Function List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Function Inventory</h2>
          <button className="px-4 py-2 bg-orange-600 text-white rounded-lg text-sm font-medium hover:bg-orange-700 transition-colors">
            Deploy Function
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Function Name</th>
                <th className="text-left py-3 text-slate-600">Runtime</th>
                <th className="text-left py-3 text-slate-600">Memory</th>
                <th className="text-left py-3 text-slate-600">Timeout</th>
                <th className="text-left py-3 text-slate-600">Invocations</th>
                <th className="text-left py-3 text-slate-600">Avg Duration</th>
                <th className="text-left py-3 text-slate-600">Error Rate</th>
                <th className="text-left py-3 text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {functions.map((func, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{func.name}</td>
                  <td className="py-3 text-slate-600">{func.runtime}</td>
                  <td className="py-3 text-slate-600">{func.memory}</td>
                  <td className="py-3 text-slate-600">{func.timeout}</td>
                  <td className="py-3 text-slate-600">{func.invocations}</td>
                  <td className="py-3 text-slate-600">{func.duration}</td>
                  <td className="py-3 text-slate-600">{func.errors}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(func.status)}`}>
                      {func.status === 'healthy' && <CheckCircle className="w-3 h-3 mr-1" />}
                      {func.status === 'warning' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {func.status === 'error' && <AlertCircle className="w-3 h-3 mr-1" />}
                      <span className="capitalize">{func.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Performance & Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Performance Insights</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Cold Start Rate</span>
              <span className="text-sm font-medium text-slate-900">2.3%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Avg Cold Start Duration</span>
              <span className="text-sm font-medium text-slate-900">1.2s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Memory Utilization</span>
              <span className="text-sm font-medium text-slate-900">67%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Concurrent Executions</span>
              <span className="text-sm font-medium text-slate-900">847</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Throttled Invocations</span>
              <span className="text-sm font-medium text-red-600">12</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Cost Analysis</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Monthly Compute Cost</span>
              <span className="text-sm font-medium text-slate-900">$247.83</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Request Charges</span>
              <span className="text-sm font-medium text-slate-900">$18.45</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Data Transfer</span>
              <span className="text-sm font-medium text-slate-900">$12.67</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Monthly Cost</span>
              <span className="text-sm font-medium text-green-600">$278.95</span>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-900">Cost per Million Invocations</span>
                <span className="text-sm font-medium text-slate-900">$0.23</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LambdaFunctions;