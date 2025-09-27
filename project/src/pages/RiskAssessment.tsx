import React from 'react';
import { Shield, AlertTriangle, TrendingDown, Activity, Target, Zap } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';

const RiskAssessment = () => {
  const riskMetrics = [
    {
      title: 'Portfolio VaR',
      value: '$2.4M',
      change: '+5.2% WoW',
      trend: 'up' as const,
      subtitle: '95% confidence, 1-day',
      icon: Shield,
      color: 'bg-red-600'
    },
    {
      title: 'Stress Test Score',
      value: '8.7/10',
      change: '-0.3 MoM',
      trend: 'down' as const,
      subtitle: 'Regulatory compliance',
      icon: Target,
      color: 'bg-green-600'
    },
    {
      title: 'Credit Risk',
      value: '2.1%',
      change: '+0.1% MoM',
      trend: 'up' as const,
      subtitle: 'Default probability',
      icon: AlertTriangle,
      color: 'bg-orange-600'
    },
    {
      title: 'Liquidity Ratio',
      value: '15.8%',
      change: '-1.2% WoW',
      trend: 'down' as const,
      subtitle: 'Available liquidity',
      icon: Activity,
      color: 'bg-blue-600'
    }
  ];

  const riskData = [
    { name: 'Market Risk', value: 45, color: '#ef4444' },
    { name: 'Credit Risk', value: 25, color: '#f59e0b' },
    { name: 'Operational Risk', value: 20, color: '#3b82f6' },
    { name: 'Liquidity Risk', value: 10, color: '#10b981' }
  ];

  const scenarioData = [
    { name: 'Base Case', value: 100, color: '#10b981' },
    { name: 'Stress Case', value: -15, color: '#f59e0b' },
    { name: 'Severe Stress', value: -35, color: '#ef4444' }
  ];

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Risk Assessment
        </h1>
        <p className="text-slate-600">Comprehensive risk analysis and monitoring with AWS-powered analytics</p>
      </div>

      {/* Risk Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {riskMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Risk Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Chart
          title="Risk Distribution"
          data={riskData}
          type="bar"
        />
        <Chart
          title="Scenario Analysis"
          data={scenarioData}
          type="line"
        />
      </div>

      {/* Risk Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Risk Alerts</h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-4 h-4 text-red-500 mt-1" />
              <div>
                <p className="text-sm font-medium text-slate-900">High Volatility Alert</p>
                <p className="text-xs text-slate-600">Technology sector showing increased volatility</p>
                <p className="text-xs text-slate-500">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-4 h-4 text-orange-500 mt-1" />
              <div>
                <p className="text-sm font-medium text-slate-900">Concentration Risk</p>
                <p className="text-xs text-slate-600">Portfolio concentration exceeds threshold</p>
                <p className="text-xs text-slate-500">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="w-4 h-4 text-green-500 mt-1" />
              <div>
                <p className="text-sm font-medium text-slate-900">Compliance Check</p>
                <p className="text-xs text-slate-600">All regulatory requirements met</p>
                <p className="text-xs text-slate-500">6 hours ago</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Risk Models</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Monte Carlo VaR</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Historical Simulation</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Parametric VaR</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Stress Testing</span>
              <span className="text-sm font-medium text-orange-600">Running</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AWS Lambda Risk Processing</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Risk Calculation Functions</span>
              <span className="text-sm font-medium text-slate-900">23 Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Real-time Monitoring</span>
              <span className="text-sm font-medium text-green-600">Online</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Processing Speed</span>
              <span className="text-sm font-medium text-slate-900">1.8K/sec</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Model Accuracy</span>
              <span className="text-sm font-medium text-slate-900">98.7%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Limits */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Risk Limits & Utilization</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="36" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="36" stroke="#ef4444" strokeWidth="8" fill="none"
                  strokeDasharray={`${75 * 2.26} ${100 * 2.26}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-900">75%</span>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-900">VaR Limit</p>
            <p className="text-xs text-slate-600">$3.2M / $4.3M</p>
          </div>
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="36" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="36" stroke="#f59e0b" strokeWidth="8" fill="none"
                  strokeDasharray={`${60 * 2.26} ${100 * 2.26}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-900">60%</span>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-900">Credit Limit</p>
            <p className="text-xs text-slate-600">$1.8M / $3.0M</p>
          </div>
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="36" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="36" stroke="#10b981" strokeWidth="8" fill="none"
                  strokeDasharray={`${35 * 2.26} ${100 * 2.26}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-900">35%</span>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-900">Concentration</p>
            <p className="text-xs text-slate-600">$875K / $2.5M</p>
          </div>
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle cx="40" cy="40" r="36" stroke="#e2e8f0" strokeWidth="8" fill="none" />
                <circle cx="40" cy="40" r="36" stroke="#3b82f6" strokeWidth="8" fill="none"
                  strokeDasharray={`${45 * 2.26} ${100 * 2.26}`} />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-slate-900">45%</span>
              </div>
            </div>
            <p className="text-sm font-medium text-slate-900">Leverage</p>
            <p className="text-xs text-slate-600">2.25x / 5.0x</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskAssessment;