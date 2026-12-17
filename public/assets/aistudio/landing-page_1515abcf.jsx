import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Globe, 
  ChevronRight, 
  CheckCircle2, 
  BarChart3, 
  Lock, 
  ArrowRight,
  Menu,
  X,
  MessageSquare,
  Users,
  Layers,
  ArrowUpRight
} from 'lucide-react';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTA = () => {
    window.location.href = "#pricing";
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0A0A0B]/90 backdrop-blur-md py-3 border-b border-slate-800' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BarChart3 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">ALPHA<span className="text-blue-500">HUB</span></span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#mechanism" className="hover:text-white transition-colors">Mecanismo</a>
            <a href="#deliverables" className="hover:text-white transition-colors">Entregas</a>
            <a href="#pricing" className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">Obter Acesso</a>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0B] flex flex-col items-center justify-center gap-8 text-2xl font-semibold">
          <a href="#mechanism" onClick={() => setIsMenuOpen(false)}>Mecanismo</a>
          <a href="#deliverables" onClick={() => setIsMenuOpen(false)}>Entregas</a>
          <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-blue-500">Obter Acesso</a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Globe className="w-3 h-3" /> Inteligência de Grau Institucional
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-8">
            Pare de Adivinhar. <br />
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">Comece a Executar.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Acesse o consenso de mais de 100 instituições financeiras globais. Filtramos o ruído do mercado para entregar a você a decisão final, mastigada e pronta para execução.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={handleCTA}
              className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-500 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-600/20"
            >
              Comece seu Teste Grátis de 7 Dias <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <span>Sem compromisso. Cancele a qualquer momento.</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Mechanism - Detailed Logic */}
      <section id="mechanism" className="py-24 bg-[#0F0F11]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">A Engenharia do <span className="text-blue-500">Consenso</span></h2>
            <p className="text-slate-400 text-lg max-w-3xl mx-auto">
              Investidores de varejo perdem dinheiro porque seguem a opinião de um único analista. Nós eliminamos o risco individual através da convergência de dados.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { 
                step: "01", 
                title: "Captura Raw", 
                desc: "Monitoramos o Order Flow de corretoras Tier-1 e movimentações de baleias via blockchain em tempo real.", 
                icon: Globe 
              },
              { 
                step: "02", 
                title: "Cruzamento", 
                desc: "Cruzamos a análise fundamentalista institucional com a análise de volume on-chain.", 
                icon: Layers 
              },
              { 
                step: "03", 
                title: "Filtragem", 
                desc: "Nosso algoritmo remove a volatilidade e as armadilhas de liquidez (fake-outs) do varejo.", 
                icon: Zap 
              },
              { 
                step: "04", 
                title: "Sinal Final", 
                desc: "Você recebe apenas a decisão final: Ativo, Ponto de Entrada, Alvo e Stop.", 
                icon: TrendingUp 
              },
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-3xl bg-[#161618] border border-slate-800 hover:border-blue-500/50 transition-all group">
                <span className="absolute top-4 right-6 text-5xl font-black text-slate-800 group-hover:text-blue-900/30 transition-colors">{item.step}</span>
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 mb-6">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Por que o Alpha Hub é Superior?</h2>
            <p className="text-slate-400">A diferença entre a sorte e a estatística.</p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-[#0F0F11]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/50">
                  <th className="p-6 text-slate-400 font-medium">Critério</th>
                  <th className="p-6 text-slate-400 font-medium">Investidor Comum / Gurus</th>
                  <th className="p-6 text-blue-400 font-bold">Alpha Hub Intelligence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {[
                  { c: "Fonte de Dados", v1: "YouTube, Twitter, Notícias", v2: "Fluxo Institucional e Order Flow" },
                  { c: "Base de Decisão", v1: "Emoção e 'Hype'", v2: "Convergência de Dados Reais" },
                  { c: "Tempo de Reação", v1: "Reage após a alta (atrasado)", v2: "Antecipa a acumulação (antecipado)" },
                  { c: "Risco", v1: "Exposição a 'Pump & Dump'", v2: "Gestão baseada em liquidez real" },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-6 text-slate-300 font-medium">{row.c}</td>
                    <td className="p-6 text-slate-500">{row.v1}</td>
                    <td className="p-6 text-white font-semibold">{row.v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Concierge Section */}
      <section className="py-24 bg-blue-600">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Acompanhamento Humano: <br />
              <span className="text-blue-200">Seu Concierge de Execução.</span>
            </h2>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed">
              Dados são essenciais, mas a execução é onde o dinheiro é ganho. Você não terá apenas um portal; você terá um <strong>Analista de Conta exclusivo</strong> para garantir que você execute cada sinal da forma correta, ajustando a operação ao tamanho da sua banca.
            </p>
            <div className="space-y-4">
              {[
                "Validação de ordens via WhatsApp/Telegram",
                "Ajuste de risco personalizado para seu capital",
                "Suporte técnico na operação dos ativos",
                "Acesso direto à mesa de operações"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 className="w-5 h-5 text-blue-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center text-blue-600 font-bold">JD</div>
                <div>
                  <h4 className="text-white font-bold">João Diretor</h4>
                  <p className="text-blue-200 text-xs">Seu Concierge de Execução</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-white/20 p-3 rounded-2xl rounded-tl-none text-sm text-white max-w-[80%]">
                  "O Consenso acabou de disparar compra para BTC com 92% de convicção. Vamos montar sua ordem agora?"
                </div>
                <div className="bg-blue-800 p-3 rounded-2xl rounded-tr-none text-sm text-white max-w-[80%] ml-auto text-right">
                  "Sim, quanto devo alocar?"
                </div>
                <div className="bg-white/20 p-3 rounded-2xl rounded-tl-none text-sm text-white max-w-[80%]">
                  "Para sua banca, recomendo 15% de exposição. Vou te guiar no stop agora."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables - Detailed like Clube Acionista */}
      <section id="deliverables" className="py-24 bg-[#0A0A0B]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">O que você recebe</h2>
            <p className="text-slate-400">Tudo o que você precisa para operar como um fundo institucional.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Portal de Inteligência", 
                desc: "Acesso ao dashboard de consenso onde você visualiza a convicção de cada ativo em tempo real.", 
                icon: BarChart3,
                features: ["Sinais de Compra/Venda", "Alvos de Lucro", "Stop Loss Técnico"]
              },
              { 
                title: "Relatórios Diários", 
                desc: "Análises profundas enviadas todas as manhãs com as tendências de liquidez do dia.", 
                icon: Layers,
                features: ["Análise de Volume", "Sentimento Institucional", "Alertas de Volatilidade"]
              },
              { 
                title: "Concierge Dedicado", 
                desc: "Um analista humano para tirar dúvidas e validar a execução de cada operação.", 
                icon: MessageSquare,
                features: ["Suporte via WhatsApp", "Ajuste de Banca", "Validação de Ordens"]
              },
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#0F0F11] border border-slate-800 hover:border-blue-500/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 mb-6">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">{item.desc}</p>
                <ul className="space-y-3">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-500" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0F0F11]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Quem já opera com o <span className="text-blue-500">Consenso</span></h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                name: "Ricardo M.", 
                role: "Investidor Privado", 
                text: "Sempre dependi de gurus do YouTube e perdi muito dinheiro. O Alpha Hub mudou meu jogo porque agora eu vejo o que as instituições estão fazendo, não o que o guru acha.",
                profit: "+24% em 30 dias"
              },
              { 
                name: "Ana Paula S.", 
                role: "Trader Independente", 
                text: "O diferencial para mim foi o Concierge. Ter alguém para validar se eu estava montando a ordem certa me deu a confiança que eu nunca tive operando sozinha.",
                profit: "+18% em 30 dias"
              },
              { 
                name: "Marcos V.", 
                role: "Empresário", 
                text: "Não tenho tempo para estudar gráficos. Recebo o sinal, falo com meu analista e executo. É a primeira vez que sinto que tenho a vantagem do mercado.",
                profit: "+31% em 30 dias"
              },
            ].map((t, i) => (
              <div key={i} className="p-8 rounded-3xl bg-[#161618] border border-slate-800 relative">
                <div className="flex items-center gap-1 text-green-400 text-xs font-bold mb-4">
                  <ArrowUpRight className="w-3 h-3" /> {t.profit}
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700"></div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{t.name}</h4>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Trial Section */}
      <section id="pricing" className="py-24 bg-gradient-to-b from-[#0A0A0B] to-[#0F0F11]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative p-1 rounded-[32px] bg-gradient-to-br from-blue-600 via-blue-400 to-blue-800 shadow-2xl shadow-blue-600/20">
            <div className="bg-[#0A0A0B] rounded-[30px] p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Entre para o Alpha Hub</h2>
              <p className="text-slate-400 mb-10 text-lg">Acesso total ao Portal de Inteligência, Consenso e Concierge Dedicado.</p>
              
              <div className="flex flex-col items-center justify-center mb-10">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-slate-500 text-2xl line-through">$1,200</span>
                  <span className="text-6xl font-extrabold text-white">$840</span>
                  <span className="text-slate-400 text-xl">/ano</span>
                </div>
                <p className="text-blue-400 font-medium">Cobrado anualmente após o teste</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-left mb-10 max-w-2xl mx-auto">
                {[
                  "Relatórios Diários de Consenso",
                  "Rastreador de Carteiras de Baleias",
                  "Sistema de Alertas Institucionais",
                  "Analista de Conta Exclusivo",
                  "Acesso a Corretoras Internacionais",
                  "Teste Grátis de 7 Dias Sem Risco"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={handleCTA}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-xl hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-3 group"
              >
                Começar Meu Teste Grátis de 7 Dias <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <p className="mt-6 text-slate-500 text-sm">
                Checkout seguro via Hotmart. Sem cobranças até o 8º dia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
              <BarChart3 className="text-white w-3 h-3" />
            </div>
            <span className="text-sm font-bold text-white">ALPHA HUB</span>
          </div>
          <div className="text-slate-500 text-xs text-center md:text-right">
            © 2026 Alpha Hub Intelligence. Todos os direitos reservados. <br />
            Investimentos envolvem risco. Resultados passados não garantem resultados futuros.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;