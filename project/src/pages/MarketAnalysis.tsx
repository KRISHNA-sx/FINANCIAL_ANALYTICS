import React from 'react';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, Globe } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';

const MarketAnalysis = () => {
  const marketMetrics = [
    {
      title: 'S&P 500 Index',
      value: '4,247.68',
      change: '+1.2% Today',
      trend: 'up' as const,
      subtitle: 'Real-time market data',
      icon: TrendingUp,
      color: 'bg-green-600'
    },
    {
      title: 'Market Volatility',
      value: '18.4%',
      change: '-2.1% WoW',
      trend: 'down' as const,
      subtitle: 'VIX Index',
      icon: Activity,
      color: 'bg-orange-600'
    },
    {
      title: 'Trading Volume',
      value: '$847B',
      change: '+15.3% DoD',
      trend: 'up' as const,
      subtitle: 'Daily volume',
      icon: BarChart3,
      color: 'bg-blue-600'
    },
    {
      title: 'Market Cap',
      value: '$42.1T',
      change: '+0.8% MoM',
      trend: 'up' as const,
      subtitle: 'Total market value',
      icon: DollarSign,
      color: 'bg-purple-600'
    }
  ];

  const sectorData = [
    { name: 'Technology', value: 28.5, color: '#3b82f6' },
    { name: 'Healthcare', value: 15.2, color: '#10b981' },
    { name: 'Financial', value: 12.8, color: '#f59e0b' },
    { name: 'Consumer', value: 11.4, color: '#ef4444' },
    { name: 'Energy', value: 8.9, color: '#8b5cf6' }
  ];

  const performanceData = [
    { name: 'Equities', value: 4200, color: '#3b82f6' },
    { name: 'Bonds', value: 2800, color: '#10b981' },
    { name: 'Commodities', value: 1900, color: '#f59e0b' }
  ];

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Market Analysis
        </h1>
        <p className="text-slate-600">Real-time market insights and analytics powered by AWS Lambda</p>
      </div>

      {/* Market Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {marketMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Chart
          title="Sector Performance"
          data={sectorData}
          type="bar"
        />
        <Chart
          title="Asset Class Performance"
          data={performanceData}
          type="line"
        />
      </div>

      {/* Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Market Insights</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-slate-900">Technology Sector Rally</p>
                <p className="text-xs text-slate-600">AI and cloud computing stocks showing strong momentum</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-slate-900">Federal Reserve Policy</p>
                <p className="text-xs text-slate-600">Interest rate decisions impacting bond markets</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-slate-900">Global Economic Indicators</p>
                <p className="text-xs text-slate-600">GDP growth rates affecting international markets</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AWS Lambda Processing</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Market Data Functions</span>
              <span className="text-sm font-medium text-slate-900">47 Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Real-time Processing</span>
              <span className="text-sm font-medium text-green-600">Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Data Ingestion Rate</span>
              <span className="text-sm font-medium text-slate-900">2.4K/sec</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Processing Latency</span>
              <span className="text-sm font-medium text-slate-900">145ms avg</span>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Data Feed */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Real-time Market Feed</h2>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-slate-600">Live</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 text-slate-600">Symbol</th>
                <th className="text-left py-2 text-slate-600">Price</th>
                <th className="text-left py-2 text-slate-600">Change</th>
                <th className="text-left py-2 text-slate-600">Volume</th>
                <th className="text-left py-2 text-slate-600">Market Cap</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="py-2 font-medium">AAPL</td>
                <td className="py-2">$175.43</td>
                <td className="py-2 text-green-600">+2.1%</td>
                <td className="py-2">45.2M</td>
                <td className="py-2">$2.8T</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-2 font-medium">MSFT</td>
                <td className="py-2">$378.85</td>
                <td className="py-2 text-green-600">+1.8%</td>
                <td className="py-2">32.1M</td>
                <td className="py-2">$2.8T</td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="py-2 font-medium">GOOGL</td>
                <td className="py-2">$138.21</td>
                <td className="py-2 text-red-600">-0.5%</td>
                <td className="py-2">28.7M</td>
                <td className="py-2">$1.7T</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MarketAnalysis;