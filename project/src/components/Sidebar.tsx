import React from 'react';
import { 
  Home, 
  PlusCircle, 
  BarChart3, 
  Target, 
  Bell, 
  Settings,
  Wallet,
  TrendingUp,
  Shield
} from 'lucide-react';
import { clsx } from 'clsx';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'transactions', label: 'Transactions', icon: PlusCircle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="w-64 bg-white shadow-lg h-full border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-100 rounded-lg">
            <Wallet className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900">FinanceTracker</h1>
            <p className="text-xs text-gray-500">Personal Finance Manager</p>
          </div>
        </div>
      </div>

      <nav className="mt-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={clsx(
                'w-full flex items-center space-x-3 px-6 py-3 text-left transition-colors duration-200',
                activeView === item.id
                  ? 'bg-emerald-50 text-emerald-700 border-r-2 border-emerald-600'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="p-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-lg text-white">
          <div className="flex items-center space-x-2 mb-2">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-medium">Secure & Protected</span>
          </div>
          <p className="text-xs opacity-90">Your financial data is encrypted and secure</p>
        </div>
      </div>
    </div>
  );
}