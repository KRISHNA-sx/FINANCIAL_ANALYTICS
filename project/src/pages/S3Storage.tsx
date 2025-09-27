import React from 'react';
import { Cloud, HardDrive, Shield, Zap, Database, Archive, FileText, BarChart3 } from 'lucide-react';
import MetricCard from '../components/MetricCard';

const S3Storage = () => {
  const storageMetrics = [
    {
      title: 'Total Storage',
      value: '847 GB',
      change: '+12% MoM',
      trend: 'up' as const,
      subtitle: 'Across all buckets',
      icon: HardDrive,
      color: 'bg-blue-600'
    },
    {
      title: 'Objects Stored',
      value: '2.4M',
      change: '+8.5% MoM',
      trend: 'up' as const,
      subtitle: 'Total object count',
      icon: Database,
      color: 'bg-green-600'
    },
    {
      title: 'Monthly Requests',
      value: '15.2K',
      change: '+22% MoM',
      trend: 'up' as const,
      subtitle: 'GET/PUT requests',
      icon: Zap,
      color: 'bg-orange-600'
    },
    {
      title: 'Transfer Rate',
      value: '99.9%',
      change: '+0.1% MoM',
      trend: 'up' as const,
      subtitle: 'Data durability',
      icon: Shield,
      color: 'bg-purple-600'
    }
  ];

  const buckets = [
    {
      name: 'financecloud-market-data',
      size: '234 GB',
      objects: '847K',
      storageClass: 'Standard',
      encryption: 'AES-256',
      versioning: 'Enabled',
      lastModified: '2 hours ago'
    },
    {
      name: 'financecloud-analytics',
      size: '156 GB',
      objects: '423K',
      storageClass: 'Standard-IA',
      encryption: 'KMS',
      versioning: 'Enabled',
      lastModified: '5 minutes ago'
    },
    {
      name: 'financecloud-backups',
      size: '312 GB',
      objects: '89K',
      storageClass: 'Glacier',
      encryption: 'AES-256',
      versioning: 'Enabled',
      lastModified: '1 day ago'
    },
    {
      name: 'financecloud-logs',
      size: '89 GB',
      objects: '1.2M',
      storageClass: 'Standard',
      encryption: 'KMS',
      versioning: 'Disabled',
      lastModified: '15 minutes ago'
    },
    {
      name: 'financecloud-compliance',
      size: '56 GB',
      objects: '234K',
      storageClass: 'Standard-IA',
      encryption: 'KMS',
      versioning: 'Enabled',
      lastModified: '3 hours ago'
    }
  ];

  const getStorageClassColor = (storageClass: string) => {
    switch (storageClass) {
      case 'Standard': return 'bg-blue-100 text-blue-700';
      case 'Standard-IA': return 'bg-green-100 text-green-700';
      case 'Glacier': return 'bg-purple-100 text-purple-700';
      case 'Deep Archive': return 'bg-indigo-100 text-indigo-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="flex-1 bg-slate-50 p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">
          S3 Storage
        </h1>
        <p className="text-slate-600">Scalable object storage for financial data lake infrastructure</p>
      </div>

      {/* Storage Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {storageMetrics.map((metric, index) => (
          <MetricCard key={index} {...metric} />
        ))}
      </div>

      {/* Storage Architecture */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <h2 className="text-lg font-semibold text-slate-900 mb-6">Data Lake Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Raw Data</h3>
            <p className="text-sm text-slate-600">Market feeds, transactions, and real-time data streams</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Database className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Processed Data</h3>
            <p className="text-sm text-slate-600">Cleaned and transformed data ready for analytics</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Analytics</h3>
            <p className="text-sm text-slate-600">Aggregated data and analytical results</p>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Archive className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">Archive</h3>
            <p className="text-sm text-slate-600">Long-term storage for compliance and historical data</p>
          </div>
        </div>
      </div>

      {/* Bucket List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-slate-900">Storage Buckets</h2>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Create Bucket
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 text-slate-600">Bucket Name</th>
                <th className="text-left py-3 text-slate-600">Size</th>
                <th className="text-left py-3 text-slate-600">Objects</th>
                <th className="text-left py-3 text-slate-600">Storage Class</th>
                <th className="text-left py-3 text-slate-600">Encryption</th>
                <th className="text-left py-3 text-slate-600">Versioning</th>
                <th className="text-left py-3 text-slate-600">Last Modified</th>
              </tr>
            </thead>
            <tbody>
              {buckets.map((bucket, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 font-medium text-slate-900">{bucket.name}</td>
                  <td className="py-3 text-slate-600">{bucket.size}</td>
                  <td className="py-3 text-slate-600">{bucket.objects}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStorageClassColor(bucket.storageClass)}`}>
                      {bucket.storageClass}
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{bucket.encryption}</td>
                  <td className="py-3">
                    <span className={`text-xs ${bucket.versioning === 'Enabled' ? 'text-green-600' : 'text-slate-600'}`}>
                      {bucket.versioning}
                    </span>
                  </td>
                  <td className="py-3 text-slate-600">{bucket.lastModified}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Storage Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Storage Cost Analysis</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Standard Storage</span>
              <span className="text-sm font-medium text-slate-900">$19.47/month</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Standard-IA Storage</span>
              <span className="text-sm font-medium text-slate-900">$7.80/month</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Glacier Storage</span>
              <span className="text-sm font-medium text-slate-900">$1.25/month</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Request Charges</span>
              <span className="text-sm font-medium text-slate-900">$3.42/month</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Data Transfer</span>
              <span className="text-sm font-medium text-slate-900">$8.76/month</span>
            </div>
            <div className="pt-2 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-slate-900">Total Monthly Cost</span>
                <span className="text-sm font-medium text-green-600">$40.70</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Performance Metrics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Average Request Latency</span>
              <span className="text-sm font-medium text-slate-900">45ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Data Transfer Rate</span>
              <span className="text-sm font-medium text-slate-900">125 MB/s</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">Successful Requests</span>
              <span className="text-sm font-medium text-green-600">99.97%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">4xx Error Rate</span>
              <span className="text-sm font-medium text-orange-600">0.02%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-slate-600">5xx Error Rate</span>
              <span className="text-sm font-medium text-red-600">0.01%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default S3Storage;