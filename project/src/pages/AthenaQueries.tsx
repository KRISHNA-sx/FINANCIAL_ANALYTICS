import React from 'react';
import { BarChart3, Clock, Database, Zap, Search, FileText, TrendingUp, Activity } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const AthenaQueries = () => {
  const athenaMetrics = [
    {
      title: 'Queries Today',
      value: '847',
      change: '+15% DoD',
      trend: 'up' as const,
      subtitle: 'Executed queries',
      icon: BarChart3,
      color: 'bg-indigo-600'
    },
    {
      title: 'Data Scanned',
      value: '1.8 TB',
      change: '+8% DoD',
      trend: 'up' as const,
      subtitle: 'Total data processed',
      icon: Database,
      color: 'bg-blue-600'
    },
    {
      title: 'Avg Query Time',
      value: '3.2s',
      change: '-12% WoW',
      trend: 'down' as const,
      subtitle: 'Execution duration',
      icon: Clock,
      color: 'bg-green-600'
    },
    {
      title: 'Success Rate',
      value: '98.5%',
      change: '+0.3% MoM',
      trend: 'up' as const,
      subtitle: 'Query reliability',
      icon: TrendingUp,
      color: 'bg-orange-600'
    }
  ];

  const recentQueries = [
    {
      id: 'query-001',
      name: 'Daily Market Summary',
      status: 'completed',
      duration: '2.4s',
      dataScanned: '234 MB',
      cost: '$0.0012',
      timestamp: '2 minutes ago'
    },
    {
      id: 'query-002',
      name: 'Risk Metrics Calculation',
      status: 'running',
      duration: '5.1s',
      dataScanned: '1.2 GB',
      cost: '$0.0061',
      timestamp: '5 minutes ago'
    },
    {
      id: 'query-003',
      name: 'Transaction Volume Analysis',
      status: 'completed',
      duration: '1.8s',
      dataScanned: '456 MB',
      cost: '$0.0023',
      timestamp: '8 minutes ago'
    },
    {
      id: 'query-004',
      name: 'Compliance Report Generation',
      status: 'failed',
      duration: '0.5s',
      dataScanned: '0 MB',
      cost: '$0.0000',
      timestamp: '12 minutes ago'
    },
    {
      id: 'query-005',
      name: 'Portfolio Performance',
      status: 'completed',
      duration: '4.2s',
      dataScanned: '890 MB',
      cost: '$0.0045',
      timestamp: '15 minutes ago'
    }
  ];

  const savedQueries = [
    {
      name: 'Market Data ETL',
      description: 'Extract and transform daily market data',
      lastRun: '2 hours ago',
      avgDuration: '3.4s',
      frequency: 'Daily'
    },
    {
      name: 'Risk Dashboard Metrics',
      description: 'Calculate VaR and risk metrics for dashboard',
      lastRun: '30 minutes ago',
      avgDuration: '2.1s',
      frequency: 'Hourly'
    },
    {
      name: 'Regulatory Reporting',
      description: 'Generate compliance reports for regulators',
      lastRun: '1 day ago',
      avgDuration: '8.7s',
      frequency: 'Weekly'
    },
    {
      name: 'Performance Analytics',
      description: 'Portfolio and trading performance analysis',
      lastRun: '4 hours ago',
      avgDuration: '5.2s',
      frequency: 'Daily'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'running': return 'text-blue-600 bg-blue-100';
      case 'failed': return 'text-red-600 bg-red-100';
      case 'queued': return 'text-orange-600 bg-orange-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Athena Queries
        </h1>
        <p className="text-slate-600">Interactive query service for analyzing data in S3 using standard SQL</p>
      </div>

      {/* Athena Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {athenaMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Query Interface */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Query Editor</h2>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded hover:bg-slate-200 transition-colors">
              Format
            </button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              Run Query
            </button>
          </div>
        </div>
        <div className="bg-slate-900 rounded-lg p-4 font-mono text-sm text-green-400">
          <div className="text-slate-500">-- Sample query for market analysis</div>
          <div className="text-blue-400">SELECT</div>
          <div className="ml-4">
            <span className="text-yellow-400">symbol</span>,<br />
            <span className="text-yellow-400">AVG</span>(<span className="text-yellow-400">price</span>) <span className="text-blue-400">AS</span> avg_price,<br />
            <span className="text-yellow-400">SUM</span>(<span className="text-yellow-400">volume</span>) <span className="text-blue-400">AS</span> total_volume
          </div>
          <div className="text-blue-400">FROM</div>
          <div className="ml-4 text-yellow-400">market_data</div>
          <div className="text-blue-400">WHERE</div>
          <div className="ml-4">
            <span className="text-yellow-400">date</span> = <span className="text-green-400">'2024-01-15'</span>
          </div>
          <div className="text-blue-400">GROUP BY</div>
          <div className="ml-4 text-yellow-400">symbol</div>
          <div className="text-blue-400">ORDER BY</div>
          <div className="ml-4 text-yellow-400">total_volume</div> <span className="text-blue-400">DESC</span>;
        </div>
      </div>

      {/* Recent Queries */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Query History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Query Name</th>
                <th className="text-left py-3 text-slate-600">Status</th>
                <th className="text-left py-3 text-slate-600">Duration</th>
                <th className="text-left py-3 text-slate-600">Data Scanned</th>
                <th className="text-left py-3 text-slate-600">Cost</th>
                <th className="text-left py-3 text-slate-600">Timestamp</th>
                <th className="text-left py-3 text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentQueries.map((query, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{query.name}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(query.status)}`}>
                      {query.status === 'running' && <Activity className="w-3 h-3 mr-1 animate-spin" />}
                      <span className="capitalize">{query.status}</span>
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{query.duration}</td>
                  <td className="py-3 text-slate-600">{query.dataScanned}</td>
                  <td className="py-3 text-slate-600">{query.cost}</td>
                  <td className="py-3 text-slate-600">{query.timestamp}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-xs">View</button>
                      <button className="text-slate-600 hover:text-slate-800 text-xs">Rerun</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Saved Queries & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Saved Queries</h2>
            <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded hover:bg-indigo-200 transition-colors">
              New Query
            </button>
          </div>
          <div className="space-y-4">
            {savedQueries.map((query, index) => (
              <div key={index} className="border border-slate-200 rounded-lg p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-medium text-slate-900">{query.name}</h3>
                  <span className="text-xs text-slate-500">{query.frequency}</span>
                </div>
                <p className="text-sm text-slate-600 mb-3">{query.description}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Last run: {query.lastRun}</span>
                  <span>Avg: {query.avgDuration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Performance & Cost</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Total Queries This Month</span>
              <span className="text-sm font-medium text-slate-900">12,847</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Data Scanned (MTD)</span>
              <span className="text-sm font-medium text-slate-900">45.2 TB</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Average Query Cost</span>
              <span className="text-sm font-medium text-slate-900">$0.0034</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Monthly Query Cost</span>
              <span className="text-sm font-medium text-green-600">$43.68</span>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Fastest Query</span>
                <span className="text-sm font-medium text-slate-900">0.8s</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Slowest Query</span>
                <span className="text-sm font-medium text-slate-900">45.2s</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AthenaQueries;