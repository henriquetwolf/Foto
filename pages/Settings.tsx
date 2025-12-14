
import React from 'react';
import { User, Bell, Lock, CreditCard, Building, Mail, Save } from 'lucide-react';

export const Settings: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      
      <div className="flex justify-between items-center border-b border-slate-200 pb-6">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
            <p className="text-slate-500">Gerencie o perfil do seu estúdio e preferências.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-sm">
            <Save size={18} /> Salvar Alterações
        </button>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
            <User className="text-indigo-600" size={20} />
            <h2 className="font-bold text-slate-800">Perfil do Estúdio</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-4 md:col-span-2 mb-2">
                 <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-2xl border-2 border-indigo-200">
                    EA
                 </div>
                 <div>
                     <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800">Alterar Logo</button>
                     <p className="text-xs text-slate-400">Recomendado: 400x400px (JPG/PNG)</p>
                 </div>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Estúdio</label>
                <div className="relative">
                    <Building size={18} className="absolute left-3 top-2.5 text-slate-400" />
                    <input type="text" defaultValue="Estúdio Alex" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email de Contato</label>
                <div className="relative">
                    <Mail size={18} className="absolute left-3 top-2.5 text-slate-400" />
                    <input type="email" defaultValue="contato@estudioalex.com.br" className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
            </div>
            
            <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Bio / Descrição (para orçamentos)</label>
                <textarea rows={3} defaultValue="Especialistas em fotografia publicitária e retratos corporativos de alto padrão." className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none"></textarea>
            </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
            <Bell className="text-indigo-600" size={20} />
            <h2 className="font-bold text-slate-800">Notificações</h2>
        </div>
        <div className="p-6 space-y-4">
            {[
                { label: 'Novos Leads (Email)', desc: 'Receba um email quando um novo cliente entrar em contato.', checked: true },
                { label: 'Aprovações de Orçamento', desc: 'Notificação imediata quando um cliente aprovar a proposta.', checked: true },
                { label: 'Relatório Semanal', desc: 'Resumo de performance toda segunda-feira.', checked: false },
            ].map((item, i) => (
                <div key={i} className="flex items-start justify-between">
                    <div>
                        <p className="font-medium text-slate-800">{item.label}</p>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                </div>
            ))}
        </div>
      </div>

      {/* Subscription */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex items-center gap-3">
            <CreditCard className="text-indigo-600" size={20} />
            <h2 className="font-bold text-slate-800">Assinatura</h2>
        </div>
        <div className="p-6">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Plano Pro</span>
                    <h3 className="text-xl font-bold text-slate-900 mt-2">R$ 397,00 <span className="text-sm font-normal text-slate-500">/mês</span></h3>
                </div>
                <button className="text-indigo-600 font-medium hover:text-indigo-800 hover:underline">Gerenciar Cobrança</button>
            </div>
            <div className="w-full bg-slate-100 rounded-lg p-4 flex items-center gap-3 text-sm text-slate-600">
                <Lock size={16} /> Próxima cobrança em 15 de Outubro de 2024. Cartão final 4242.
            </div>
        </div>
      </div>

    </div>
  );
};
