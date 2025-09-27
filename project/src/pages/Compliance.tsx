import React from 'react';
import { Shield, FileText, AlertTriangle, CheckCircle, Clock, Users, Lock, Activity } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const Compliance = () => {
  const complianceMetrics = [
    {
      title: 'Compliance Score',
      value: '98.7%',
      change: '+0.3% MoM',
      trend: 'up' as const,
      subtitle: 'Overall compliance',
      icon: Shield,
      color: 'bg-green-600'
    },
    {
      title: 'Active Policies',
      value: '47',
      change: '+2 This Month',
      trend: 'up' as const,
      subtitle: 'Regulatory policies',
      icon: FileText,
      color: 'bg-blue-600'
    },
    {
      title: 'Violations',
      value: '3',
      change: '-2 This Week',
      trend: 'down' as const,
      subtitle: 'Policy violations',
      icon: AlertTriangle,
      color: 'bg-red-600'
    },
    {
      title: 'Audit Readiness',
      value: '94%',
      change: '+1% WoW',
      trend: 'up' as const,
      subtitle: 'Documentation complete',
      icon: CheckCircle,
      color: 'bg-purple-600'
    }
  ];

  const regulations = [
    {
      name: 'SOX Compliance',
      status: 'compliant',
      lastAudit: '2024-01-10',
      nextReview: '2024-04-10',
      coverage: '100%',
      violations: 0
    },
    {
      name: 'GDPR',
      status: 'compliant',
      lastAudit: '2024-01-05',
      nextReview: '2024-07-05',
      coverage: '98%',
      violations: 1
    },
    {
      name: 'PCI DSS',
      status: 'warning',
      lastAudit: '2023-12-15',
      nextReview: '2024-03-15',
      coverage: '95%',
      violations: 2
    },
    {
      name: 'BASEL III',
      status: 'compliant',
      lastAudit: '2024-01-08',
      nextReview: '2024-04-08',
      coverage: '100%',
      violations: 0
    },
    {
      name: 'MiFID II',
      status: 'compliant',
      lastAudit: '2024-01-12',
      nextReview: '2024-04-12',
      coverage: '99%',
      violations: 0
    }
  ];

  const auditTrail = [
    {
      id: 'AUD-001',
      action: 'Policy Update',
      user: 'compliance.admin',
      resource: 'Risk Management Policy',
      timestamp: '2024-01-15 14:30:22',
      status: 'success'
    },
    {
      id: 'AUD-002',
      action: 'Access Granted',
      user: 'john.doe',
      resource: 'Trading Dashboard',
      timestamp: '2024-01-15 14:25:18',
      status: 'success'
    },
    {
      id: 'AUD-003',
      action: 'Data Export',
      user: 'jane.smith',
      resource: 'Customer Data',
      timestamp: '2024-01-15 14:20:45',
      status: 'flagged'
    },
    {
      id: 'AUD-004',
      action: 'Login Attempt',
      user: 'unknown.user',
      resource: 'Admin Panel',
      timestamp: '2024-01-15 14:15:33',
      status: 'blocked'
    },
    {
      id: 'AUD-005',
      action: 'Report Generated',
      user: 'system.auto',
      resource: 'Compliance Report',
      timestamp: '2024-01-15 14:10:12',
      status: 'success'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'violation': return 'text-red-600 bg-red-100';
      case 'success': return 'text-green-600 bg-green-100';
      case 'flagged': return 'text-orange-600 bg-orange-100';
      case 'blocked': return 'text-red-600 bg-red-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
      case 'success':
        return <CheckCircle className="w-3 h-3" />;
      case 'warning':
      case 'flagged':
        return <AlertTriangle className="w-3 h-3" />;
      case 'violation':
      case 'blocked':
        return <AlertTriangle className="w-3 h-3" />;
      default:
        return <Clock className="w-3 h-3" />;
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          Compliance
        </h1>
        <p className="text-slate-600">Regulatory compliance monitoring and audit trail management</p>
      </div>

      {/* Compliance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {complianceMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Compliance Framework */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Compliance Framework</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Data Protection</h3>
            <p className="text-sm text-slate-600">GDPR, CCPA compliance for customer data protection</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Financial Reporting</h3>
            <p className="text-sm text-slate-600">SOX, BASEL III compliance for financial transparency</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Security Standards</h3>
            <p className="text-sm text-slate-600">PCI DSS, ISO 27001 for information security</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Market Conduct</h3>
            <p className="text-sm text-slate-600">MiFID II, FINRA rules for trading compliance</p>
          </div>
        </div>
      </div>

      {/* Regulatory Status */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Regulatory Status</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Regulation</th>
                <th className="text-left py-3 text-slate-600">Status</th>
                <th className="text-left py-3 text-slate-600">Last Audit</th>
                <th className="text-left py-3 text-slate-600">Next Review</th>
                <th className="text-left py-3 text-slate-600">Coverage</th>
                <th className="text-left py-3 text-slate-600">Violations</th>
                <th className="text-left py-3 text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {regulations.map((regulation, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{regulation.name}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(regulation.status)}`}>
                      {getStatusIcon(regulation.status)}
                      <span className="capitalize">{regulation.status}</span>
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{regulation.lastAudit}</td>
                  <td className="py-3 text-slate-600">{regulation.nextReview}</td>
                  <td className="py-3 text-slate-600">{regulation.coverage}</td>
                  <td className="py-3">
                    <span className={regulation.violations === 0 ? 'text-green-600' : 'text-red-600'}>
                      {regulation.violations}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-xs">Review</button>
                      <button className="text-slate-600 hover:text-slate-800 text-xs">Report</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Trail & AWS Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Audit Trail</h2>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-slate-600">Real-time</span>
            </div>
          </div>
          <div className="space-y-3">
            {auditTrail.map((entry, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className={`p-1 rounded-full ${getStatusColor(entry.status)}`}>
                  {getStatusIcon(entry.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-900">{entry.action}</p>
                    <span className="text-xs text-slate-500">{entry.timestamp}</span>
                  </div>
                  <p className="text-xs text-slate-600">User: {entry.user}</p>
                  <p className="text-xs text-slate-600">Resource: {entry.resource}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">AWS Compliance Monitoring</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">CloudTrail Logging</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Config Rules</span>
              <span className="text-sm font-medium text-slate-900">47 Active</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">GuardDuty Findings</span>
              <span className="text-sm font-medium text-green-600">0 Critical</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Security Hub Score</span>
              <span className="text-sm font-medium text-slate-900">94.7%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Trusted Advisor</span>
              <span className="text-sm font-medium text-green-600">All Checks Pass</span>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Lambda Compliance Functions</span>
                <span className="text-sm font-medium text-slate-900">8 Active</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-600">Automated Reports</span>
                <span className="text-sm font-medium text-slate-900">Daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Compliance;