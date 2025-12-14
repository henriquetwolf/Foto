
import React from 'react';
import { DollarSign, Users, Calendar, Briefcase, Download, Plus } from 'lucide-react';
import { StatCard } from '../components/ui/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { NavView } from '../types';

const revenueData = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Fev', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 9800, expenses: 2000 },
  { name: 'Abr', revenue: 6500, expenses: 3908 },
  { name: 'Mai', revenue: 8900, expenses: 4800 },
  { name: 'Jun', revenue: 12000, expenses: 3800 },
];

interface DashboardProps {
    onNavigate: (view: NavView) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {

  const handleExport = () => {
    // Basic CSV Export Logic
    const header = ['Mes', 'Receita', 'Despesas'];
    const rows = revenueData.map(row => [row.name, row.revenue, row.expenses]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
        + header.join(",") + "\n" 
        + rows.map(e => e.join(",")).join("\n");
        
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "relatorio_financeiro.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Visão Geral do Estúdio</h1>
            <p className="text-slate-500">Bem-vindo de volta, aqui está o resumo de hoje.</p>
        </div>
        <div className="flex space-x-3">
             <button 
                onClick={handleExport}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2"
             >
                <Download size={16} />
                Exportar Relatório
             </button>
             <button 
                onClick={() => onNavigate(NavView.SMART_QUOTE)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
             >
                <Plus size={16} />
                Novo Trabalho
             </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Receita Total" value="R$ 42.500" trend="+12,5%" trendUp={true} icon={DollarSign} colorClass="bg-emerald-500 text-emerald-600" />
        <StatCard label="Leads Ativos" value="18" trend="+4" trendUp={true} icon={Users} colorClass="bg-blue-500 text-blue-600" />
        <StatCard label="Ensaios Pendentes" value="8" trend="Próx. 7 dias" trendUp={true} icon={Calendar} colorClass="bg-violet-500 text-violet-600" />
        <StatCard label="Taxa de Conversão" value="64%" trend="-2,1%" trendUp={false} icon={Briefcase} colorClass="bg-amber-500 text-amber-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Fluxo de Caixa</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                    itemStyle={{ color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorRv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Trabalhos por Tipo</h3>
          <div className="h-80">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                    { name: 'Comercial', count: 12 },
                    { name: 'Casamento', count: 8 },
                    { name: 'Retrato', count: 24 },
                    { name: 'Eventos', count: 5 },
                ]} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 12, fill: '#475569'}} />
                    <Tooltip cursor={{fill: 'transparent'}} />
                    <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
