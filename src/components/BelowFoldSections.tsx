import { useState } from 'react';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  Globe,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  XCircle,
  BarChart3,
  MessageSquare,
  Layers,
  ArrowUpRight,
  Search,
  Lock,
  CreditCard,
  Star,
  Users,
  Cpu,
} from 'lucide-react';
import { AtlasBrandLockup } from './AtlasLogo';

const comparisonRows = [
  {
    c: 'Fonte de Dados',
    v1: 'YouTube, Twitter e notícias atrasadas',
    v2: 'Notícias, Livro de Ofertas e 130+ Fontes ao vivo',
  },
  {
    c: 'Base de Decisão',
    v1: "Emoção e 'Hype'",
    v2: 'Convergência de Dados Reais',
  },
  {
    c: 'Tempo de Reação',
    v1: 'Reage após a alta (atrasado)',
    v2: 'Leitura simultânea em tempo real (antecipado)',
  },
  {
    c: 'Risco',
    v1: "Exposição a 'Pump & Dump'",
    v2: 'Gestão baseada em liquidez real',
  },
];

type BrokerItem = {
  name: string;
  desc: string;
  url: string;
  logo: string;
  iconBg: string;
};

const cryptoBrokers: BrokerItem[] = [
  {
    name: 'Binance',
    desc: 'Maior exchange de cripto do mundo',
    url: 'https://www.binance.com',
    logo: '/assets/brokers/binance.png',
    iconBg: 'bg-zinc-900 border-white/10 p-2',
  },
  {
    name: 'Coinbase',
    desc: 'Exchange regulamentada nos EUA',
    url: 'https://www.coinbase.com',
    logo: '/assets/brokers/coinbase.png',
    iconBg: 'bg-zinc-900 border-white/10 p-2',
  },
  {
    name: 'Bybit',
    desc: 'Plataforma de derivativos cripto',
    url: 'https://www.bybit.com',
    logo: '/assets/brokers/bybit.png',
    iconBg: 'bg-[#17171A] border-white/10 p-1.5',
  },
  {
    name: 'KuCoin',
    desc: 'Exchange global de criptoativos',
    url: 'https://www.kucoin.com',
    logo: '/assets/brokers/kucoin.png',
    iconBg: 'bg-[#009B72] border-white/15 p-1.5',
  },
];

const forexBrokers: BrokerItem[] = [
  {
    name: 'Hantec Markets',
    desc: 'Acesso a mercados globais',
    url: 'https://www.hmarkets.com',
    logo: '/assets/brokers/hantec.png',
    iconBg: 'bg-white border-white/20 p-2',
  },
  {
    name: 'XM',
    desc: 'Broker regulamentado globalmente',
    url: 'https://www.xm.com',
    logo: '/assets/brokers/xm.png',
    iconBg: 'bg-black border-white/10 p-1',
  },
  {
    name: 'Pepperstone',
    desc: 'Execução rápida, spreads baixos',
    url: 'https://pepperstone.com',
    logo: '/assets/brokers/pepperstone.png',
    iconBg: 'bg-white border-white/20 p-1.5',
  },
  {
    name: 'BlackBull Markets',
    desc: 'Broker ECN institucional',
    url: 'https://blackbull.com',
    logo: '/assets/brokers/blackbull.png',
    iconBg: 'bg-black border-white/10 p-1',
  },
  {
    name: 'Avenue',
    desc: 'Investimentos nos EUA',
    url: 'https://avenue.us',
    logo: '/assets/brokers/avenue.png',
    iconBg: 'bg-[#022A1E] border-white/10 p-1',
  },
];

function BrokerCard({ broker }: { broker: BrokerItem }) {
  return (
    <a
      href={broker.url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-full text-left flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-[#161410] hover:bg-[#1D1A13] border border-white/[0.07] hover:border-yellow-400/40 transition-colors group"
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
        <div
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 overflow-hidden border ${broker.iconBg}`}
        >
          <img
            src={broker.logo}
            alt={`Logo ${broker.name}`}
            width={44}
            height={44}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-bold text-white truncate group-hover:text-yellow-300 transition-colors">
            {broker.name}
          </div>
          <div className="text-xs sm:text-sm text-slate-400 truncate">{broker.desc}</div>
        </div>
      </div>
      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-yellow-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
    </a>
  );
}

const faqItems = [
  {
    q: 'Como funciona o teste grátis de 7 dias?',
    a: 'Você libera seu acesso completo imediatamente via Hotmart sem pagar nada hoje. São 7 dias inteiros para explorar o dashboard, testar o Rastreador de Oportunidades, conversar com o Concierge e participar da Comunidade Privada no WhatsApp. Se decidir não continuar, basta cancelar antes do 8º dia e nada será cobrado.',
  },
  {
    q: 'Qual a diferença entre o Atlas Club e os relatórios gratuitos das corretoras?',
    a: 'Os relatórios individuais ficam espalhados nos sites de dezenas de instituições — e o Atlas Club monitora exatamente essas fontes. A diferença é o que acontece depois da coleta: a Vega lê relatórios de mais de 130 fontes institucionais simultaneamente, cruza com notícias globais e livro de ofertas, calcula o grau de consenso e organiza tudo por ativo. O que levaria horas de leitura manual aparece em 30 segundos.',
  },
  {
    q: 'O Atlas Club é diferente de uma casa de análise tradicional?',
    a: 'Sim — e essa diferença é estrutural. Casas de análise tradicionais entregam a opinião isolada de um único analista, deixando você refém de um único viés. A Vega monitora onde mais de 130 bancos, gestoras e corretoras convergem e divergem ao vivo, cruzando com livro de ofertas e notícias globais para você enxergar o panorama completo e decidir com muito mais contexto.',
  },
  {
    q: 'O Atlas Club funciona para quem está começando ou não tem tempo de olhar gráficos?',
    a: 'Sim. O Atlas Club foi desenvolvido tanto para quem já opera quanto para quem trabalha ou toca uma empresa e não pode passar horas analisando relatórios. Você recebe a leitura objetiva (ativo, entrada, alvo e stop) e ainda conta com o Concierge humano para validar suas ordens e ajustar a trava de risco desde os primeiros dias.',
  },
  {
    q: 'Qual é o valor após o período de teste?',
    a: 'Somente após os 7 dias gratuitos é feita a cobrança anual de R$ 497/ano (com desconto sobre o valor padrão de R$ 997), podendo ser parcelada em até 12x no cartão ou paga à vista no Pix.',
  },
  {
    q: 'Quais mercados e corretoras posso utilizar?',
    a: 'Você acompanha oportunidades em ações americanas, criptomoedas, dólar, forex, CFDs, commodities, índices globais e ETFs, operando pela sua corretora preferida — como Binance, Coinbase, Bybit, KuCoin, Avenue, Pepperstone, XM, Hantec Markets e BlackBull Markets.',
  },
  {
    q: 'Como funciona o Concierge e a Comunidade Privada no WhatsApp?',
    a: 'Todo membro recebe acompanhamento estratégico para validar ordens e ajustar a trava de risco de acordo com o tamanho da sua banca, além de acesso à comunidade fechada no WhatsApp — um ambiente moderado por analistas para alertas rápidos e networking sem ruído.',
  },
  {
    q: 'Posso cancelar fácil se não gostar?',
    a: 'Sim. Você pode cancelar a qualquer momento com poucos cliques diretamente pela Hotmart ou pelo nosso suporte dentro dos 7 dias de teste, sem multas e sem burocracia.',
  },
];

const floatingAssets = [
  {
    ticker: 'BTC/USD',
    tag: '+4,8%',
    pos: 'top-10 left-[3%] lg:left-[8%]',
    anim: 'animate-float-a',
  },
  {
    ticker: 'NVDA',
    tag: 'NASDAQ',
    pos: 'top-[34%] left-[2%] lg:left-[6%]',
    anim: 'animate-float-b',
  },
  {
    ticker: 'EUR/USD',
    tag: 'FOREX',
    pos: 'bottom-[32%] left-[3%] lg:left-[9%]',
    anim: 'animate-float-c',
  },
  {
    ticker: 'XAU/USD',
    tag: 'OURO',
    pos: 'bottom-12 left-[5%] lg:left-[12%]',
    anim: 'animate-float-a',
  },
  {
    ticker: 'S&P 500',
    tag: 'US500',
    pos: 'top-12 right-[4%] lg:right-[9%]',
    anim: 'animate-float-b',
  },
  {
    ticker: 'AAPL',
    tag: 'BIG TECH',
    pos: 'top-[36%] right-[2%] lg:right-[6%]',
    anim: 'animate-float-c',
  },
  {
    ticker: 'USD/BRL',
    tag: 'DÓLAR',
    pos: 'bottom-[30%] right-[3%] lg:right-[9%]',
    anim: 'animate-float-a',
  },
  {
    ticker: 'ETH/USD',
    tag: 'CRIPTO',
    pos: 'bottom-10 right-[5%] lg:right-[13%]',
    anim: 'animate-float-b',
  },
];

const vegaSamples = [
  {
    ticker: 'BTC/USD',
    market: 'Criptoativo',
    bias: 'Consenso: Compra',
    buy: 74,
    hold: 18,
    sell: 8,
    sources: '134 fontes cruzadas',
    summary:
      'Fluxo comprador sustentado no livro de ofertas de exchanges Tier-1 com convergência positiva em relatórios macro e entradas líquidas em ETFs spot.',
    entry: 'Suporte institucional',
    target: 'Resistência macro',
    stop: 'Abaixo da liquidez curta',
  },
  {
    ticker: 'NVDA',
    market: 'Ação Americana',
    bias: 'Consenso: Compra',
    buy: 81,
    hold: 14,
    sell: 5,
    sources: '128 fontes cruzadas',
    summary:
      'Revisões de lucro acima da média entre bancos de investimento globais, volume institucional crescente e notícias setoriais de demanda em IA favoráveis.',
    entry: 'Retração técnica',
    target: 'Alvo médio institucional',
    stop: 'Perda de suporte semanal',
  },
  {
    ticker: 'EUR/USD',
    market: 'Forex',
    bias: 'Consenso: Neutro / Atenção',
    buy: 38,
    hold: 42,
    sell: 20,
    sources: '131 fontes cruzadas',
    summary:
      'Divergência entre sinalizações de política monetária dos EUA e Zona do Euro. A Vega sinaliza aguardar confirmação de volume antes de assumir exposição direcional.',
    entry: 'Aguardar rompimento',
    target: 'Topo da faixa semanal',
    stop: 'Falso rompimento inferior',
  },
];

export default function BelowFoldSections({
  onOpenCheckout,
}: {
  onOpenCheckout: () => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [vegaIdx, setVegaIdx] = useState(0);
  const activeVega = vegaSamples[vegaIdx];

  return (
    <>
      {/* Gap Section: Varejo vs Institucional */}
      <section className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0D0D10]/75 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-white mb-4 sm:mb-6 leading-tight">
                A Lacuna Entre <br />
                <span className="text-yellow-400">Investidores Varejo e Institucionais</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A maioria dos investidores depende da opinião de um único analista ou de alguns
                artigos de notícias. Isso não é investir; isso é seguir.
                <br className="hidden sm:block" />
                <br className="hidden sm:block" />
                Players institucionais buscam <strong className="text-white">convergência</strong>.
                Eles analisam onde mais de 130 bancos, gestoras e mesas concordam — e onde
                divergem. Algo que nenhum humano consegue cruzar ao mesmo tempo e na velocidade do
                mercado.
              </p>

              <div className="space-y-3 sm:space-y-4 max-w-lg mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-[#131317] border border-slate-800">
                  <XCircle className="text-red-500 w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  <p className="text-slate-300 text-xs sm:text-sm md:text-base">
                    Ler 100+ relatórios, notícias e livro de ofertas manualmente (Impossível)
                  </p>
                </div>
                <div className="flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-[#1B180D] border border-yellow-400/25">
                  <CheckCircle2 className="text-yellow-400 w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  <p className="text-white font-medium text-xs sm:text-sm md:text-base">
                    Atlas Club: o que levaria horas de leitura aparece em 30 segundos consolidado por ativo
                  </p>
                </div>
              </div>
            </div>

            {/* Institutional Visual Asset */}
            <div className="relative max-w-md sm:max-w-lg mx-auto w-full lg:max-w-none">
              <div className="absolute -inset-6 bg-[radial-gradient(circle,rgba(234,179,8,0.14)_0%,transparent_70%)] -z-10 pointer-events-none" />
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-[#121215] shadow-2xl">
                <picture>
                  <source srcSet="/assets/optimized/institutional-gap.webp" type="image/webp" />
                  <img
                    src="/assets/aistudio/image_d3fc35d3.png"
                    alt="130+ Fontes de Mercado — Inteligência Global Atlas Club"
                    width={745}
                    height={552}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block object-contain"
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Mechanism - Detailed Logic */}
      <section id="mechanism" className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0F0F11]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-5">
              A Engenharia do <span className="text-yellow-400">Consenso</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-2xl lg:max-w-3xl mx-auto leading-relaxed">
              Eliminamos o risco individual através de um processo em 4 etapas que transforma fluxo
              institucional bruto em execução clara.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              {
                step: '01',
                title: 'Captura Raw',
                desc: 'Monitoramos notícias globais, livro de ofertas de corretoras Tier-1 e fluxo on-chain simultaneamente em tempo real.',
                icon: Globe,
              },
              {
                step: '02',
                title: 'Cruzamento',
                desc: 'Cruzamos no mesmo instante o impacto das notícias, a liquidez do livro de ofertas e os dados institucionais.',
                icon: Layers,
              },
              {
                step: '03',
                title: 'Filtragem',
                desc: 'A Vega remove a volatilidade e as armadilhas de liquidez (fake-outs) do varejo.',
                icon: Zap,
              },
              {
                step: '04',
                title: 'Sinal Final',
                desc: 'Você recebe apenas a decisão final: Ativo, Ponto de Entrada, Alvo e Stop.',
                icon: TrendingUp,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative p-6 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl bg-[#161618] border border-slate-800 hover:border-yellow-500/50 transition-colors group text-center sm:text-left"
              >
                <span className="absolute top-4 right-5 text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800/90 group-hover:text-yellow-500/20 transition-colors">
                  {item.step}
                </span>
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 mb-4 sm:mb-6 mx-auto sm:mx-0">
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Vega — Proprietary AI Section */}
      <section
        id="vega"
        className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0D0D10]/75 border-y border-slate-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-yellow-400 text-xs font-bold uppercase tracking-[0.16em] mb-4">
                <Cpu className="w-4 h-4 shrink-0" />
                <span>Inteligência Artificial Proprietária</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-bold text-white mb-4 leading-tight">
                Conheça a <span className="text-yellow-400">Vega</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base lg:text-lg mb-6 leading-relaxed max-w-xl mx-auto lg:mx-0">
                A <strong className="text-white">Vega</strong> é a IA do Atlas Club treinada para
                fazer o trabalho pesado que nenhum humano consegue: ler relatórios de mais de 130
                bancos, gestoras e corretoras, cruzar com livro de ofertas e notícias globais e
                organizar tudo em uma leitura objetiva em <strong className="text-white">30 segundos</strong>.
              </p>

              <div className="space-y-3 max-w-md mx-auto lg:mx-0 text-left">
                {[
                  'Lê 130+ fontes institucionais simultaneamente',
                  'Filtra ruído, hype e armadilhas de liquidez',
                  'Entrega consenso claro sem viés de um único analista',
                ].map((point) => (
                  <div key={point} className="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl sm:rounded-3xl bg-[#111114] border border-slate-800 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800/90 mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-bold text-white leading-none">Vega · Leitura Consolidada</div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        Exemplo ilustrativo de análise por ativo
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 bg-[#0A0A0B] p-1 rounded-xl border border-slate-800">
                    {vegaSamples.map((sample, idx) => (
                      <button
                        key={sample.ticker}
                        type="button"
                        onClick={() => setVegaIdx(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          vegaIdx === idx
                            ? 'bg-yellow-400 text-zinc-950'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {sample.ticker}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 text-left">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <span className="text-lg sm:text-xl font-bold text-white">
                        {activeVega.ticker}
                      </span>
                      <span className="text-xs text-slate-500 ml-2">
                        {activeVega.market} · {activeVega.sources}
                      </span>
                    </div>
                    <span className="text-xs sm:text-sm font-bold text-yellow-400">
                      {activeVega.bias}
                    </span>
                  </div>

                  {/* Consensus Bar */}
                  <div className="space-y-2">
                    <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden flex">
                      <div
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${activeVega.buy}%` }}
                      />
                      <div
                        className="h-full bg-yellow-400 transition-all duration-300"
                        style={{ width: `${activeVega.hold}%` }}
                      />
                      <div
                        className="h-full bg-red-500/80 transition-all duration-300"
                        style={{ width: `${activeVega.sell}%` }}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-slate-400 tabular-nums">
                      <span>Compra: <strong className="text-emerald-400">{activeVega.buy}%</strong></span>
                      <span>Manter: <strong className="text-yellow-400">{activeVega.hold}%</strong></span>
                      <span>Venda: <strong className="text-red-400">{activeVega.sell}%</strong></span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-[#16161A] border border-slate-800/80 rounded-xl p-4">
                    {activeVega.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#0B0B0D] border border-slate-800">
                      <span className="block text-slate-500 mb-0.5">Entrada</span>
                      <span className="font-semibold text-white">{activeVega.entry}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#0B0B0D] border border-slate-800">
                      <span className="block text-slate-500 mb-0.5">Alvo</span>
                      <span className="font-semibold text-white">{activeVega.target}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-[#0B0B0D] border border-slate-800">
                      <span className="block text-slate-500 mb-0.5">Stop Técnico</span>
                      <span className="font-semibold text-white">{activeVega.stop}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Toolkit */}
      <section id="toolkit" className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0A0A0B]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Kit de Ferramentas <span className="text-yellow-400">Profissional</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-xl mx-auto">
              Tudo o que você precisa para encontrar alpha nos mercados globais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {[
              {
                title: 'Consenso de Mercado',
                desc: 'Pare de depender de um único analista. Veja onde os maiores bancos e gestoras do mundo convergem em um ativo específico.',
                icon: Layers,
              },
              {
                title: 'Rastreador de Oportunidades',
                desc: 'Filtros inteligentes para encontrar ativos subavaliados com base no potencial de crescimento, dividendos e fluxo institucional.',
                icon: Search,
              },
              {
                title: 'Fundamentos Visuais',
                desc: 'Balanços complexos transformados em dashboards visuais intuitivos. Verificações de saúde em segundos.',
                icon: BarChart3,
              },
            ].map((tool, i) => (
              <div
                key={i}
                className="p-6 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl bg-[#111114] border border-slate-800 hover:border-yellow-400/50 transition-colors group text-center md:text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 flex items-center justify-center mb-5 group-hover:bg-yellow-400 transition-colors mx-auto md:mx-0">
                  <tool.icon className="text-yellow-400 group-hover:text-zinc-950 w-6 h-6 transition-colors" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 sm:mb-3">
                  {tool.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">
                  {tool.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0F0F11]/75">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2.5 sm:mb-4">
              Por que o Atlas Club é Superior?
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              A diferença entre a sorte e a estatística.
            </p>
          </div>

          {/* Mobile Card Comparison */}
          <div className="space-y-3.5 sm:hidden">
            {comparisonRows.map((row, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl border border-slate-800 bg-[#161618] text-center space-y-2.5"
              >
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {row.c}
                </div>
                <div className="grid grid-cols-1 gap-2 pt-1">
                  <div className="rounded-xl bg-slate-900/60 px-3 py-2">
                    <span className="block text-[10px] uppercase tracking-wider text-slate-500 mb-0.5">
                      Investidor Comum / Gurus
                    </span>
                    <span className="text-xs text-slate-400">{row.v1}</span>
                  </div>
                  <div className="rounded-xl bg-yellow-500/10 border border-yellow-500/20 px-3 py-2">
                    <span className="block text-[10px] uppercase tracking-wider text-yellow-400 font-bold mb-0.5">
                      Atlas Club Intelligence
                    </span>
                    <span className="text-xs text-white font-semibold">{row.v2}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet & Desktop Table */}
          <div className="hidden sm:block overflow-hidden rounded-3xl border border-slate-800 bg-[#161618]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/60">
                  <th className="p-4 md:p-6 text-xs md:text-sm uppercase tracking-wider text-slate-400 font-medium">
                    Critério
                  </th>
                  <th className="p-4 md:p-6 text-xs md:text-sm uppercase tracking-wider text-slate-400 font-medium">
                    Investidor Comum / Gurus
                  </th>
                  <th className="p-4 md:p-6 text-xs md:text-sm uppercase tracking-wider text-yellow-400 font-bold">
                    Atlas Club Intelligence
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-sm md:text-base">
                {comparisonRows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-800/30 transition-colors">
                    <td className="p-4 md:p-6 text-slate-300 font-medium">{row.c}</td>
                    <td className="p-4 md:p-6 text-slate-500">{row.v1}</td>
                    <td className="p-4 md:p-6 text-white font-semibold">{row.v2}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Concierge + Exclusive Strategic Bonus Section */}
      <section className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/10 border border-zinc-950/20 text-zinc-950 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" /> Bônus Exclusivo · A Vantagem Definitiva
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-zinc-950 mb-4 sm:mb-6 leading-tight">
              Acompanhamento Humano: <br />
              <span className="text-zinc-900/75">Seu Concierge de Execução.</span>
            </h2>
            <p className="text-zinc-900/90 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Dados são poderosos, mas a execução é onde o dinheiro é ganho. Cada membro recebe
              uma <strong>Sessão Complementar com Analista Estratégico</strong> e acompanhamento
              exclusivo para validar ordens e identificar oportunidades de{' '}
              <strong>Trava de Risco</strong> ajustadas à sua banca.
            </p>
            <div className="inline-flex flex-col items-start space-y-3 sm:space-y-3.5 mx-auto lg:mx-0 text-left">
              {[
                'Chamada de Otimização de Portfólio e Alinhamento Estratégico',
                'Validação de ordens e Trava de Risco via WhatsApp/Telegram',
                'Ajuste de exposição personalizado para seu capital',
                'Acesso direto à mesa de especialistas e ativos de alta performance',
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2.5 sm:gap-3 text-zinc-950 font-semibold text-xs sm:text-sm md:text-base"
                >
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-950 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
            <div className="bg-zinc-950 p-5 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl border border-zinc-800 shadow-2xl">
              <div className="flex items-center gap-3 sm:gap-4 mb-5 sm:mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-yellow-400 flex items-center justify-center text-zinc-950 font-bold text-sm sm:text-base shrink-0">
                  JD
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm sm:text-base">João Diretor</h4>
                  <p className="text-yellow-400 text-xs">Concierge & Analista Estratégico</p>
                </div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div className="bg-zinc-800/90 p-3 sm:p-3.5 rounded-2xl rounded-tl-none text-xs sm:text-sm text-slate-100 max-w-[88%] sm:max-w-[82%] leading-relaxed">
                  "O Consenso acabou de disparar compra para BTC com 92% de convicção. Vamos montar
                  sua ordem com trava de risco agora?"
                </div>
                <div className="bg-yellow-400 p-3 sm:p-3.5 rounded-2xl rounded-tr-none text-xs sm:text-sm text-zinc-950 font-medium max-w-[88%] sm:max-w-[82%] ml-auto text-right leading-relaxed">
                  "Sim, quanto devo alocar?"
                </div>
                <div className="bg-zinc-800/90 p-3 sm:p-3.5 rounded-2xl rounded-tl-none text-xs sm:text-sm text-slate-100 max-w-[88%] sm:max-w-[82%] leading-relaxed">
                  "Para sua banca, recomendo 15% de exposição. Vou te guiar no stop agora."
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0A0A0B]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-5">
              O que você recebe
            </h2>
            <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-xl mx-auto">
              Tudo o que você precisa para operar como um fundo institucional.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                title: 'Portal de Inteligência',
                desc: 'Acesso total ao Raio-X Global cruzando notícias, livro de ofertas e a convicção de cada ativo em tempo real.',
                icon: BarChart3,
                features: ['Sinais de Compra/Venda', 'Alvos de Lucro', 'Stop Loss Técnico'],
              },
              {
                title: 'Relatórios Diários',
                desc: 'Análises profundas enviadas todas as manhãs com as tendências de liquidez do dia.',
                icon: Layers,
                features: [
                  'Análise de Volume',
                  'Sentimento Institucional',
                  'Alertas de Volatilidade',
                ],
              },
              {
                title: 'Concierge Dedicado',
                desc: 'Um analista humano para tirar dúvidas, otimizar seu portfólio e validar cada operação.',
                icon: MessageSquare,
                features: ['Suporte via WhatsApp', 'Ajuste de Banca', 'Validação de Ordens'],
              },
              {
                title: 'Comunidade Privada (WhatsApp)',
                desc: 'Grupo exclusivo de membros moderado por analistas para troca de leituras e alertas rápidos, sem ruído.',
                icon: Users,
                features: [
                  'Networking entre Membros',
                  'Alertas Rápidos da Mesa',
                  'Ambiente Sem Hype',
                ],
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl bg-[#0F0F11] border border-slate-800 hover:border-yellow-500/30 transition-colors text-center md:text-left"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-yellow-400 mb-5 sm:mb-6 mx-auto md:mx-0">
                  <item.icon className="w-6 h-6 sm:w-7 sm:h-7" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm md:text-base mb-5 sm:mb-6 leading-relaxed">
                  {item.desc}
                </p>
                <ul className="inline-flex flex-col items-start space-y-2.5 sm:space-y-3 mx-auto md:mx-0">
                  {item.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connected Brokers Section */}
      <section className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0F0F11]/75 overflow-hidden border-t border-slate-900">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[radial-gradient(circle,rgba(234,179,8,0.08)_0%,transparent_70%)]" />
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(217,119,6,0.07)_0%,transparent_70%)]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4">
              Corretoras conectadas à <span className="text-yellow-400">inteligência</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
              Acompanhamento de liquidez e execução direta nas principais exchanges de cripto e
              corretoras globais de forex, CFDs e ações nos EUA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
            <div>
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-3.5 sm:mb-4 px-1">
                Criptomoedas
              </h3>
              <div className="space-y-3">
                {cryptoBrokers.map((broker) => (
                  <BrokerCard key={broker.name} broker={broker} />
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-3.5 sm:mb-4 px-1">
                Forex & CFDs
              </h3>
              <div className="space-y-3">
                {forexBrokers.map((broker) => (
                  <BrokerCard key={broker.name} broker={broker} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0A0A0B]/75">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white">
              Quem já opera com o <span className="text-yellow-400">Consenso</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {[
              {
                name: 'Ricardo M.',
                role: 'Investidor Privado',
                text: 'Sempre dependi de opiniões soltas no YouTube e tomava decisões no escuro. Hoje bato o olho no painel em segundos e vejo onde as instituições convergem antes de montar posição.',
                profit: 'Economia de 2h por dia',
              },
              {
                name: 'Ana Paula S.',
                role: 'Trader Independente',
                text: 'O diferencial para mim foi o Concierge. Ter um analista para revisar se eu estava ajustando risco e stop corretamente me deu a disciplina que faltava operando sozinha.',
                profit: 'Execução com trava de risco',
              },
              {
                name: 'Marcos V.',
                role: 'Empresário',
                text: 'Não tenho tempo para ler dezenas de relatórios ou ficar no gráfico. Vejo o consenso consolidado, valido com o Concierge e tomo decisões sem ruído.',
                profit: 'Leitura em 30 segundos',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-6 sm:p-7 lg:p-8 rounded-2xl sm:rounded-3xl bg-[#161618] border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-1 text-yellow-400 text-xs font-bold mb-3 sm:mb-4">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> {t.profit}
                  </div>
                  <p className="text-slate-300 italic text-sm sm:text-base mb-6 leading-relaxed">
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-700 shrink-0"></div>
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
      <section
        id="pricing"
        className="cv-auto relative z-10 overflow-hidden py-14 sm:py-20 lg:py-24 bg-gradient-to-b from-[#0A0A0B]/75 to-[#0F0F11]/75"
      >
        {/* Ambient Flying Assets in Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] bg-[radial-gradient(circle,rgba(250,204,21,0.09)_0%,transparent_70%)]" />
          {floatingAssets.map((asset, i) => (
            <div
              key={asset.ticker}
              className={`hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[#131419]/80 border border-white/[0.08] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-sm absolute ${asset.pos} ${asset.anim} ${
                i >= 4 ? 'opacity-65 lg:opacity-80' : 'opacity-60 lg:opacity-75'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-yellow-400/90 shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
              <div className="leading-none">
                <span className="block text-xs font-bold text-white tracking-wide">
                  {asset.ticker}
                </span>
                <span className="block text-[9px] font-semibold text-yellow-400/80 uppercase tracking-wider mt-0.5">
                  {asset.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 max-w-lg sm:max-w-[540px] mx-auto px-4 sm:px-6">
          <div className="relative p-[1.5px] sm:p-[2px] rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-700 shadow-2xl shadow-yellow-500/20">
            <div className="bg-[#0A0A0B] rounded-[20px] sm:rounded-[26px] p-5 sm:p-7 md:p-8 text-center">
              <h2 className="text-xl sm:text-3xl font-bold text-white mb-2">
                Entre para o Atlas Club
              </h2>
              <p className="text-slate-400 mb-5 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                Acesso total ao Raio-X Global, 130+ fontes consolidadas e Concierge Dedicado.
              </p>

              {/* Platform Dashboard Mockup */}
              <div className="mb-5 sm:mb-6">
                <div className="relative w-full max-w-xs sm:max-w-sm mx-auto rounded-xl overflow-hidden border border-yellow-400/30 bg-[#0D0D10] shadow-[0_12px_32px_rgba(250,204,21,0.14)]">
                  <picture>
                    <source
                      srcSet="/assets/optimized/atlas-dashboard-sm.webp 600w, /assets/optimized/atlas-dashboard.webp 1152w"
                      sizes="(max-width: 640px) 84vw, 384px"
                      type="image/webp"
                    />
                    <img
                      src="/src/assets/images/atlas_dashboard_mockup_1797602956747.jpg"
                      alt="Plataforma Atlas Club — Rastreador de Oportunidades"
                      width={1152}
                      height={648}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto block object-cover"
                    />
                  </picture>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center mb-5 sm:mb-6">
                <div className="flex items-baseline gap-2 mb-1.5">
                  <span className="text-slate-500 text-sm sm:text-lg line-through">R$ 997</span>
                  <span className="text-3xl sm:text-5xl font-extrabold text-white">R$ 497</span>
                  <span className="text-slate-400 text-sm sm:text-base">/ano</span>
                </div>
                <p className="text-slate-200 font-semibold text-xs sm:text-sm mb-1">
                  em até 12x no cartão ou à vista no Pix
                </p>
                <p className="text-yellow-400 font-semibold text-[11px] sm:text-xs uppercase tracking-wider">
                  Cobrado anualmente somente após o teste grátis de 7 dias
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 text-left mb-6 max-w-md mx-auto">
                {[
                  'IA Vega — Consenso em 30s',
                  'Notícias + Livro de Ofertas ao vivo',
                  '130+ Fontes Consolidadas',
                  'Rastreador de Oportunidades',
                  'Alertas Institucionais',
                  'Relatórios Diários de Liquidez',
                  'Comunidade Privada WhatsApp',
                  '7 Dias Grátis Sem Risco',
                ].map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-slate-300 text-xs sm:text-[13px]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
                <div className="sm:col-span-2 flex items-center justify-start sm:justify-center gap-2 text-white font-semibold text-xs sm:text-[13px] pt-1">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-current shrink-0" />
                  <span>Bônus: Sessão com Analista Estratégico + Concierge</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenCheckout}
                className="w-full py-3 sm:py-3.5 px-4 bg-yellow-400 text-zinc-950 rounded-xl font-bold text-sm sm:text-base hover:bg-yellow-300 transition-colors shadow-xl shadow-yellow-500/30 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Começar Meu Teste Grátis de 7 Dias</span>
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <div className="mt-4 text-slate-400 text-[11px] sm:text-xs flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-slate-500 shrink-0" />
                  <span>Checkout Seguro via</span>
                </span>
                <img
                  src="/assets/hotmart-logo.svg"
                  alt="Hotmart"
                  width={84}
                  height={20}
                  loading="lazy"
                  decoding="async"
                  className="h-4 sm:h-5 w-auto inline-block"
                />
                <span className="text-slate-500">· Sem cobranças até o 8º dia.</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-slate-400 text-xs">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
              <span>Teste Grátis de 7 Dias</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
              <span>Acesso Digital Instantâneo</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="cv-auto relative z-10 py-14 sm:py-20 lg:py-24 bg-[#0A0A0B]/75 border-t border-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3">
              Perguntas <span className="text-yellow-400">Frequentes</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Tire suas últimas dúvidas antes de liberar seus 7 dias grátis.
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? 'bg-[#121216] border-yellow-400/40'
                      : 'bg-[#0F0F12] border-slate-800/90 hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-white leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-yellow-400' : 'text-slate-400'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm md:text-base text-slate-400 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="cv-auto relative z-10 py-10 sm:py-12 bg-[#0A0A0B]/75 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-5">
          <AtlasBrandLockup size="sm" />
          <p className="text-slate-500 text-xs max-w-2xl leading-relaxed">
            Aviso Legal: Investir envolve riscos. O Atlas Club fornece dados e ferramentas de
            inteligência para auxiliar na tomada de decisão. Não somos consultores financeiros
            registrados. Resultados passados não são indicativos de resultados futuros.
          </p>
          <div className="text-slate-600 text-[11px] uppercase tracking-widest">
            © 2026 Atlas Club Intelligence. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </>
  );
}
