import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe,
  BarChart3,
  ArrowRight,
  Menu,
  X,
  Layers,
  Play,
  DollarSign,
  Coins,
  PieChart,
  Rocket,
  CandlestickChart,
  Activity,
  Cpu,
} from 'lucide-react';
import { AtlasBrandLockup } from './components/AtlasLogo';

const BelowFoldSections = lazy(() => import('./components/BelowFoldSections'));
const CheckoutLeadModal = lazy(() => import('./components/CheckoutLeadModal'));
const LeadsRecoveryModal = lazy(() => import('./components/LeadsRecoveryModal'));

type AssetChip = {
  category: string;
  label: string;
  iconBg: string;
  icon: typeof DollarSign;
};

const assetRowOne: AssetChip[] = [
  { category: 'Ativo', label: 'Dolarização', iconBg: 'bg-amber-600/90', icon: DollarSign },
  { category: 'Ativo', label: 'Criptomoedas', iconBg: 'bg-orange-500', icon: Coins },
  { category: 'Ativo', label: 'Commodities', iconBg: 'bg-yellow-600', icon: Layers },
  { category: 'Ativo', label: 'ETFs Internacionais', iconBg: 'bg-blue-500', icon: PieChart },
  { category: 'Ativo', label: 'Índices Globais', iconBg: 'bg-emerald-600', icon: Activity },
  { category: 'Ativo', label: 'Big Techs & IA', iconBg: 'bg-violet-500', icon: Cpu },
];

const assetRowTwo: AssetChip[] = [
  { category: 'Mercado', label: 'IPOs', iconBg: 'bg-rose-600', icon: Rocket },
  { category: 'Mercado', label: 'Ações Americanas', iconBg: 'bg-blue-600', icon: BarChart3 },
  { category: 'Mercado', label: 'Long Trade', iconBg: 'bg-teal-600', icon: TrendingUp },
  { category: 'Mercado', label: 'Day Trade', iconBg: 'bg-emerald-500', icon: CandlestickChart },
  { category: 'Mercado', label: 'Forex & Moedas', iconBg: 'bg-indigo-500', icon: Globe },
  { category: 'Mercado', label: 'Ouro & Futuros', iconBg: 'bg-yellow-500', icon: Zap },
];

function AssetMarqueeRow({
  items,
  direction,
}: {
  items: AssetChip[];
  direction: 'left' | 'right';
}) {
  const repeated = [...items, ...items];
  return (
    <div className="flex overflow-hidden select-none group">
      <div
        className={`flex shrink-0 gap-3 sm:gap-4 py-1 w-max group-hover:[animation-play-state:paused] ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex items-center gap-3 pl-2.5 pr-5 sm:pl-3 sm:pr-6 py-2 sm:py-2.5 rounded-full bg-[#121418] border border-white/[0.07] hover:border-yellow-400/35 transition-colors shrink-0 shadow-sm"
          >
            <div
              className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full ${item.iconBg} flex items-center justify-center text-white shrink-0 shadow-inner`}
            >
              <item.icon className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="block text-[10px] sm:text-[11px] text-slate-400 font-medium">
                {item.category}
              </span>
              <span className="block text-xs sm:text-sm font-bold text-white whitespace-nowrap">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [vslOpen, setVslOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [leadsModalOpen, setLeadsModalOpen] = useState(false);
  const mouseGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('leads') === '1') {
      setLeadsModalOpen(true);
    }
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !mouseGlowRef.current) return;
      mouseGlowRef.current.style.opacity = '1';
      mouseGlowRef.current.style.setProperty('--mx', `${e.clientX}px`);
      mouseGlowRef.current.style.setProperty('--my', `${e.clientY}px`);
    };
    const handlePointerLeave = () => {
      if (mouseGlowRef.current) {
        mouseGlowRef.current.style.opacity = '0';
      }
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Preload below-the-fold chunk and checkout modal right after initial paint
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const preload = () => {
      void import('./components/BelowFoldSections');
      void import('./components/CheckoutLeadModal');
    };
    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(preload, { timeout: 300 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(preload, 50);
    return () => window.clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    void import('./components/BelowFoldSections').then(() => {
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  const handleCTA = () => {
    scrollToSection('pricing');
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0A0A0B] text-slate-200 font-sans selection:bg-yellow-500/30">
      {/* Subtle yellow cursor-following ambient glow (strictly behind content) */}
      <div
        ref={mouseGlowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(380px circle at var(--mx, -999px) var(--my, -999px), rgba(250, 204, 21, 0.22), transparent 72%)',
        }}
      />
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0A0B]/92 backdrop-blur-md py-2.5 sm:py-3 border-b border-slate-800/90'
            : 'bg-transparent py-4 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center md:grid md:grid-cols-[1fr_auto_1fr] gap-4 lg:gap-8">
          <a href="#" aria-label="Atlas Club Intelligence — Início" className="shrink-0 justify-self-start">
            <AtlasBrandLockup />
          </a>

          <div className="hidden md:flex items-center justify-self-center gap-8 lg:gap-10 text-sm font-medium text-zinc-400">
            <a
              href="#mechanism"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('mechanism');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Mecanismo
            </a>
            <a
              href="#toolkit"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('toolkit');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Ferramentas
            </a>
            <a
              href="#deliverables"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('deliverables');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Entregas
            </a>
            <a
              href="#faq"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('faq');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </div>

          <div className="hidden md:flex items-center justify-self-end shrink-0">
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pricing');
              }}
              className="bg-yellow-400 text-zinc-950 font-semibold text-sm px-5 py-2 rounded-full hover:bg-yellow-300 transition-colors shadow-lg shadow-yellow-500/20 whitespace-nowrap shrink-0"
            >
              Obter Acesso
            </a>
          </div>

          <button
            className="md:hidden p-2 -mr-2 text-white rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0B]/98 backdrop-blur-md flex flex-col items-center justify-center gap-6 px-6 text-xl font-semibold md:hidden">
          <a
            href="#mechanism"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              scrollToSection('mechanism');
            }}
            className="py-2 text-slate-200 hover:text-yellow-400 transition-colors"
          >
            Mecanismo
          </a>
          <a
            href="#toolkit"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              scrollToSection('toolkit');
            }}
            className="py-2 text-slate-200 hover:text-yellow-400 transition-colors"
          >
            Ferramentas
          </a>
          <a
            href="#deliverables"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              scrollToSection('deliverables');
            }}
            className="py-2 text-slate-200 hover:text-yellow-400 transition-colors"
          >
            Entregas
          </a>
          <a
            href="#faq"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              scrollToSection('faq');
            }}
            className="py-2 text-slate-200 hover:text-yellow-400 transition-colors"
          >
            FAQ
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              setIsMenuOpen(false);
              scrollToSection('pricing');
            }}
            className="mt-2 bg-yellow-400 text-zinc-950 px-8 py-3 rounded-full font-bold text-base shadow-lg shadow-yellow-500/20"
          >
            Obter Acesso
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-24 lg:pb-16 bg-[#0A0A0B]/75 overflow-hidden">

        <div className="max-w-4xl lg:max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[1.75rem] leading-[1.15] sm:text-4xl md:text-[2.6rem] lg:text-5xl font-extrabold text-white tracking-tight mb-4 sm:mb-5">
            Pare de Adivinhar. <br />
            <span className="bg-gradient-to-r from-yellow-300 to-yellow-500 bg-clip-text text-transparent">
              Comece a Executar com Precisão.
            </span>
          </h1>

          {/* VSL Presentation Container */}
          <div className="mb-4 sm:mb-5 max-w-xl lg:max-w-2xl mx-auto">
            <div className="relative aspect-video bg-[#111114] rounded-2xl sm:rounded-3xl border border-white/10 overflow-hidden">
              {!vslOpen ? (
                <button
                  type="button"
                  onClick={() => setVslOpen(true)}
                  className="absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center p-4 sm:p-6 group cursor-pointer hover:bg-white/[0.02] transition-colors overflow-hidden"
                >
                  <picture aria-hidden="true" className="absolute inset-0 pointer-events-none">
                    <source srcSet="/assets/optimized/atlas-dashboard.webp" type="image/webp" />
                    <img
                      src="/assets/optimized/atlas-dashboard.webp"
                      alt=""
                      width={1152}
                      height={648}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-28 transition-opacity"
                    />
                  </picture>
                  <div className="relative z-10 w-12 h-12 sm:w-16 sm:h-16 bg-yellow-400 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Play className="text-zinc-950 w-5 h-5 sm:w-7 sm:h-7 fill-current ml-0.5 sm:ml-1" />
                  </div>
                  <p className="relative z-10 mt-2.5 sm:mt-3 text-white font-semibold text-sm sm:text-base">
                    Veja a Plataforma por Dentro
                  </p>
                  <p className="relative z-10 text-slate-300 text-[11px] sm:text-xs mt-1 max-w-md">
                    Como 130+ fontes viram uma leitura consolidada em 30 segundos
                  </p>
                </button>
              ) : (
                <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-between bg-[#0F0F12] text-left overflow-y-auto">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-yellow-400 uppercase tracking-wider">
                      <Zap className="w-3.5 h-3.5" /> Resumo da Apresentação
                    </span>
                    <button
                      type="button"
                      onClick={() => setVslOpen(false)}
                      className="text-[11px] sm:text-xs text-slate-400 hover:text-white px-2.5 py-1 rounded-lg border border-slate-800 cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 my-auto py-2">
                    {[
                      {
                        num: '01',
                        title: 'A Luna em 30 Segundos',
                        desc: '130+ fontes, notícias e livro de ofertas cruzados em tempo real.',
                      },
                      {
                        num: '02',
                        title: 'Demo Real + Filtro de Ruído',
                        desc: 'Quando existe convergência real — e quando ficar de fora.',
                      },
                      {
                        num: '03',
                        title: 'Concierge + 7 Dias Grátis',
                        desc: 'Analista para travar seu risco. Sem cartão — liberado no WhatsApp.',
                      },
                    ].map((step) => (
                      <div
                        key={step.num}
                        className="p-2.5 sm:p-3 rounded-xl bg-white/[0.03] border border-slate-800"
                      >
                        <div className="text-yellow-400 font-bold text-[11px] mb-0.5">{step.num}</div>
                        <div className="text-white font-semibold text-xs mb-1">
                          {step.title}
                        </div>
                        <p className="text-slate-400 text-[11px] leading-snug">
                          {step.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={handleCTA}
                      className="px-4 py-2 bg-yellow-400 text-zinc-950 rounded-xl font-bold text-xs hover:bg-yellow-300 transition-colors cursor-pointer"
                    >
                      Liberar Acesso ao Teste de 7 Dias
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className="text-xs sm:text-sm md:text-[15px] lg:text-base text-slate-400 max-w-lg md:max-w-xl mx-auto mb-5 sm:mb-6 leading-relaxed">
            A <span className="text-white font-semibold">Luna</span>, IA do{' '}
            <span className="text-white font-semibold">Atlas Club</span>, cruza{' '}
            <span className="text-white font-semibold">
              notícias globais, livro de ofertas e 130+ fontes institucionais
            </span>{' '}
            <span className="text-slate-300">
              (como Bloomberg, Goldman Sachs, J.P. Morgan, BlackRock e grandes fundos)
            </span>{' '}
            — entregando em <span className="text-white font-semibold">30 segundos</span> o consenso
            final para{' '}
            <span className="text-white font-semibold">se posicionar antes do varejo.</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 max-w-md sm:max-w-none mx-auto">
            <button
              onClick={handleCTA}
              className="w-full sm:w-auto px-6 py-3 sm:px-7 sm:py-3.5 bg-yellow-400 text-zinc-950 rounded-xl font-bold text-sm sm:text-base hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2 group cursor-pointer whitespace-nowrap"
            >
              <span>Teste Grátis de 7 Dias</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
            <div className="flex items-center justify-center gap-2 text-slate-500 text-xs sm:text-sm">
              <ShieldCheck className="w-4 h-4 text-yellow-400 shrink-0" />
              <span>Sem compromisso. Cancele a qualquer momento.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Asset Marquee Carousel */}
      <section
        aria-label="Ativos e mercados monitorados"
        className="relative z-10 py-5 sm:py-7 bg-[#0A0A0B]/75 border-t border-white/[0.05] overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#0A0A0B] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#0A0A0B] to-transparent z-10" />

        <div className="space-y-2.5 sm:space-y-3">
          <AssetMarqueeRow items={assetRowOne} direction="left" />
          <AssetMarqueeRow items={assetRowTwo} direction="right" />
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[600px] bg-[#0D0D10]" aria-hidden="true" />}>
        <BelowFoldSections onOpenCheckout={() => setCheckoutModalOpen(true)} />
      </Suspense>

      {checkoutModalOpen && (
        <Suspense fallback={null}>
          <CheckoutLeadModal
            open={checkoutModalOpen}
            onClose={() => setCheckoutModalOpen(false)}
          />
        </Suspense>
      )}

      {leadsModalOpen && (
        <Suspense fallback={null}>
          <LeadsRecoveryModal
            open={leadsModalOpen}
            onClose={() => setLeadsModalOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
