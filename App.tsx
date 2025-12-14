
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { CRM } from './pages/CRM';
import { SmartQuote } from './pages/SmartQuote';
import { Gallery } from './pages/Gallery';
import { Finance } from './pages/Finance';
import { Settings } from './pages/Settings';
import { LandingPage } from './pages/LandingPage';
import { NavView } from './types';
import { Bell, Search } from 'lucide-react';

const App: React.FC = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  
  // Navigation State
  const [currentView, setCurrentView] = useState<NavView>(NavView.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case NavView.DASHBOARD: return <Dashboard onNavigate={setCurrentView} />;
      case NavView.CRM: return <CRM />;
      case NavView.SMART_QUOTE: return <SmartQuote />;
      case NavView.GALLERY: return <Gallery />;
      case NavView.FINANCE: return <Finance />;
      case NavView.SETTINGS: return <Settings />;
      default: return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  // Helper to translate view names for the header
  const getHeaderTitle = (view: NavView) => {
      switch(view) {
          case NavView.DASHBOARD: return 'Visão Geral';
          case NavView.CRM: return 'CRM e Funil';
          case NavView.SMART_QUOTE: return 'Orçamento Inteligente';
          case NavView.GALLERY: return 'Galeria';
          case NavView.FINANCE: return 'Financeiro';
          case NavView.SETTINGS: return 'Configurações';
          default: return '';
      }
  }

  // If not authenticated, show Landing Page
  if (!isAuthenticated) {
      return <LandingPage onLogin={() => setIsAuthenticated(true)} />;
  }

  // Authenticated Layout (SaaS App)
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      
      <main className="flex-1 overflow-y-auto">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-8 py-4 flex justify-between items-center shadow-sm no-print">
           <h2 className="text-lg font-semibold text-slate-700 capitalize">
               {getHeaderTitle(currentView)}
           </h2>
           
           <div className="flex items-center space-x-6">
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                    <input 
                        type="text" 
                        placeholder="Buscar geral..." 
                        className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                    />
                </div>
                <button className="relative text-slate-500 hover:text-slate-800 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                </button>
                <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-medium text-slate-900">Estúdio Alex</p>
                        <p className="text-xs text-slate-500">Plano Pro</p>
                    </div>
                    <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                        EA
                    </div>
                </div>
           </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
            {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
