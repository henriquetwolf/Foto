
import React from 'react';
import { 
  ArrowRight, CheckCircle2, X, Layout, 
  Camera, DollarSign, Image, Sparkles, 
  Wand2, TrendingUp, Minus
} from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  return (
    <div className="bg-white min-h-screen font-sans text-neutral-900 overflow-x-hidden selection:bg-neutral-900 selection:text-white">
      
      {/* 1. HEADER / NAV */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-neutral-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                <Camera size={20} className="text-white" strokeWidth={1.5} />
            </div>
            <span className="text-2xl font-bold tracking-tighter text-neutral-900">LensOS</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-medium text-neutral-500">
            <a href="#solucao" className="hover:text-black transition-colors">Solução</a>
            <a href="#recursos" className="hover:text-black transition-colors">Recursos</a>
            <a href="#precos" className="hover:text-black transition-colors">Investimento</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={onLogin}
              className="text-sm font-medium text-neutral-500 hover:text-black px-4 py-2 transition-colors"
            >
              Login
            </button>
            <button 
              onClick={onLogin}
              className="bg-black hover:bg-neutral-800 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all"
            >
              Acessar
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="pt-40 pb-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Copy */}
            <div className="text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 text-neutral-500 text-[10px] font-bold uppercase tracking-widest mb-8">
                    Sistema Operacional de Estúdio
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 leading-[1.1] mb-8 tracking-tighter">
                    A arte é sua.<br/>
                    <span className="text-neutral-400">O negócio é nosso.</span>
                </h1>
                
                <p className="text-xl text-neutral-500 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0 font-light">
                    O LensOS elimina o caos administrativo para que você foque no que importa: a fotografia.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <button 
                        onClick={onLogin}
                        className="w-full sm:w-auto px-10 py-4 bg-black text-white rounded-full font-medium text-lg hover:bg-neutral-800 transition-all flex items-center justify-center gap-2"
                    >
                        Começar Grátis <ArrowRight size={18} strokeWidth={1.5} />
                    </button>
                    <button onClick={onLogin} className="w-full sm:w-auto px-10 py-4 bg-white text-neutral-900 border border-neutral-200 rounded-full font-medium text-lg hover:bg-neutral-50 transition-all flex items-center justify-center gap-2">
                        Ver Demo
                    </button>
                </div>
                <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-sm text-neutral-400">
                    <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-neutral-900"/> Sem cartão de crédito</span>
                    <span className="flex items-center gap-2"><CheckCircle2 size={14} className="text-neutral-900"/> Setup em 2 minutos</span>
                </div>
            </div>

            {/* Right Column: Monochrome Visual Composition */}
            <div className="relative mt-12 lg:mt-0 h-[600px] w-full hidden md:block perspective-1000">
                
                {/* 1. Base Screen: Financial Dashboard (Grayscale) */}
                <div className="absolute top-12 left-0 w-[90%] bg-white rounded-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-neutral-200 p-8 z-10 transform rotate-y-6 transition-transform hover:rotate-y-0 duration-700">
                    <div className="flex justify-between items-center mb-8 border-b border-neutral-100 pb-4">
                         <div className="flex gap-2 opacity-30">
                             <div className="w-3 h-3 rounded-full bg-black"></div>
                             <div className="w-3 h-3 rounded-full bg-black"></div>
                             <div className="w-3 h-3 rounded-full bg-black"></div>
                         </div>
                         <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Financeiro</div>
                    </div>
                    <div className="grid grid-cols-2 gap-6 mb-8">
                        <div>
                            <p className="text-xs text-neutral-400 mb-2 font-medium uppercase tracking-wide">Receita</p>
                            <div className="text-3xl font-light text-neutral-900">R$ 42.500</div>
                        </div>
                        <div>
                            <p className="text-xs text-neutral-400 mb-2 font-medium uppercase tracking-wide">Líquido</p>
                            <div className="text-3xl font-light text-neutral-900">R$ 28.100</div>
                        </div>
                    </div>
                    {/* Minimalist Chart */}
                    <div className="h-40 w-full flex items-end justify-between gap-2">
                         {[40, 65, 30, 85, 55, 70, 45].map((h, i) => (
                             <div key={i} className="w-full bg-neutral-100 rounded-sm relative group">
                                 <div 
                                    className="absolute bottom-0 w-full bg-neutral-900 rounded-sm transition-all duration-500"
                                    style={{ height: `${h}%` }}
                                 ></div>
                             </div>
                         ))}
                    </div>
                </div>

                {/* 2. Floating Screen: Smart Quote AI (Dark Mode) */}
                <div className="absolute -right-4 top-10 w-[60%] bg-neutral-900 text-white rounded-xl shadow-2xl border border-neutral-700 p-6 z-20 transform translate-y-8 hover:-translate-y-2 transition-transform duration-500">
                     <div className="flex items-center gap-3 mb-6">
                        <div className="p-2 bg-neutral-800 rounded-lg text-neutral-200">
                            <Wand2 size={16} />
                        </div>
                        <div>
                            <div className="text-sm font-medium">Orçamento IA</div>
                        </div>
                     </div>
                     
                     <div className="space-y-4 mb-6">
                        <div className="bg-neutral-800 p-4 rounded-lg">
                            <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-2">Prompt</div>
                            <div className="text-sm text-neutral-300 font-light italic leading-relaxed">"Casamento ao ar livre, 150 convidados, drone e álbum fine art..."</div>
                        </div>
                        
                        <div className="space-y-3 pt-2">
                             <div className="flex justify-between text-xs border-b border-neutral-800 pb-2 text-neutral-400">
                                 <span>Cobertura 10h</span>
                                 <span className="text-white">R$ 4.500</span>
                             </div>
                             <div className="flex justify-between text-xs border-b border-neutral-800 pb-2 text-neutral-400">
                                 <span>Drone 4K</span>
                                 <span className="text-white">R$ 1.200</span>
                             </div>
                             <div className="flex justify-between text-xs border-b border-neutral-800 pb-2 text-neutral-400">
                                 <span>Álbum Fine Art</span>
                                 <span className="text-white">R$ 1.800</span>
                             </div>
                        </div>
                     </div>
                     
                     <div className="bg-white text-black rounded-lg p-3 text-center font-bold text-sm">
                         Aprovar Proposta
                     </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. REALITY CHECK (Problem vs Solution) - High Contrast */}
      <section className="py-24 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6 tracking-tight">Caos vs. Controle</h2>
                <p className="text-neutral-500 max-w-2xl mx-auto font-light text-lg">
                    A diferença entre um amador e um profissional está na organização.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-0 shadow-2xl rounded-3xl overflow-hidden">
                {/* The Problem Side (Light) */}
                <div className="bg-white p-12 md:p-16 relative">
                    <div className="inline-block bg-neutral-100 text-neutral-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-10">
                        O Jeito Antigo
                    </div>
                    <ul className="space-y-8">
                        <li className="flex items-start gap-6 group">
                            <X className="text-neutral-300 group-hover:text-red-500 transition-colors shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-neutral-900 mb-1">Orçamentos no WhatsApp</h4>
                                <p className="text-sm text-neutral-500 font-light leading-relaxed">Sem formalidade. O cliente esquece o combinado e você perde o controle.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-6 group">
                            <X className="text-neutral-300 group-hover:text-red-500 transition-colors shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-neutral-900 mb-1">Cegueira Financeira</h4>
                                <p className="text-sm text-neutral-500 font-light leading-relaxed">Misturar conta pessoal com a do estúdio e nunca saber a margem real.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-6 group">
                            <X className="text-neutral-300 group-hover:text-red-500 transition-colors shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-neutral-900 mb-1">Links Expirados</h4>
                                <p className="text-sm text-neutral-500 font-light leading-relaxed">WeTransfer expirando e clientes pedindo fotos de 2021.</p>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* The Solution Side (Dark) */}
                <div className="bg-black p-12 md:p-16 relative text-white">
                    <div className="inline-block bg-neutral-800 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-10 border border-neutral-700">
                        LensOS
                    </div>
                    <ul className="space-y-8">
                        <li className="flex items-start gap-6">
                            <CheckCircle2 className="text-white shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-white mb-1">Propostas de Alto Padrão</h4>
                                <p className="text-sm text-neutral-400 font-light leading-relaxed">Links elegantes onde o cliente aprova e assina contrato digitalmente.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-6">
                            <CheckCircle2 className="text-white shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-white mb-1">DRE em Tempo Real</h4>
                                <p className="text-sm text-neutral-400 font-light leading-relaxed">Saiba exatamente seu lucro líquido a cada job finalizado.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-6">
                            <CheckCircle2 className="text-white shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-white mb-1">Galeria Vitalícia</h4>
                                <p className="text-sm text-neutral-400 font-light leading-relaxed">Portal do cliente com seleção de fotos, vendas de extras e downloads.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* 4. VALUE PROPOSITION (Minimal Grid) */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                title: "Centralização", 
                desc: "CRM, Agenda e Financeiro no mesmo lugar. Abandone as 5 abas abertas.",
                icon: Layout
              },
              { 
                title: "Liquidez", 
                desc: "Orçamentos aprovados mais rápido significam dinheiro na conta mais cedo.",
                icon: DollarSign
              },
              { 
                title: "Experiência", 
                desc: "Surpreenda seu cliente com uma jornada digital, organizada e premium.",
                icon: Sparkles
              }
            ].map((item, i) => (
              <div key={i} className="group p-8 border border-neutral-100 hover:border-black transition-colors rounded-xl bg-white">
                <div className="w-12 h-12 bg-neutral-50 text-black rounded-full flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-colors">
                  <item.icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3 tracking-tight">{item.title}</h3>
                <p className="text-neutral-500 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRICING (Sober & Elegant) */}
      <section id="precos" className="py-24 px-6 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">Investimento</h2>
                <p className="text-neutral-400 font-light">Simplificado. Sem taxas ocultas.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-center">
                
                {/* Starter */}
                <div className="bg-neutral-800/50 backdrop-blur border border-neutral-700 p-8 rounded-2xl text-neutral-300">
                    <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Starter</span>
                    </div>
                    <div className="mb-6 flex items-baseline gap-1">
                        <span className="text-4xl font-light text-white">R$ 97</span>
                        <span className="text-neutral-500 text-sm">/mês</span>
                    </div>
                    <ul className="space-y-4 mb-8 text-sm font-light">
                        <PricingItem text="CRM Essencial" />
                        <PricingItem text="5 Orçamentos/mês" />
                        <PricingItem text="50GB Armazenamento" />
                    </ul>
                    <button onClick={onLogin} className="w-full py-3 border border-neutral-600 rounded-full font-medium text-white hover:bg-neutral-800 transition-colors text-sm">
                        Começar Starter
                    </button>
                </div>

                {/* Studio (Featured - White on Black context) */}
                <div className="bg-white text-neutral-900 p-10 rounded-2xl shadow-2xl relative z-10 transform md:scale-105">
                    <div className="absolute top-0 right-0 bg-neutral-900 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg uppercase tracking-wider">Recomendado</div>
                    <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">Studio</span>
                    </div>
                    <div className="mb-6 flex items-baseline gap-1">
                        <span className="text-5xl font-light tracking-tighter">R$ 197</span>
                        <span className="text-neutral-400 text-sm">/mês</span>
                    </div>
                    <p className="text-neutral-500 text-sm mb-8 font-light border-b border-neutral-100 pb-8">
                        A escolha padrão para estúdios que buscam automação e inteligência.
                    </p>
                    <ul className="space-y-4 mb-10 text-sm">
                        <PricingItem text="CRM Ilimitado" highlighted />
                        <PricingItem text="IA Geradora de Orçamentos" highlighted />
                        <PricingItem text="Financeiro Completo" highlighted />
                        <PricingItem text="500GB Armazenamento" />
                    </ul>
                    <button onClick={onLogin} className="w-full py-4 bg-black text-white rounded-full font-bold hover:bg-neutral-800 transition-colors shadow-lg">
                        Testar 14 Dias Grátis
                    </button>
                </div>

                {/* Pro */}
                <div className="bg-neutral-800/50 backdrop-blur border border-neutral-700 p-8 rounded-2xl text-neutral-300">
                    <div className="mb-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Pro</span>
                    </div>
                    <div className="mb-6 flex items-baseline gap-1">
                        <span className="text-4xl font-light text-white">R$ 397</span>
                        <span className="text-neutral-500 text-sm">/mês</span>
                    </div>
                    <ul className="space-y-4 mb-8 text-sm font-light">
                        <PricingItem text="Múltiplos Usuários" />
                        <PricingItem text="Gestão de Produção" />
                        <PricingItem text="2TB Armazenamento" />
                        <PricingItem text="API e Integrações" />
                    </ul>
                    <button onClick={onLogin} className="w-full py-3 border border-neutral-600 rounded-full font-medium text-white hover:bg-neutral-800 transition-colors text-sm">
                        Falar com Consultor
                    </button>
                </div>
            </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-white border-t border-neutral-100 py-16 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                    <Camera size={16} className="text-white" />
                </div>
                <span className="text-lg font-bold tracking-tighter text-neutral-900">LensOS</span>
              </div>
              <div className="text-neutral-400 text-sm font-light">
                  © 2024 LensOS Tecnologia. Design for Photographers.
              </div>
              <div className="flex gap-8 text-sm font-medium text-neutral-500">
                  <a href="#" className="hover:text-black transition-colors">Legal</a>
                  <a href="#" className="hover:text-black transition-colors">Privacidade</a>
                  <a href="#" className="hover:text-black transition-colors">Ajuda</a>
              </div>
          </div>
      </footer>

    </div>
  );
};

// Helper Components
const PricingItem = ({text, highlighted = false}: {text: string, highlighted?: boolean}) => (
    <li className={`flex items-center gap-3 ${highlighted ? 'text-inherit font-medium' : 'text-inherit opacity-80'}`}>
        {highlighted ? (
             <div className="w-4 h-4 rounded-full bg-black text-white flex items-center justify-center shrink-0">
                 <CheckCircle2 size={10} />
             </div>
        ) : (
            <CheckCircle2 size={16} className="opacity-50 shrink-0" />
        )}
        {text}
    </li>
);
