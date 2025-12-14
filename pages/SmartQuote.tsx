
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { 
    Wand2, Download, Send, RefreshCw, Plus, Trash2, 
    Calculator, User, FileText, Sparkles, ArrowLeft,
    Camera, Video, MapPin, Clock, Users, Briefcase, Heart,
    ShoppingBag, Calendar, CheckCircle2, ArrowRight, Zap, Image as ImageIcon, HardDrive, Check, Mail,
    Mic, StopCircle, AlertCircle, XCircle
} from 'lucide-react';
import { generateSmartQuote } from '../services/geminiService';
import { QuoteItem, QuoteSettings } from '../types';

const CATEGORIES = ['Pré-Produção', 'Produção', 'Pós-Produção', 'Licenciamento', 'Despesas'] as const;

type ViewMode = 'SELECTION' | 'MANUAL_FORM' | 'AI_INPUT' | 'EDITOR';

interface ManualFormData {
    clientName: string;
    clientEmail: string;
    clientCompany: string;
    projectType: string;
    date: string;
    durationHours: number;
    locationType: 'ESTUDIO' | 'EXTERNA';
    extras: {
        extraPhotographers: number;
        assistants: number;
        videoHighlight: boolean;
        drone: boolean;
        makeup: boolean;
        album: boolean;
        rawFiles: boolean;
        expressDelivery: boolean;
        highEndRetouch: boolean;
    }
}

const PROJECT_TYPES = [
    { id: 'CASAMENTO', label: 'Casamento', icon: Heart, description: 'Cobertura completa, making of e festa' },
    { id: 'CORPORATIVO', label: 'Corporativo', icon: Briefcase, description: 'Retratos, eventos de empresa e branding' },
    { id: 'MODA', label: 'Editorial/Moda', icon: Camera, description: 'Lookbooks, campanhas e modelos' },
    { id: 'EVENTO', label: 'Eventos Sociais', icon: Users, description: 'Aniversários, festas e celebrações' },
    { id: 'FAMILIA', label: 'Família/Ensaios', icon: User, description: 'Gestante, newborn e casual' },
    { id: 'PRODUTO', label: 'Produtos/Gastronomia', icon: ShoppingBag, description: 'Still, e-commerce e publicidade' },
];

export const SmartQuote: React.FC = () => {
  // --- STATE ---
  const [viewMode, setViewMode] = useState<ViewMode>('SELECTION');
  
  // Header Info
  const [quoteId] = useState(`ORC-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`);
  const [date] = useState(new Date().toISOString().split('T')[0]);
  const [status, setStatus] = useState<'Rascunho' | 'Enviado'>('Rascunho');
  
  // Client Info
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [projectTitle, setProjectTitle] = useState('');

  // AI & Briefing
  const [briefing, setBriefing] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Voice Recording
  const [isRecording, setIsRecording] = useState(false);
  const [recordingError, setRecordingError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  // Manual Form State
  const [manualData, setManualData] = useState<ManualFormData>({
      clientName: '',
      clientEmail: '',
      clientCompany: '',
      projectType: 'CORPORATIVO',
      date: '',
      durationHours: 4,
      locationType: 'ESTUDIO',
      extras: {
          extraPhotographers: 0,
          assistants: 0,
          videoHighlight: false,
          drone: false,
          makeup: false,
          album: false,
          rawFiles: false,
          expressDelivery: false,
          highEndRetouch: false
      }
  });

  // Line Items & Settings
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [settings, setSettings] = useState<QuoteSettings>({
      taxRate: 6.0,
      discount: 0,
      currency: 'BRL',
      validDays: 15,
      notes: "1. Pagamento: 50% na aprovação e 50% na entrega final.\n2. Custos extras de transporte serão reembolsados mediante nota fiscal.\n3. O não comparecimento sem aviso prévio de 24h implica em taxa de cancelamento de 30%."
  });

  // --- ACTIONS ---

  // Cleanup recording on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
            recognitionRef.current.abort(); // Use abort for cleanup to prevent 'onend' loops
        } catch(e) {
            // Ignore errors on cleanup
        }
      }
    };
  }, []);

  const toggleRecording = useCallback(() => {
    // 1. STOP if currently recording
    if (isRecording) {
        if (recognitionRef.current) {
            try { recognitionRef.current.stop(); } catch(e) { console.error(e); }
        }
        setIsRecording(false);
        return;
    }

    // 2. START new recording
    setRecordingError(null);

    // CRITICAL FIX: Ensure any previous instance is dead before starting a new one
    // This handles cases where state might be out of sync or browser is holding the connection
    if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch(e) {}
        recognitionRef.current = null;
    }

    // Check connectivity
    if (!navigator.onLine) {
        setRecordingError("Sem conexão com a internet.");
        return;
    }

    // Check Browser Support
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Navegador não compatível. Use Google Chrome.");
        return;
    }

    // Initialize
    try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'pt-BR';
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {
            setIsRecording(true);
            setRecordingError(null);
        };

        recognition.onerror = (event: any) => {
            console.warn("Speech Recognition Error Event:", event.error);
            
            if (event.error === 'no-speech') {
                // Ignore silence errors
                return;
            }

            // Stop recording state for other errors
            setIsRecording(false);
            recognitionRef.current = null; // Clear ref on error
            
            if (event.error === 'network') {
                setRecordingError("Erro de conexão. Verifique sua internet ou tente novamente.");
            } else if (event.error === 'not-allowed') {
                setRecordingError("Permissão de microfone negada.");
            } else if (event.error === 'aborted') {
                setRecordingError(null);
            } else {
                setRecordingError(`Erro ao gravar: ${event.error}`);
            }
        };

        recognition.onend = () => {
            setIsRecording(false);
        };

        recognition.onresult = (event: any) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            
            if (finalTranscript) {
                setBriefing(prev => {
                    const trimmed = prev.trim();
                    if (!trimmed) return finalTranscript;
                    return trimmed + ' ' + finalTranscript;
                });
                setRecordingError(null);
            }
        };

        recognitionRef.current = recognition;
        recognition.start();

    } catch (err) {
        console.error("Failed to construct recognition:", err);
        setRecordingError("Falha ao iniciar microfone.");
        setIsRecording(false);
    }
  }, [isRecording]);

  const handleGenerateAI = async () => {
    const textToUse = briefing.trim() || "Projeto fotográfico padrão";
    
    setIsGenerating(true);
    try {
      const fullContext = `Cliente: ${clientName}. Projeto: ${projectTitle}. Briefing: ${textToUse}`;
      const result = await generateSmartQuote(fullContext);
      setItems(result);
      setViewMode('EDITOR');
    } catch (e) {
      console.error(e);
      alert("Ocorreu um erro, mas carregamos dados de exemplo.");
      setViewMode('EDITOR');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleManualSubmit = () => {
      // Logic
      const newItems: QuoteItem[] = [];
      let baseRate = 350; 
      let description = `Cobertura Fotográfica - ${PROJECT_TYPES.find(p => p.id === manualData.projectType)?.label}`;
      
      if (manualData.projectType === 'CASAMENTO') baseRate = 600;
      if (manualData.projectType === 'PRODUTO') baseRate = 450;

      newItems.push({
          category: 'Produção',
          description: `${description} (${manualData.durationHours} horas)`,
          quantity: manualData.durationHours,
          rate: baseRate,
          total: manualData.durationHours * baseRate
      });

      if (manualData.locationType === 'ESTUDIO') {
          newItems.push({
              category: 'Produção',
              description: 'Diária de Locação de Estúdio + Fundo Infinito',
              quantity: 1,
              rate: 800,
              total: 800
          });
      } else {
          newItems.push({
              category: 'Despesas',
              description: 'Taxa de Deslocamento e Logística Externa',
              quantity: 1,
              rate: 250,
              total: 250
          });
      }

      if (manualData.extras.extraPhotographers > 0) {
          newItems.push({
              category: 'Produção',
              description: 'Fotógrafo Adicional (Diária)',
              quantity: manualData.extras.extraPhotographers,
              rate: 1200,
              total: manualData.extras.extraPhotographers * 1200
          });
      }

      if (manualData.extras.assistants > 0) {
          newItems.push({
              category: 'Produção',
              description: 'Assistente de Iluminação/Produção (Diária)',
              quantity: manualData.extras.assistants,
              rate: 450,
              total: manualData.extras.assistants * 450
          });
      }

      if (manualData.extras.videoHighlight) newItems.push({ category: 'Produção', description: 'Captação e Edição de Vídeo Highlight (3min)', quantity: 1, rate: 2500, total: 2500 });
      if (manualData.extras.drone) newItems.push({ category: 'Produção', description: 'Imagens Aéreas (Drone)', quantity: 1, rate: 900, total: 900 });
      if (manualData.extras.makeup) newItems.push({ category: 'Pré-Produção', description: 'Serviço de Beleza (Make & Hair)', quantity: 1, rate: 600, total: 600 });
      if (manualData.extras.album) newItems.push({ category: 'Pós-Produção', description: 'Álbum Impresso 30x30cm (20 Lâminas)', quantity: 1, rate: 1500, total: 1500 });
      if (manualData.extras.rawFiles) newItems.push({ category: 'Licenciamento', description: 'Entrega dos Arquivos RAW (Cessão Total)', quantity: 1, rate: 2000, total: 2000 });
      if (manualData.extras.expressDelivery) newItems.push({ category: 'Despesas', description: 'Taxa de Urgência - Entrega Expressa (24h)', quantity: 1, rate: 500, total: 500 });
      if (manualData.extras.highEndRetouch) newItems.push({ category: 'Pós-Produção', description: 'Tratamento High-End (Skin Retouch Detalhado)', quantity: 10, rate: 150, total: 1500 });

      newItems.push({
          category: 'Pós-Produção',
          description: 'Curadoria, Tratamento de Cor e Luz (Base)',
          quantity: 1,
          rate: 800,
          total: 800
      });

      setClientName(manualData.clientName);
      setClientEmail(manualData.clientEmail);
      setClientCompany(manualData.clientCompany);
      setProjectTitle(`Projeto ${PROJECT_TYPES.find(p => p.id === manualData.projectType)?.label}`);
      setItems(newItems);
      setViewMode('EDITOR');
  };

  const fillExampleAI = () => {
      setClientName("Ana Silva");
      setProjectTitle("Coleção Outono/Inverno");
      setBriefing("Sessão de fotos de moda em estúdio, 2 modelos, 20 looks. Necessita de maquiador e cabeleireiro. Entrega de 40 fotos tratadas em alta resolução para uso em e-commerce e redes sociais.");
      setRecordingError(null); 
  };

  const addItem = (category: QuoteItem['category']) => {
    setItems([...items, { category, description: '', quantity: 1, rate: 0, total: 0 }]);
  };

  const updateItem = (index: number, field: keyof QuoteItem, value: any) => {
    const newItems = [...items];
    const item = newItems[index];
    // @ts-ignore
    item[field] = value;
    if (field === 'quantity' || field === 'rate') {
        item.total = item.quantity * item.rate;
    }
    setItems(newItems);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // --- ACTIONS HANDLERS ---
  const handlePrint = () => {
    // Force focus to window to ensure print dialog appears
    window.focus();
    // Small timeout to ensure any UI updates are processed
    setTimeout(() => {
        window.print();
    }, 100);
  };

  const financials = useMemo(() => {
    const subtotal = items.reduce((acc, item) => acc + item.total, 0);
    const taxAmount = (subtotal - settings.discount) * (settings.taxRate / 100);
    const total = (subtotal - settings.discount) + taxAmount;
    return { subtotal, taxAmount, total };
  }, [items, settings]);

  const handleSend = () => {
      const subject = encodeURIComponent(`Orçamento #${quoteId} - ${projectTitle || 'Fotografia'}`);
      const body = encodeURIComponent(`Olá ${clientName},\n\nSegue o link do seu orçamento detalhado para o projeto "${projectTitle}".\n\nValor Total: ${financials.total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}\n\nQualquer dúvida, estou à disposição.\n\nAtt,\nEstúdio Alex`);
      
      window.location.href = `mailto:${clientEmail}?subject=${subject}&body=${body}`;
      
      setStatus('Enviado');
      alert('Status atualizado para ENVIADO.\n(Se o seu cliente de e-mail não abriu, verifique suas configurações padrão.)');
  };

  // --- VIEWS ---

  // 1. SELECTION SCREEN
  if (viewMode === 'SELECTION') {
      return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-6rem)] animate-in fade-in zoom-in duration-300">
              <div className="text-center mb-10">
                  <h1 className="text-3xl font-bold text-slate-900 mb-3">Novo Orçamento</h1>
                  <p className="text-slate-500 text-lg">Como você deseja iniciar este projeto?</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full px-6">
                  {/* Manual Option */}
                  <button 
                    onClick={() => setViewMode('MANUAL_FORM')}
                    className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-indigo-500 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left relative overflow-hidden"
                  >
                      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                          <FileText size={120} />
                      </div>
                      <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <FileText size={28} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Formulário Manual</h3>
                      <p className="text-slate-500 mb-6">Preencha um formulário detalhado com tipos de projeto, horários e itens específicos.</p>
                      <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-1 transition-transform">
                          Começar Manualmente <ArrowRight size={18} className="ml-2" />
                      </div>
                  </button>

                  {/* AI Option */}
                  <button 
                    onClick={() => setViewMode('AI_INPUT')}
                    className="group bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-left relative overflow-hidden"
                  >
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-white">
                          <Sparkles size={120} />
                      </div>
                      <div className="w-14 h-14 bg-amber-500/20 text-amber-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <Sparkles size={28} />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2">Gerar com IA</h3>
                      <p className="text-slate-300 mb-6">Descreva o briefing em linguagem natural e deixe a IA estruturar o orçamento para você.</p>
                      <div className="flex items-center text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
                          Usar Inteligência Artificial <ArrowRight size={18} className="ml-2" />
                      </div>
                  </button>
              </div>
          </div>
      );
  }

  // 2. MANUAL FORM WIZARD
  if (viewMode === 'MANUAL_FORM') {
      return (
        <div className="max-w-4xl mx-auto h-full overflow-y-auto pb-10">
            <button onClick={() => setViewMode('SELECTION')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Voltar
            </button>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-8 py-6 border-b border-slate-200">
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                        <FileText className="text-indigo-600" />
                        Detalhes do Projeto
                    </h2>
                    <p className="text-slate-500 mt-1">Preencha as informações para gerar a base do orçamento.</p>
                </div>
                <div className="p-8 space-y-8">
                    {/* Sections */}
                    <section>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">1. Quem é o cliente?</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Contato</label>
                                <input type="text" value={manualData.clientName} onChange={e => setManualData({...manualData, clientName: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Ex: Maria Silva" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" value={manualData.clientEmail} onChange={e => setManualData({...manualData, clientEmail: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Ex: maria@email.com" />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Empresa (Opcional)</label>
                                <input type="text" value={manualData.clientCompany} onChange={e => setManualData({...manualData, clientCompany: e.target.value})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" placeholder="Ex: Empresa Ltda" />
                            </div>
                        </div>
                    </section>
                    <section>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">2. Qual o tipo de projeto?</h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {PROJECT_TYPES.map((type) => (
                                <button key={type.id} onClick={() => setManualData({...manualData, projectType: type.id})} className={`p-4 rounded-xl border text-left transition-all ${manualData.projectType === type.id ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}>
                                    <type.icon size={24} className={`mb-3 ${manualData.projectType === type.id ? 'text-indigo-600' : 'text-slate-400'}`} />
                                    <div className={`font-bold mb-1 ${manualData.projectType === type.id ? 'text-indigo-900' : 'text-slate-700'}`}>{type.label}</div>
                                    <p className="text-xs text-slate-500 leading-tight">{type.description}</p>
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                         <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">3. Escopo e Logística</h3>
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Duração Estimada (Horas)</label>
                                <div className="flex items-center">
                                    <Clock className="text-slate-400 mr-2" size={20} />
                                    <input type="number" value={manualData.durationHours} onChange={e => setManualData({...manualData, durationHours: parseInt(e.target.value) || 0})} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Localização</label>
                                <div className="flex bg-slate-100 p-1 rounded-lg">
                                    <button onClick={() => setManualData({...manualData, locationType: 'ESTUDIO'})} className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm font-medium transition-all ${manualData.locationType === 'ESTUDIO' ? 'bg-white shadow text-indigo-700' : 'text-slate-500'}`}><Camera size={16} className="mr-2" /> Estúdio</button>
                                    <button onClick={() => setManualData({...manualData, locationType: 'EXTERNA'})} className={`flex-1 flex items-center justify-center py-2 rounded-md text-sm font-medium transition-all ${manualData.locationType === 'EXTERNA' ? 'bg-white shadow text-indigo-700' : 'text-slate-500'}`}><MapPin size={16} className="mr-2" /> Externa</button>
                                </div>
                            </div>
                         </div>
                    </section>
                    <section className="space-y-6">
                         <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">4. Itens Adicionais e Equipe</h3>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                             <div>
                                 <label className="block text-sm font-bold text-slate-700 mb-2">Fotógrafos Adicionais</label>
                                 <div className="flex items-center"><div className="bg-white p-2 rounded-l-lg border border-r-0 border-slate-300 text-slate-500"><Users size={18}/></div><input type="number" min="0" value={manualData.extras.extraPhotographers} onChange={(e) => setManualData({...manualData, extras: {...manualData.extras, extraPhotographers: parseInt(e.target.value) || 0}})} className="w-full px-3 py-2 border border-slate-300 rounded-r-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" /></div>
                             </div>
                             <div>
                                 <label className="block text-sm font-bold text-slate-700 mb-2">Assistentes</label>
                                 <div className="flex items-center"><div className="bg-white p-2 rounded-l-lg border border-r-0 border-slate-300 text-slate-500"><Users size={18}/></div><input type="number" min="0" value={manualData.extras.assistants} onChange={(e) => setManualData({...manualData, extras: {...manualData.extras, assistants: parseInt(e.target.value) || 0}})} className="w-full px-3 py-2 border border-slate-300 rounded-r-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" /></div>
                             </div>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {[
                                { id: 'videoHighlight', label: 'Vídeo Highlight (Making of)', icon: Video },
                                { id: 'drone', label: 'Imagens Aéreas (Drone)', icon: PlaneIcon },
                                { id: 'makeup', label: 'Maquiagem e Cabelo', icon: Sparkles },
                                { id: 'album', label: 'Álbum Impresso Premium', icon: BookIcon },
                                { id: 'rawFiles', label: 'Entrega Arquivos RAW', icon: HardDrive },
                                { id: 'expressDelivery', label: 'Entrega Expressa (24h)', icon: Zap },
                                { id: 'highEndRetouch', label: 'Tratamento High-End', icon: ImageIcon },
                            ].map((item) => (
                                <label key={item.id} className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                                    // @ts-ignore
                                    manualData.extras[item.id] ? 'border-indigo-500 bg-indigo-50' : 'border-slate-200 hover:bg-slate-50'
                                }`}>
                                    <input type="checkbox" checked={
                                        // @ts-ignore
                                        manualData.extras[item.id]
                                    } onChange={(e) => setManualData({...manualData, extras: {...manualData.extras, [item.id]: e.target.checked}})} className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500" />
                                    <div className="ml-3 flex items-center text-slate-700 font-medium"><item.icon size={18} className="mr-2 text-slate-400" />{item.label}</div>
                                </label>
                            ))}
                         </div>
                    </section>
                </div>
                <div className="bg-slate-50 px-8 py-6 border-t border-slate-200 flex justify-end">
                    <button onClick={handleManualSubmit} className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-bold shadow-lg shadow-indigo-200 transition-all flex items-center">
                        Gerar Rascunho <ArrowRight size={20} className="ml-2" />
                    </button>
                </div>
            </div>
        </div>
      );
  }

  // 3. AI INPUT VIEW
  if (viewMode === 'AI_INPUT') {
      return (
        <div className="max-w-2xl mx-auto h-full flex flex-col justify-center animate-in fade-in slide-in-from-bottom-4 duration-500">
             <button onClick={() => setViewMode('SELECTION')} className="absolute top-8 left-8 flex items-center text-slate-500 hover:text-slate-800 transition-colors">
                <ArrowLeft size={18} className="mr-2" /> Cancelar
            </button>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-lg">
                        <Wand2 size={24} />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900">IA Geradora de Orçamento</h2>
                </div>
                <div className="space-y-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Nome do Cliente / Projeto</label>
                        <input type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Ex: Campanha Nike Verão" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                    </div>
                    <div>
                        <div className="flex justify-between items-center mb-1">
                            <label className="block text-sm font-medium text-slate-700">Briefing do Projeto</label>
                            <div className="flex gap-2 items-center">
                                <button 
                                    type="button"
                                    onClick={toggleRecording} 
                                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full transition-all border font-medium ${isRecording ? 'bg-rose-50 text-rose-600 border-rose-200 animate-pulse' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'}`}
                                >
                                    {isRecording ? <StopCircle size={14} /> : <Mic size={14} />}
                                    {isRecording ? 'Parar' : 'Gravar'}
                                </button>
                                <button onClick={fillExampleAI} className="text-xs text-indigo-600 hover:underline">Preencher Exemplo</button>
                            </div>
                        </div>
                        <div className="relative">
                            <textarea 
                                value={briefing} 
                                onChange={(e) => {
                                    setBriefing(e.target.value);
                                    // Clear error if user starts typing manually
                                    if (recordingError) setRecordingError(null);
                                }}
                                placeholder="Descreva o que o cliente precisa, ou clique em 'Gravar' para falar..." 
                                className={`w-full h-40 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none text-slate-700 leading-relaxed transition-colors ${isRecording ? 'border-rose-300 bg-rose-50/30' : 'border-slate-300'}`} 
                            />
                            {isRecording && (
                                <div className="absolute bottom-3 right-3 flex items-center gap-2 text-rose-500 text-xs font-medium animate-pulse">
                                    <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                                    Gravando...
                                </div>
                            )}
                        </div>
                        {recordingError && (
                            <div className="mt-2 text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2 rounded-md flex items-center justify-between animate-in fade-in slide-in-from-top-1">
                                <div className="flex items-center gap-1.5">
                                    <AlertCircle size={14} /> 
                                    <span>{recordingError}</span>
                                </div>
                                <button onClick={() => setRecordingError(null)} className="text-rose-400 hover:text-rose-700">
                                    <XCircle size={14} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <button onClick={handleGenerateAI} disabled={isGenerating} className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isGenerating ? <RefreshCw className="animate-spin" /> : <Sparkles className="text-amber-400" />}
                    {isGenerating ? 'A IA está trabalhando...' : 'Gerar Orçamento Inteligente'}
                </button>
            </div>
        </div>
      );
  }

  // 4. EDITOR WORKSPACE
  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6 overflow-hidden animate-in fade-in duration-500">
      
      {/* 1. LEFT SIDEBAR (CONTROLS) */}
      <div className="w-[380px] flex flex-col gap-4 overflow-y-auto pr-2 pb-10 scrollbar-hide no-print">
          
          <div className="flex items-center justify-between mb-2">
            <button onClick={() => setViewMode('SELECTION')} className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center">
                <ArrowLeft size={14} className="mr-1" /> Novo / Voltar
            </button>
            <div className="flex gap-2">
                <span className={`text-xs px-2 py-1 rounded font-bold ${status === 'Enviado' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                    {status === 'Enviado' ? 'Enviado' : 'Rascunho'}
                </span>
            </div>
          </div>

          {/* Project Details Form */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2 text-xs uppercase tracking-wider">
                  <User size={14} /> Dados do Cliente
              </h3>
              <div className="space-y-3">
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Nome do Cliente</label>
                      <input type="text" value={clientName} onChange={e => setClientName(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none" placeholder="Nome Completo" />
                  </div>
                   <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Email</label>
                      <input type="email" value={clientEmail} onChange={e => setClientEmail(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none" placeholder="Email" />
                  </div>
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Empresa</label>
                      <input type="text" value={clientCompany} onChange={e => setClientCompany(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none" placeholder="Nome da Empresa" />
                  </div>
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Título do Projeto</label>
                      <input type="text" value={projectTitle} onChange={e => setProjectTitle(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none" placeholder="Ex: Lookbook Inverno" />
                  </div>
              </div>
          </div>

          {/* Financial Settings */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
              <h3 className="font-semibold text-slate-800 flex items-center gap-2 text-xs uppercase tracking-wider">
                  <Calculator size={14} /> Valores & Impostos
              </h3>
              <div className="grid grid-cols-2 gap-4">
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Imposto (%)</label>
                      <input 
                            type="number" 
                            value={settings.taxRate} 
                            onChange={e => setSettings({...settings, taxRate: parseFloat(e.target.value) || 0})} 
                            className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none text-right" 
                        />
                  </div>
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Desconto (R$)</label>
                      <input 
                        type="number" 
                        value={settings.discount} 
                        onChange={e => setSettings({...settings, discount: parseFloat(e.target.value) || 0})} 
                        className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none text-right" 
                      />
                  </div>
                  <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 mb-1 block">Validade (Dias)</label>
                      <input 
                        type="number" 
                        value={settings.validDays} 
                        onChange={e => setSettings({...settings, validDays: parseInt(e.target.value) || 15})} 
                        className="w-full bg-slate-50 border border-slate-200 rounded px-2 py-1.5 text-sm focus:border-indigo-500 focus:outline-none text-center" 
                      />
                  </div>
              </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button 
                type="button"
                onClick={handlePrint}
                className="flex-1 py-2.5 border border-slate-300 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 text-sm"
            >
                <Download size={16} /> Baixar PDF
            </button>
            <button 
                type="button"
                onClick={handleSend}
                className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 shadow-sm text-sm"
            >
                {status === 'Enviado' ? <Check size={16} /> : <Send size={16} />} 
                {status === 'Enviado' ? 'Enviado!' : 'Enviar'}
            </button>
          </div>
      </div>

      {/* 2. RIGHT CONTENT - THE DOCUMENT PREVIEW (PAPER) */}
      <div className="flex-1 bg-slate-200/60 overflow-y-auto rounded-xl border-l border-slate-200 shadow-inner relative print-content pb-48">
        
        {/* Paper Container - Centered with margins to prevent cutoff */}
        <div id="printable-area" className="w-full max-w-[850px] mx-auto my-8 bg-white min-h-[1100px] shadow-2xl rounded-sm p-12 flex flex-col relative text-slate-800 transition-all">
            
            {/* Header */}
            <header className="flex justify-between items-start border-b border-slate-100 pb-8 mb-8">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center rounded-lg font-bold text-xl">
                        EA
                    </div>
                    <div>
                        <h1 className="font-bold text-lg text-slate-900">Estúdio Alex</h1>
                        <p className="text-sm text-slate-500">Rua da Fotografia, 123</p>
                        <p className="text-sm text-slate-500">contato@estudioalex.com.br</p>
                    </div>
                </div>
                <div className="text-right">
                    <h2 className="text-3xl font-light text-slate-300 mb-1 tracking-tight">ORÇAMENTO</h2>
                    <p className="font-semibold text-slate-700">#{quoteId}</p>
                    <p className="text-xs text-slate-400 mt-1">Data: {new Date(date).toLocaleDateString('pt-BR')}</p>
                    <p className="text-xs text-slate-400">Validade: {new Date(new Date().setDate(new Date().getDate() + settings.validDays)).toLocaleDateString('pt-BR')}</p>
                </div>
            </header>

            {/* Client Info Block */}
            <div className="mb-10 bg-slate-50 p-6 rounded-lg border border-slate-100 flex justify-between items-center">
                <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 block">Cliente</span>
                    <div className="font-bold text-lg text-slate-800">
                        {clientCompany || clientName || <span className="text-slate-300 italic font-normal">Nome do Cliente...</span>}
                    </div>
                    {clientCompany && clientName && <div className="text-sm text-slate-500">{clientName}</div>}
                    {clientEmail && <div className="text-sm text-slate-400 mt-1 flex items-center gap-1"><Mail size={12}/> {clientEmail}</div>}
                </div>
                <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1 block">Projeto</span>
                    <div className="font-medium text-slate-700">
                        {projectTitle || <span className="text-slate-300 italic font-normal">Título do Projeto...</span>}
                    </div>
                </div>
            </div>

            {/* Main Tables - Iterating Categories */}
            <div className="flex-1 space-y-8">
                {CATEGORIES.map(category => {
                    const catItems = items.map((item, i) => ({...item, idx: i})).filter(i => i.category === category);
                    
                    return (
                        <div key={category}>
                            <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3 group no-print">
                                <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">{category}</h3>
                                <button onClick={() => addItem(category)} className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-600 hover:bg-indigo-50 p-1 rounded">
                                    <Plus size={14} />
                                </button>
                            </div>
                             {/* For Print: Just show header without button */}
                             <div className="hidden print:block border-b border-slate-200 pb-2 mb-3">
                                <h3 className="font-bold text-slate-800 uppercase tracking-wider text-xs">{category}</h3>
                            </div>
                            
                            {catItems.length > 0 ? (
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="text-slate-400 text-[10px] uppercase text-left tracking-wide">
                                            <th className="font-semibold py-2 w-[55%] pl-2">Descrição</th>
                                            <th className="font-semibold py-2 w-[10%] text-center">Qtd</th>
                                            <th className="font-semibold py-2 w-[15%] text-right">Unitário</th>
                                            <th className="font-semibold py-2 w-[15%] text-right pr-2">Total</th>
                                            <th className="w-5 no-print"></th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {catItems.map((item) => (
                                            <tr key={item.idx} className="group hover:bg-slate-50 transition-colors">
                                                <td className="py-1 pl-2">
                                                    <input 
                                                        type="text" 
                                                        value={item.description}
                                                        onChange={(e) => updateItem(item.idx, 'description', e.target.value)}
                                                        className="w-full bg-transparent border-none p-1 focus:ring-0 text-slate-700 font-medium placeholder-slate-300 text-sm"
                                                        placeholder="Item..."
                                                    />
                                                </td>
                                                <td className="py-1 px-1">
                                                    <input 
                                                        type="number" 
                                                        value={item.quantity}
                                                        onChange={(e) => updateItem(item.idx, 'quantity', parseFloat(e.target.value) || 0)}
                                                        className="w-full bg-transparent border-none p-1 focus:ring-0 text-center text-slate-600 text-sm"
                                                    />
                                                </td>
                                                <td className="py-1 px-1">
                                                    <input 
                                                        type="number" 
                                                        value={item.rate}
                                                        onChange={(e) => updateItem(item.idx, 'rate', parseFloat(e.target.value) || 0)}
                                                        className="w-full bg-transparent border-none p-1 focus:ring-0 text-right text-slate-600 text-sm"
                                                    />
                                                </td>
                                                <td className="py-1 text-right font-medium text-slate-800 pr-2 text-sm">
                                                    {item.total.toLocaleString('pt-BR', { style: 'currency', currency: settings.currency })}
                                                </td>
                                                <td className="py-1 text-center no-print">
                                                    <button onClick={() => removeItem(item.idx)} className="text-rose-200 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                                                        <Trash2 size={12} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="text-xs text-slate-300 italic py-2 pl-2 border-l-2 border-slate-100">Sem itens nesta categoria.</div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Totals Section */}
            <div className="mt-12 flex justify-end break-inside-avoid">
                <div className="w-72 space-y-2">
                    <div className="flex justify-between text-slate-500 text-sm">
                        <span>Subtotal</span>
                        <span>{financials.subtotal.toLocaleString('pt-BR', { style: 'currency', currency: settings.currency })}</span>
                    </div>
                    
                    {settings.discount > 0 && (
                        <div className="flex justify-between text-rose-500 text-sm">
                            <span>Desconto</span>
                            <span>- {settings.discount.toLocaleString('pt-BR', { style: 'currency', currency: settings.currency })}</span>
                        </div>
                    )}
                    
                    <div className="flex justify-between text-slate-500 text-sm border-b border-slate-200 pb-3 mb-1">
                        <span>Impostos ({settings.taxRate}%)</span>
                        <span>{financials.taxAmount.toLocaleString('pt-BR', { style: 'currency', currency: settings.currency })}</span>
                    </div>
                    
                    <div className="flex justify-between text-slate-900 font-bold text-xl bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <span>Total Geral</span>
                        <span>{financials.total.toLocaleString('pt-BR', { style: 'currency', currency: settings.currency })}</span>
                    </div>
                </div>
            </div>

            {/* Notes & Terms */}
            <div className="mt-12 border-t border-slate-100 pt-8 break-inside-avoid">
                <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                    <FileText size={14} /> Termos e Condições
                </h4>
                <textarea 
                    value={settings.notes}
                    onChange={(e) => setSettings({...settings, notes: e.target.value})}
                    className="w-full text-xs text-slate-500 bg-transparent border-none resize-none focus:ring-0 p-0 leading-relaxed h-24"
                />
            </div>

            {/* Signatures */}
            <div className="mt-20 grid grid-cols-2 gap-20 break-inside-avoid">
                <div className="border-t border-slate-300 pt-3">
                    <p className="text-sm font-bold text-slate-800">Estúdio Alex</p>
                    <p className="text-xs text-slate-400">Prestador de Serviço</p>
                </div>
                <div className="border-t border-slate-300 pt-3">
                    <p className="text-sm font-bold text-slate-800">{clientName || 'Cliente'}</p>
                    <p className="text-xs text-slate-400">Aprovação</p>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

const PlaneIcon = ({size, className}: {size:number, className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 8h20M2 16h20M12 2v20"/></svg>
)
const BookIcon = ({size, className}: {size:number, className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
)
