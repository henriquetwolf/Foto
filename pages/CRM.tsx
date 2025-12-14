import React, { useState } from 'react';
import { MoreHorizontal, Plus, Search, MessageSquare, Phone } from 'lucide-react';
import { Lead, LeadStatus } from '../types';

const INITIAL_LEADS: Lead[] = [
  { id: '1', name: 'Acme Corp Moda', projectType: 'Comercial', value: 12000, status: LeadStatus.NEW, lastActivity: '2h atrás', tags: ['Moda', 'Estúdio'] },
  { id: '2', name: 'Casamento João & Maria', projectType: 'Casamento', value: 4500, status: LeadStatus.CONTACTED, lastActivity: '1d atrás', tags: ['Casamento', 'Externo'] },
  { id: '3', name: 'TechStart Headshots', projectType: 'Corporativo', value: 2500, status: LeadStatus.PROPOSAL, lastActivity: '4h atrás', tags: ['Corporativo'] },
  { id: '4', name: 'Campanha de Verão', projectType: 'Publicidade', value: 25000, status: LeadStatus.BOOKED, lastActivity: '3d atrás', tags: ['Publi', 'Locação'] },
  { id: '5', name: 'Cardápio Padaria Local', projectType: 'Alimentos', value: 1800, status: LeadStatus.NEW, lastActivity: '5m atrás', tags: ['Food'] },
];

export const CRM: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);

  const columns = [
    { id: LeadStatus.NEW, label: 'Novos Leads', color: 'bg-blue-500' },
    { id: LeadStatus.CONTACTED, label: 'Contatado', color: 'bg-amber-500' },
    { id: LeadStatus.PROPOSAL, label: 'Proposta Enviada', color: 'bg-violet-500' },
    { id: LeadStatus.BOOKED, label: 'Fechado', color: 'bg-emerald-500' },
  ];

  // Helper to simulate drag/drop movement for demo
  const moveLead = (id: string, newStatus: LeadStatus) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
  };

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Funil de Vendas</h1>
            <p className="text-slate-500">Gerencie seus leads e oportunidades.</p>
        </div>
        <div className="flex space-x-3">
             <div className="relative">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
                <input type="text" placeholder="Buscar leads..." className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
             </div>
             <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2">
                <Plus size={16} /> Novo Lead
             </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex space-x-6 h-full min-w-[1000px] pb-4">
            {columns.map((col) => (
                <div key={col.id} className="w-80 flex flex-col bg-slate-100 rounded-xl max-h-full">
                    <div className="p-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-slate-100 rounded-t-xl z-10">
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${col.color}`}></div>
                            <h3 className="font-semibold text-slate-700">{col.label}</h3>
                            <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-medium">
                                {leads.filter(l => l.status === col.id).length}
                            </span>
                        </div>
                        <button className="text-slate-400 hover:text-slate-600"><Plus size={18} /></button>
                    </div>
                    
                    <div className="p-4 space-y-3 overflow-y-auto flex-1 scrollbar-hide">
                        {leads.filter(l => l.status === col.id).map((lead) => (
                            <div key={lead.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 hover:shadow-md transition-shadow group relative">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded">{lead.projectType}</span>
                                    <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal size={16} /></button>
                                </div>
                                <h4 className="font-bold text-slate-800 mb-1">{lead.name}</h4>
                                <p className="text-sm font-semibold text-indigo-600 mb-3">R$ {lead.value.toLocaleString('pt-BR')}</p>
                                
                                <div className="flex items-center gap-2 mb-3 flex-wrap">
                                    {lead.tags.map(tag => (
                                        <span key={tag} className="text-[10px] uppercase tracking-wide bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200">{tag}</span>
                                    ))}
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-100 pt-3 mt-3">
                                    <div className="flex gap-2">
                                        <button className="text-slate-400 hover:text-blue-500" title="Ligar"><Phone size={14} /></button>
                                        <button className="text-slate-400 hover:text-blue-500" title="Email"><MessageSquare size={14} /></button>
                                    </div>
                                    <span className="text-xs text-slate-400">{lead.lastActivity}</span>
                                </div>

                                {/* Simple Controls to move cards for demo purposes */}
                                <div className="hidden group-hover:flex absolute top-1/2 -right-3 flex-col gap-1 z-20">
                                    {col.id !== LeadStatus.BOOKED && (
                                        <button 
                                            onClick={() => moveLead(lead.id, Object.values(LeadStatus)[Object.values(LeadStatus).indexOf(col.id) + 1])}
                                            className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg hover:bg-indigo-700" title="Avançar Etapa">
                                            &rarr;
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};