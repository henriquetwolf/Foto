
import React from 'react';
import { LayoutDashboard, Users, Calculator, Image, DollarSign, Settings, Camera } from 'lucide-react';
import { NavView } from '../types';

interface SidebarProps {
  currentView: NavView;
  onChangeView: (view: NavView) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const navItems = [
    { id: NavView.DASHBOARD, label: 'Visão Geral', icon: LayoutDashboard },
    { id: NavView.CRM, label: 'CRM e Funil', icon: Users },
    { id: NavView.SMART_QUOTE, label: 'Orçamento Inteligente', icon: Calculator },
    { id: NavView.GALLERY, label: 'Galeria do Cliente', icon: Image },
    { id: NavView.FINANCE, label: 'Financeiro', icon: DollarSign },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen sticky top-0 left-0 shadow-xl z-20 no-print">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-800">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <Camera size={24} className="text-white" />
        </div>
        <span className="text-xl font-bold tracking-tight">LensOS</span>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeView(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              currentView === item.id
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
            onClick={() => onChangeView(NavView.SETTINGS)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
              currentView === NavView.SETTINGS
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
        >
          <Settings size={20} />
          <span>Configurações</span>
        </button>
        <div className="mt-4 px-4">
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Armazenamento</div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-500 h-full w-[75%]"></div>
            </div>
            <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>750GB</span>
                <span>1TB</span>
            </div>
        </div>
      </div>
    </div>
  );
};
