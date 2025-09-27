import React from 'react';
import { Database, GitBranch, Clock, CheckCircle, AlertCircle, Play, Pause } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const DataPipelines = () => {
  const pipelineMetrics = [
    {
      title: 'Active Pipelines',
      value: '47',
      change: '+3 This Week',
      trend: 'up' as const,
      subtitle: 'Currently running',
      icon: Database,
      color: 'bg-blue-600'
    },
    {
      title: 'Data Processed',
      value: '2.4 TB',
      change: '+12% MoM',
      trend: 'up' as const,
      subtitle: 'Last 24 hours',
      icon: GitBranch,
      color: 'bg-green-600'
    },
    {
      title: 'Avg Processing Time',
      value: '3.2 min',
      change: '-15% WoW',
      trend: 'down' as const,
      subtitle: 'End-to-end latency',
      icon: Clock,
      color: 'bg-purple-600'
    },
    {
      title: 'Success Rate',
      value: '99.7%',
      change: '+0.2% MoM',
      trend: 'up' as const,
      subtitle: 'Pipeline reliability',
      icon: CheckCircle,
      color: 'bg-orange-600'
    }
  ];

  const pipelines = [
    {
      name: 'Market Data Ingestion',
      status: 'running',
      lastRun: '2 minutes ago',
      nextRun: 'In 3 minutes',
      processed: '847 MB',
      success: '100%'
    },
    {
      name: 'Risk Calculation Pipeline',
      status: 'running',
      lastRun: '5 minutes ago',
      nextRun: 'In 10 minutes',
      processed: '1.2 GB',
      success: '99.8%'
    },
    {
      name: 'Compliance Data Sync',
      status: 'completed',
      lastRun: '1 hour ago',
      nextRun: 'In 23 hours',
      processed: '234 MB',
      success: '100%'
    },
    {
      name: 'Transaction Processing',
      status: 'running',
      lastRun: '30 seconds ago',
      nextRun: 'Continuous',
      processed: '3.4 GB',
      success: '99.9%'
    },
    {
      name: 'Analytics Aggregation',
      status: 'warning',
      lastRun: '15 minutes ago',
      nextRun: 'In 45 minutes',
      processed: '567 MB',
      success: '98.2%'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-green-600 bg-green-100';
      case 'completed': return 'text-blue-600 bg-blue-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Play className="w-3 h-3" />;
      case 'completed': return <CheckCircle className="w-3 h-3" />;
      case 'warning': return <AlertCircle className="w-3 h-3" />;
      case 'error': return <AlertCircle className="w-3 h-3" />;
      default: return <Pause className="w-3 h-3" />;
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Data Pipelines
        </h1>
        <p className="text-slate-600">Event-driven data processing pipelines powered by AWS services</p>
      </div>

      {/* Pipeline Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {pipelineMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Pipeline Architecture */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Event-Driven Architecture</h2>
        <div className="flex items-center justify-between overflow-x-auto pb-4">
          <div className="flex items-center space-x-8 min-w-max">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                <Database className="w-8 h-8 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">Data Sources</p>
              <p className="text-xs text-slate-600">Market APIs</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-px bg-slate-300"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full mx-1"></div>
              <div className="w-8 h-px bg-slate-300"></div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center mb-2">
                <GitBranch className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">EventBridge</p>
              <p className="text-xs text-slate-600">Event Routing</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-px bg-slate-300"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full mx-1"></div>
              <div className="w-8 h-px bg-slate-300"></div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                <Play className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">Lambda</p>
              <p className="text-xs text-slate-600">Processing</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-px bg-slate-300"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full mx-1"></div>
              <div className="w-8 h-px bg-slate-300"></div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                <Database className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">S3 Storage</p>
              <p className="text-xs text-slate-600">Data Lake</p>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-px bg-slate-300"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full mx-1"></div>
              <div className="w-8 h-px bg-slate-300"></div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-lg flex items-center justify-center mb-2">
                <CheckCircle className="w-8 h-8 text-indigo-600" />
              </div>
              <p className="text-sm font-medium text-slate-900">Athena</p>
              <p className="text-xs text-slate-600">Analytics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Active Pipelines */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Active Pipelines</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Create Pipeline
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Pipeline Name</th>
                <th className="text-left py-3 text-slate-600">Status</th>
                <th className="text-left py-3 text-slate-600">Last Run</th>
                <th className="text-left py-3 text-slate-600">Next Run</th>
                <th className="text-left py-3 text-slate-600">Data Processed</th>
                <th className="text-left py-3 text-slate-600">Success Rate</th>
                <th className="text-left py-3 text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pipelines.map((pipeline, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{pipeline.name}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(pipeline.status)}`}>
                      {getStatusIcon(pipeline.status)}
                      <span className="capitalize">{pipeline.status}</span>
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{pipeline.lastRun}</td>
                  <td className="py-3 text-slate-600">{pipeline.nextRun}</td>
                  <td className="py-3 text-slate-600">{pipeline.processed}</td>
                  <td className="py-3 text-slate-600">{pipeline.success}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-xs">View</button>
                      <button className="text-slate-600 hover:text-slate-800 text-xs">Edit</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pipeline Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Performance Metrics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Average Throughput</span>
              <span className="text-sm font-medium text-slate-900">2.4 GB/hour</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Peak Throughput</span>
              <span className="text-sm font-medium text-slate-900">8.7 GB/hour</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Error Rate</span>
              <span className="text-sm font-medium text-red-600">0.3%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Retry Rate</span>
              <span className="text-sm font-medium text-orange-600">1.2%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AWS Resource Usage</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Lambda Invocations</span>
              <span className="text-sm font-medium text-slate-900">1.2M/day</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">S3 Storage Used</span>
              <span className="text-sm font-medium text-slate-900">847 GB</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">EventBridge Events</span>
              <span className="text-sm font-medium text-slate-900">2.8K/min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Athena Queries</span>
              <span className="text-sm font-medium text-slate-900">847/day</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataPipelines;