import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Shield, 
  Database, 
  Zap, 
  BarChart3,
  DollarSign,
  Settings,
  Cloud
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: TrendingUp, label: 'Market Analysis', path: '/market-analysis' },
    { icon: Shield, label: 'Risk Assessment', path: '/risk-assessment' },
    { icon: Database, label: 'Data Pipelines', path: '/data-pipelines' },
    { icon: Zap, label: 'Lambda Functions', path: '/lambda-functions' },
    { icon: Cloud, label: 'S3 Storage', path: '/s3-storage' },
    { icon: BarChart3, label: 'Athena Queries', path: '/athena-queries' },
    { icon: DollarSign, label: 'Transactions', path: '/transactions' },
    { icon: Settings, label: 'Compliance', path: '/compliance' },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-lg font-bold">FC</span>
          </div>
          <div>
            <h1 className="text-xl font-bold">FinanceCloud</h1>
            <p className="text-xs text-slate-400">Serverless Analytics</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item, index) => (
          <Link
            to={item.path}
            key={index}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-600 text-white' 
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-700">
        <div className="bg-slate-800 rounded-lg p-4">
          <h3 className="text-sm font-semibold mb-2">AWS Status</h3>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-slate-400">All services operational</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;