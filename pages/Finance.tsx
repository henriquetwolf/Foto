
import React, { useState, useMemo } from 'react';
import { 
  DollarSign, TrendingUp, TrendingDown, Wallet, 
  Plus, Filter, Download, ArrowUpRight, ArrowDownRight, 
  MoreHorizontal, Calendar, PieChart, Briefcase
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import { Transaction } from '../types';

// Mock Projects (simulando dados que viriam do CRM)
const MOCK_PROJECTS = [
    { id: 'geral', name: 'Geral / Administrativo' },
    { id: 'p1', name: 'Campanha de Verão - Acme' },
    { id: 'p2', name: 'Casamento João & Maria' },
    { id: 'p3', name: 'Corporativo TechStart' },
];

// Mock Data com Projetos vinculados
const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Entrada Sinal (50%)', amount: 12500, type: 'income', category: 'Serviço', date: '2024-10-01', status: 'paid', paymentMethod: 'Pix', projectId: 'p1', projectName: 'Campanha de Verão - Acme' },
  { id: '2', description: 'Aluguel Estúdio Outubro', amount: 2500, type: 'expense', category: 'Instalações', date: '2024-10-02', status: 'pending', paymentMethod: 'Boleto', projectId: 'geral', projectName: 'Geral / Administrativo' },
  { id: '3', description: 'Venda Galeria Extra', amount: 850, type: 'income', category: 'Venda Fotos', date: '2024-10-05', status: 'paid', paymentMethod: 'Cartão', projectId: 'p2', projectName: 'Casamento João & Maria' },
  { id: '4', description: 'Manutenção Câmera Sony', amount: 450, type: 'expense', category: 'Equipamento', date: '2024-10-06', status: 'paid', paymentMethod: 'Cartão', projectId: 'geral', projectName: 'Geral / Administrativo' },
  { id: '5', description: 'Freelance Assistente Luz', amount: 350, type: 'expense', category: 'Equipe', date: '2024-10-07', status: 'pending', paymentMethod: 'Pix', projectId: 'p1', projectName: 'Campanha de Verão - Acme' },
  { id: '6', description: 'Sessão Corporativa Integral', amount: 3200, type: 'income', category: 'Serviço', date: '2024-10-08', status: 'pending', paymentMethod: 'Boleto', projectId: 'p3', projectName: 'Corporativo TechStart' },
  { id: '7', description: 'Licença Software Adobe', amount: 120, type: 'expense', category: 'Software', date: '2024-10-10', status: 'paid', paymentMethod: 'Cartão', projectId: 'geral', projectName: 'Geral / Administrativo' },
  { id: '8', description: 'Impressão Álbuns', amount: 1500, type: 'expense', category: 'Produção', date: '2024-10-11', status: 'pending', paymentMethod: 'Boleto', projectId: 'p2', projectName: 'Casamento João & Maria' },
];

export const Finance: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [filterType, setFilterType] = useState<'all' | 'income' | 'expense'>('all');
  const [selectedProject, setSelectedProject] = useState<string>('all'); // Filtro de Projeto
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New Transaction Form State
  const [newTrans, setNewTrans] = useState<Partial<Transaction>>({
    type: 'income',
    date: new Date().toISOString().split('T')[0],
    status: 'paid',
    category: 'Serviço',
    projectId: 'geral'
  });

  // 1. Primeiro filtramos por projeto (Para os KPIs refletirem o projeto)
  const projectTransactions = useMemo(() => {
      if (selectedProject === 'all') return transactions;
      return transactions.filter(t => t.projectId === selectedProject);
  }, [transactions, selectedProject]);

  // 2. Cálculos Financeiros baseados no Projeto Selecionado
  const financials = useMemo(() => {
    const income = projectTransactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const expense = projectTransactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    const balance = income - expense;
    
    // Pending Receivables
    const receivables = projectTransactions
        .filter(t => t.type === 'income' && t.status === 'pending')
        .reduce((acc, curr) => acc + curr.amount, 0);

    return { income, expense, balance, receivables };
  }, [projectTransactions]);

  // 3. Gráficos baseados no Projeto Selecionado
  const chartData = useMemo(() => {
      // Agrupar dados para o gráfico apenas com as transações do contexto atual
      return [
        { name: 'Semana 1', entradas: 0, saidas: 0 },
        { name: 'Semana 2', entradas: 0, saidas: 0 },
        { name: 'Semana 3', entradas: 0, saidas: 0 },
        { name: 'Semana 4', entradas: 0, saidas: 0 },
      ].map((week, idx) => {
          // Mock simples de distribuição para visualização
          // Em app real, agruparia por data real
          const factor = (idx + 1); 
          return {
              name: week.name,
              entradas: financials.income / 4 * (Math.random() + 0.5),
              saidas: financials.expense / 4 * (Math.random() + 0.5)
          };
      });
  }, [financials]);

  // 4. Filtro Final para a Lista (Tipo: Todas, Entradas, Saídas)
  const filteredList = projectTransactions.filter(t => {
      if (filterType === 'all') return true;
      return t.type === filterType;
  });

  const handleAddTransaction = () => {
      if (!newTrans.description || !newTrans.amount) return;
      
      const projectObj = MOCK_PROJECTS.find(p => p.id === newTrans.projectId);

      const transaction: Transaction = {
          id: Math.random().toString(36).substr(2, 9),
          description: newTrans.description,
          amount: Number(newTrans.amount),
          type: newTrans.type as 'income' | 'expense',
          category: newTrans.category || 'Geral',
          date: newTrans.date || new Date().toISOString().split('T')[0],
          status: newTrans.status as 'paid' | 'pending',
          paymentMethod: newTrans.paymentMethod,
          projectId: newTrans.projectId,
          projectName: projectObj?.name || 'Geral'
      };

      setTransactions([transaction, ...transactions]);
      setIsModalOpen(false);
      setNewTrans({ type: 'income', date: new Date().toISOString().split('T')[0], status: 'paid', category: 'Serviço', amount: 0, description: '', projectId: 'geral' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
            <p className="text-slate-500">Fluxo de caixa, contas a pagar e receber.</p>
        </div>
        <div className="flex flex-wrap gap-3">
             
             {/* Project Filter */}
             <div className="relative">
                 <Briefcase size={16} className="absolute left-3 top-2.5 text-slate-500" />
                 <select 
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="pl-9 pr-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none min-w-[200px]"
                 >
                     <option value="all">Todos os Projetos</option>
                     <option disabled>──────────</option>
                     {MOCK_PROJECTS.map(p => (
                         <option key={p.id} value={p.id}>{p.name}</option>
                     ))}
                 </select>
             </div>

             <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 flex items-center gap-2">
                <Download size={16} /> Relatório
             </button>
             <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 flex items-center gap-2"
             >
                <Plus size={16} /> Nova Transação
             </button>
        </div>
      </div>

      {/* KPI Cards (Reactive to Project Filter) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                    <Wallet size={24} />
                </div>
                {selectedProject !== 'all' && <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full uppercase">Do Projeto</span>}
            </div>
            <p className="text-slate-500 text-sm font-medium">{selectedProject === 'all' ? 'Saldo Total' : 'Lucro do Projeto'}</p>
            <h3 className={`text-2xl font-bold ${financials.balance >= 0 ? 'text-slate-900' : 'text-rose-600'}`}>
                {financials.balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                    <TrendingUp size={24} />
                </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">Entradas</p>
            <h3 className="text-2xl font-bold text-emerald-600">
                {financials.income.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
                    <TrendingDown size={24} />
                </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">Saídas / Custos</p>
            <h3 className="text-2xl font-bold text-rose-600">
                {financials.expense.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 relative overflow-hidden ring-1 ring-amber-100">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
                    <Calendar size={24} />
                </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">A Receber (Pendente)</p>
            <h3 className="text-2xl font-bold text-amber-600">
                {financials.receivables.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </h3>
        </div>
      </div>

      {/* Charts & Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                  <div>
                      <h3 className="font-bold text-slate-900">Fluxo de Caixa</h3>
                      <p className="text-xs text-slate-500">{selectedProject === 'all' ? 'Visão Geral' : 'Específico do Projeto'}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                      <span className="flex items-center gap-1"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div> Entradas</span>
                      <span className="flex items-center gap-1"><div className="w-3 h-3 bg-rose-500 rounded-full"></div> Saídas</span>
                  </div>
              </div>
              <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} barGap={8}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                          <Tooltip 
                            cursor={{fill: '#f1f5f9'}}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                          />
                          <Bar dataKey="entradas" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                          <Bar dataKey="saidas" fill="#f43f5e" radius={[4, 4, 0, 0]} barSize={20} />
                      </BarChart>
                  </ResponsiveContainer>
              </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-6">Categorias</h3>
              <div className="space-y-4">
                  {[
                      { label: 'Serviço/Cachê', val: 60, color: 'bg-indigo-500' },
                      { label: 'Equipamento', val: 15, color: 'bg-blue-500' },
                      { label: 'Logística', val: 15, color: 'bg-violet-500' },
                      { label: 'Outros', val: 10, color: 'bg-rose-500' },
                  ].map((cat, i) => (
                      <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                              <span className="text-slate-600">{cat.label}</span>
                              <span className="font-bold text-slate-900">{cat.val}%</span>
                          </div>
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div className={`h-full ${cat.color}`} style={{ width: `${cat.val}%` }}></div>
                          </div>
                      </div>
                  ))}
              </div>
              <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 mb-1">Análise de Margem</p>
                  <p className="text-sm text-slate-700 font-medium">
                      {financials.income > 0 
                        ? `Sua margem de lucro neste contexto é de ${Math.round((financials.balance / financials.income) * 100)}%.`
                        : "Sem receitas registradas para calcular margem."
                      }
                  </p>
              </div>
          </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <h3 className="font-bold text-slate-900 text-lg">Transações {selectedProject !== 'all' ? '(Filtradas)' : 'Recentes'}</h3>
              <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                  <button 
                    onClick={() => setFilterType('all')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'all' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                      Todas
                  </button>
                  <button 
                    onClick={() => setFilterType('income')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'income' ? 'bg-white shadow text-emerald-700' : 'text-slate-500 hover:text-emerald-700'}`}
                  >
                      Entradas
                  </button>
                  <button 
                    onClick={() => setFilterType('expense')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filterType === 'expense' ? 'bg-white shadow text-rose-700' : 'text-slate-500 hover:text-rose-700'}`}
                  >
                      Saídas
                  </button>
              </div>
          </div>

          <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500 font-medium border-b border-slate-200">
                      <tr>
                          <th className="px-6 py-4">Descrição</th>
                          <th className="px-6 py-4">Projeto / Categoria</th>
                          <th className="px-6 py-4">Data</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Valor</th>
                          <th className="px-6 py-4"></th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                      {filteredList.map((t) => (
                          <tr key={t.id} className="hover:bg-slate-50 transition-colors group">
                              <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                      <div className={`p-2 rounded-full ${t.type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                                          {t.type === 'income' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                      </div>
                                      <div>
                                          <p className="font-medium text-slate-900">{t.description}</p>
                                          <p className="text-xs text-slate-400">{t.paymentMethod || 'Outros'}</p>
                                      </div>
                                  </div>
                              </td>
                              <td className="px-6 py-4">
                                  <div className="flex flex-col">
                                    <span className="text-slate-900 font-medium text-xs mb-1">{t.projectName || 'Geral'}</span>
                                    <span className="bg-slate-100 px-2 py-0.5 rounded text-[10px] text-slate-500 w-fit">{t.category}</span>
                                  </div>
                              </td>
                              <td className="px-6 py-4 text-slate-500">{new Date(t.date).toLocaleDateString('pt-BR')}</td>
                              <td className="px-6 py-4">
                                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                      t.status === 'paid' 
                                      ? 'bg-emerald-100 text-emerald-700' 
                                      : 'bg-amber-100 text-amber-700'
                                  }`}>
                                      {t.status === 'paid' ? 'Pago' : 'Pendente'}
                                  </span>
                              </td>
                              <td className={`px-6 py-4 text-right font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                                  {t.type === 'expense' && '- '}
                                  {t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                              </td>
                              <td className="px-6 py-4 text-right">
                                  <button className="text-slate-300 hover:text-slate-600">
                                      <MoreHorizontal size={18} />
                                  </button>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
              {filteredList.length === 0 && (
                  <div className="p-8 text-center text-slate-500">
                      Nenhuma transação encontrada para este filtro.
                  </div>
              )}
          </div>
      </div>

      {/* Add Transaction Modal Overlay */}
      {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
              <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
                  <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                      <h3 className="font-bold text-slate-900">Nova Transação</h3>
                      <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">X</button>
                  </div>
                  <div className="p-6 space-y-4">
                      <div className="flex gap-4 p-1 bg-slate-100 rounded-lg mb-2">
                          <button 
                            type="button"
                            onClick={() => setNewTrans({...newTrans, type: 'income'})}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${newTrans.type === 'income' ? 'bg-white shadow text-emerald-600' : 'text-slate-500'}`}
                          >
                              Entrada
                          </button>
                          <button 
                            type="button"
                            onClick={() => setNewTrans({...newTrans, type: 'expense'})}
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${newTrans.type === 'expense' ? 'bg-white shadow text-rose-600' : 'text-slate-500'}`}
                          >
                              Saída
                          </button>
                      </div>

                      {/* Project Selection in Modal */}
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Vincular a Projeto</label>
                          <select 
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                            value={newTrans.projectId}
                            onChange={e => setNewTrans({...newTrans, projectId: e.target.value})}
                          >
                                {MOCK_PROJECTS.map(p => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                          </select>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Descrição</label>
                          <input 
                            type="text" 
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                            placeholder="Ex: Pagamento Cliente X"
                            value={newTrans.description || ''}
                            onChange={e => setNewTrans({...newTrans, description: e.target.value})}
                          />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Valor (R$)</label>
                            <input 
                                type="number" 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                placeholder="0,00"
                                value={newTrans.amount || ''}
                                onChange={e => setNewTrans({...newTrans, amount: parseFloat(e.target.value)})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Data</label>
                            <input 
                                type="date" 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                                value={newTrans.date}
                                onChange={e => setNewTrans({...newTrans, date: e.target.value})}
                            />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Categoria</label>
                            <select 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                                value={newTrans.category}
                                onChange={e => setNewTrans({...newTrans, category: e.target.value})}
                            >
                                <option>Serviço</option>
                                <option>Venda Fotos</option>
                                <option>Equipamento</option>
                                <option>Equipe</option>
                                <option>Marketing</option>
                                <option>Software</option>
                                <option>Instalações</option>
                                <option>Produção</option>
                                <option>Outros</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Status</label>
                            <select 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none bg-white"
                                value={newTrans.status}
                                onChange={e => setNewTrans({...newTrans, status: e.target.value as 'paid' | 'pending'})}
                            >
                                <option value="paid">Pago / Recebido</option>
                                <option value="pending">Pendente</option>
                            </select>
                        </div>
                      </div>

                      <button 
                        onClick={handleAddTransaction}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-200 transition-all mt-2"
                      >
                          Adicionar Transação
                      </button>
                  </div>
              </div>
          </div>
      )}

    </div>
  );
};
