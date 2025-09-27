import React from 'react';
import { DollarSign, TrendingUp, TrendingDown, Activity, CreditCard, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';

const Transactions = () => {
  const transactionMetrics = [
    {
      title: 'Daily Volume',
      value: '$847M',
      change: '+12% DoD',
      trend: 'up' as const,
      subtitle: 'Transaction volume',
      icon: DollarSign,
      color: 'bg-green-600'
    },
    {
      title: 'Transaction Count',
      value: '156K',
      change: '+8.5% DoD',
      trend: 'up' as const,
      subtitle: 'Total transactions',
      icon: Activity,
      color: 'bg-blue-600'
    },
    {
      title: 'Success Rate',
      value: '99.8%',
      change: '+0.1% WoW',
      trend: 'up' as const,
      subtitle: 'Processing success',
      icon: TrendingUp,
      color: 'bg-purple-600'
    },
    {
      title: 'Avg Processing Time',
      value: '145ms',
      change: '-8% WoW',
      trend: 'down' as const,
      subtitle: 'Transaction latency',
      icon: CreditCard,
      color: 'bg-orange-600'
    }
  ];

  const volumeData = [
    { name: 'Equities', value: 450, color: '#3b82f6' },
    { name: 'Fixed Income', value: 280, color: '#10b981' },
    { name: 'Derivatives', value: 117, color: '#f59e0b' }
  ];

  const typeData = [
    { name: 'Buy Orders', value: 78, color: '#10b981' },
    { name: 'Sell Orders', value: 65, color: '#ef4444' },
    { name: 'Transfers', value: 13, color: '#3b82f6' }
  ];

  const recentTransactions = [
    {
      id: 'TXN-001847',
      type: 'Buy',
      symbol: 'AAPL',
      quantity: '1,000',
      price: '$175.43',
      value: '$175,430',
      status: 'completed',
      timestamp: '2 minutes ago'
    },
    {
      id: 'TXN-001846',
      type: 'Sell',
      symbol: 'MSFT',
      quantity: '500',
      price: '$378.85',
      value: '$189,425',
      status: 'completed',
      timestamp: '5 minutes ago'
    },
    {
      id: 'TXN-001845',
      type: 'Buy',
      symbol: 'GOOGL',
      quantity: '250',
      price: '$138.21',
      value: '$34,553',
      status: 'pending',
      timestamp: '8 minutes ago'
    },
    {
      id: 'TXN-001844',
      type: 'Transfer',
      symbol: 'Cash',
      quantity: '1',
      price: '$50,000',
      value: '$50,000',
      status: 'completed',
      timestamp: '12 minutes ago'
    },
    {
      id: 'TXN-001843',
      type: 'Sell',
      symbol: 'TSLA',
      quantity: '100',
      price: '$248.67',
      value: '$24,867',
      status: 'failed',
      timestamp: '15 minutes ago'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-orange-600 bg-orange-100';
      case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Buy': return <ArrowUpRight className="w-4 h-4 text-green-600" />;
      case 'Sell': return <ArrowDownRight className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-blue-600" />;
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Transactions
        </h1>
        <p className="text-slate-600">Real-time transaction processing and monitoring with AWS Lambda</p>
      </div>

      {/* Transaction Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {transactionMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Transaction Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Chart
          title="Transaction Volume by Asset Class"
          data={volumeData}
          type="bar"
        />
        <Chart
          title="Transaction Types Distribution"
          data={typeData}
          type="line"
        />
      </div>

      {/* Real-time Transaction Feed */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <h2 className="text-lg font-semibold text-slate-900">Real-time Transaction Feed</h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Live</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded hover:bg-slate-200 transition-colors">
              Filter
            </button>
            <button className="px-3 py-1 text-sm bg-slate-100 text-slate-700 rounded hover:bg-slate-200 transition-colors">
              Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Transaction ID</th>
                <th className="text-left py-3 text-slate-600">Type</th>
                <th className="text-left py-3 text-slate-600">Symbol</th>
                <th className="text-left py-3 text-slate-600">Quantity</th>
                <th className="text-left py-3 text-slate-600">Price</th>
                <th className="text-left py-3 text-slate-600">Total Value</th>
                <th className="text-left py-3 text-slate-600">Status</th>
                <th className="text-left py-3 text-slate-600">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((transaction, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{transaction.id}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(transaction.type)}
                      <span>{transaction.type}</span>
                    </div>
                  </td>
                  <td className="py-3 font-medium text-slate-900">{transaction.symbol}</td>
                  <td className="py-3 text-slate-600">{transaction.quantity}</td>
                  <td className="py-3 text-slate-600">{transaction.price}</td>
                  <td className="py-3 font-medium text-slate-900">{transaction.value}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                      <span className="capitalize">{transaction.status}</span>
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{transaction.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Processing Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Processing Pipeline Status</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Order Validation</span>
              </div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Risk Assessment</span>
              </div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Market Execution</span>
              </div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Settlement</span>
              </div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-slate-600">Reporting</span>
              </div>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AWS Lambda Processing</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Transaction Functions</span>
              <span className="text-sm font-medium text-slate-900">12 Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Invocations/minute</span>
              <span className="text-sm font-medium text-slate-900">2.8K</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Average Duration</span>
              <span className="text-sm font-medium text-slate-900">145ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Error Rate</span>
              <span className="text-sm font-medium text-green-600">0.2%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Processing Cost</span>
              <span className="text-sm font-medium text-slate-900">$0.0023/txn</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transactions;