import React, { useState } from 'react';
import {
  Car,
  Calendar,
  MapPin,
  Wrench,
  Receipt,
  ClipboardList,
  Bell,
  Lock,
  Smartphone,
  WifiOff,
  MessageCircle,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronDown,
  Zap,
  ShieldCheck,
  Clock,
  ShoppingBag,
  Users,
  Package,
  Play
} from 'lucide-react';

// =========================================================================
// CONFIGURAÇÕES RÁPIDAS (edite aqui o nome comercial, WhatsApp e valores!)
// =========================================================================
const CONFIG = {
  marca: 'AutoGestor',
  subtituloMarca: 'Sistema para Oficinas & Autopeças',
  whatsappNumero: '5577999999999', // <-- Troque pelo seu WhatsApp com DDD (ex: 5577988887777)
  mensagemPadraoWpp:
    'Olá! Vi a página do sistema AutoGestor para oficinas e autopeças e quero agendar uma demonstração rápida.',
  precoEssencial: '97',
  precoCompleto: '147'
};

const wppLink = (msg = CONFIG.mensagemPadraoWpp) =>
  `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(msg)}`;

const RECURSOS = [
  {
    icon: Car,
    cor: '#3b82f6',
    bg: 'rgba(59, 130, 246, 0.14)',
    titulo: 'Pátio da Oficina & O.S. Rápida',
    desc: 'Digite a placa e abra a O.S. em segundos. Lance peças, mão de obra e acompanhe em tempo real quem está aguardando, em serviço ou pronto para entrega.'
  },
  {
    icon: MapPin,
    cor: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    titulo: 'Agenda + Fila "Aguardando lá fora"',
    desc: 'Calendário mensal real para marcar carros e fila exclusiva para quem já encostou quando o pátio lota. Abriu vaga? Vira O.S. em 1 clique.'
  },
  {
    icon: Receipt,
    cor: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    titulo: 'Notas, Contas a Receber & Notas Antigas',
    desc: 'Gere notas prontas em imagem (PNG), cupom 80mm ou A4 direto no WhatsApp. Lance notas antigas de caderno sem precisar de carro e dê baixa parcial com data.'
  },
  {
    icon: ClipboardList,
    cor: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.14)',
    titulo: 'Pedidos & Cotações no WhatsApp',
    desc: 'Monte pedidos buscando por código ou nome, envie cotação pronta no WhatsApp do vendedor, edite os preços quando voltar e atualize o estoque ao receber.'
  },
  {
    icon: Bell,
    cor: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    titulo: 'Lembrete Automático de Revisões',
    desc: 'O sistema avisa quando está chegando a hora da troca de óleo ou correia dentada e abre o WhatsApp com a mensagem pronta para trazer o cliente de volta.'
  },
  {
    icon: ShoppingBag,
    cor: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    titulo: 'Venda de Balcão & Estoque',
    desc: 'Catálogo inteligente que encontra peças mesmo sem acento ou hífen no código, baixa automática no estoque e controle de encomendas sob medida com margem.'
  },
  {
    icon: Lock,
    cor: '#a855f7',
    bg: 'rgba(168, 85, 247, 0.14)',
    titulo: 'Caixa Protegido por Senha',
    desc: 'Privacidade total no balcão: faturamento do dia, da semana, do mês e saldo a receber ficam ocultos por padrão e só abrem com a senha do proprietário.'
  },
  {
    icon: Smartphone,
    cor: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    titulo: 'PC + Celular Sincronizados (e Offline)',
    desc: 'Use no computador do balcão e no celular dentro da oficina ao mesmo tempo. Se a internet cair, continua funcionando e sincroniza sozinho quando voltar.'
  }
];

const FAQS = [
  {
    q: 'Precisa instalar algum programa pesado no computador?',
    a: 'Não! O sistema roda direto no navegador (Chrome, Edge, Safari) tanto no PC quanto no celular, com atalho na área de trabalho como se fosse um aplicativo nativo.'
  },
  {
    q: 'E se a internet da oficina cair no meio do expediente?',
    a: 'Você não para de trabalhar. Tudo fica salvo localmente no aparelho e, assim que a internet voltar, o motor de sincronização envia as alterações para a nuvem automaticamente.'
  },
  {
    q: 'Eu tenho um monte de notas antigas no caderno. Consigo passar para o sistema?',
    a: 'Sim! O sistema tem um botão específico de "Nova Nota / Antiga" onde você lança o cliente, a data antiga e o valor direto (com ou sem peças detalhadas, sem exigir placa e sem mexer no estoque).'
  },
  {
    q: 'Minha equipe não tem experiência com sistemas complicados. É fácil de usar?',
    a: 'Foi desenhado na prática dentro de oficina mecânica: barra lateral simples, busca por placa ou código da peça e auto-cadastro (digitou cliente ou carro uma vez, já fica salvo para não digitar de novo).'
  },
  {
    q: 'O sistema vem com a marca da minha oficina?',
    a: 'Sim! Configuramos com o nome da sua oficina/autopeças nas telas, nos cupons 80mm, nas folhas A4, nas imagens de nota e nas mensagens automáticas do WhatsApp.'
  }
];

export default function App() {
  const [abaMock, setAbaMock] = useState('patio'); // 'patio' | 'agenda' | 'notas' | 'pedidos'
  const [faqAberto, setFaqAberto] = useState(0);

  return (
    <div>
      {/* HEADER */}
      <header className="lp-header">
        <div className="container lp-header-inner">
          <a href="#topo" className="lp-brand">
            <span className="lp-brand-mark">A</span>
            <span>{CONFIG.marca}</span>
          </a>

          <nav className="lp-nav">
            <a href="#por-dentro">Ver por dentro</a>
            <a href="#antes-depois">Por que mudar</a>
            <a href="#recursos">Recursos</a>
            <a href="#planos">Planos</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>

          <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-red" style={{ padding: '0.58rem 1rem', fontSize: '0.86rem' }}>
            <MessageCircle size={16} /> Pedir Demonstração
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="topo" className="hero">
        <div className="container">
          <div className="hero-pill">
            <Zap size={14} /> Feito na prática para Oficinas Mecânicas e Autopeças
          </div>

          <h1>
            Chega de caderno rasgado, <span>peça sumindo</span> e carro esquecido no pátio.
          </h1>

          <p className="hero-sub">
            Controle o pátio em tempo real, fila de carros <strong>aguardando lá fora</strong>, Ordens de Serviço,
            notas no WhatsApp, estoque e pedidos a fornecedores em um sistema simples que roda no{' '}
            <strong>PC e no celular ao mesmo tempo</strong>.
          </p>

          <div className="hero-actions">
            <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-green" style={{ padding: '0.92rem 1.65rem', fontSize: '1rem' }}>
              <MessageCircle size={19} /> Quero ver funcionando no WhatsApp
            </a>
            <a href="#por-dentro" className="btn btn-outline" style={{ padding: '0.92rem 1.45rem', fontSize: '1rem' }}>
              <Play size={17} /> Explorar o sistema abaixo
            </a>
          </div>

          <div className="hero-checks">
            <span><CheckCircle2 size={15} color="#10b981" /> Sem burocracia</span>
            <span><CheckCircle2 size={15} color="#10b981" /> Funciona mesmo sem internet</span>
            <span><CheckCircle2 size={15} color="#10b981" /> Caixa oculto por senha</span>
            <span><CheckCircle2 size={15} color="#10b981" /> Personalizado com o nome da sua oficina</span>
          </div>
        </div>
      </section>

      {/* PRÉVIA INTERATIVA DO SISTEMA */}
      <section id="por-dentro" className="mockup-section">
        <div className="container">
          <div className="mockup-tabs">
            {[
              { id: 'patio', label: 'Pátio & O.S.', icon: Car },
              { id: 'agenda', label: 'Agenda & Lá Fora', icon: Calendar },
              { id: 'notas', label: 'Notas & Contas', icon: Receipt },
              { id: 'pedidos', label: 'Pedidos Wpp', icon: ClipboardList }
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  className={`mockup-tab ${abaMock === t.id ? 'active' : ''}`}
                  onClick={() => setAbaMock(t.id)}
                >
                  <Icon size={15} /> {t.label}
                </button>
              );
            })}
          </div>

          <div className="mockup-window">
            <div className="mockup-topbar">
              <div className="mockup-dots">
                <span style={{ background: '#ef4444' }} />
                <span style={{ background: '#f59e0b' }} />
                <span style={{ background: '#10b981' }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#34d399', fontWeight: 700 }}>
                <ShieldCheck size={14} /> Nuvem Sincronizada (PC + Celular)
              </div>
              <span>{CONFIG.marca} • Painel da Oficina</span>
            </div>

            <div className="mockup-body">
              {/* Barra lateral simulada */}
              <div className="mockup-sidebar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.2rem 0.5rem 0.75rem', borderBottom: '1px solid #232d42', marginBottom: '0.35rem' }}>
                  <span className="lp-brand-mark" style={{ width: 28, height: 28, fontSize: '0.85rem', borderRadius: 7 }}>A</span>
                  <strong style={{ fontSize: '0.95rem' }}>{CONFIG.marca}</strong>
                </div>
                {[
                  { id: 'patio', label: 'Início / Pátio', badge: '3', cor: '#3b82f6' },
                  { id: 'agenda', label: 'Agenda', badge: '2', cor: '#f59e0b' },
                  { id: 'notas', label: 'Clientes & Notas', badge: '4', cor: '#ef4444' },
                  { id: 'pedidos', label: 'Pedidos', badge: '1', cor: '#10b981' }
                ].map((item) => (
                  <div
                    key={item.id}
                    className={`mockup-side-item ${abaMock === item.id ? 'active' : ''}`}
                    onClick={() => setAbaMock(item.id)}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '0.08rem 0.42rem',
                        borderRadius: '999px',
                        background: abaMock === item.id ? '#fff' : item.cor,
                        color: abaMock === item.id ? '#ef4444' : '#fff'
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>
                ))}
                <div style={{ marginTop: 'auto', padding: '0.6rem', borderRadius: 8, background: 'rgba(255,255,255,0.03)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  <Lock size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Resumo de Caixa oculto por senha
                </div>
              </div>

              {/* Conteúdo simulado por aba */}
              <div className="mockup-main">
                {abaMock === 'patio' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <strong style={{ fontSize: '1.08rem' }}>🚗 Pátio da Oficina Agora (3 veículos)</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Acompanhe status, tempo parado e avise no WhatsApp quando ficar pronto</div>
                      </div>
                      <span className="badge" style={{ background: 'rgba(16, 185, 129, 0.16)', color: '#34d399' }}>
                        Total no Pátio: R$ 2.180,00
                      </span>
                    </div>

                    <div className="mock-grid-3">
                      <div className="mock-card" style={{ borderColor: 'rgba(59, 130, 246, 0.45)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>Onix 1.0 LT</strong>
                          <span className="badge" style={{ background: 'rgba(59,130,246,0.18)', color: '#60a5fa' }}>Em Serviço</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: '#60a5fa', fontWeight: 700 }}>Placa: QWE-4R56</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Cliente: Carlos Mendes</span>
                        <span style={{ fontSize: '0.76rem', color: '#fde68a' }}>Defeito: Barulho na suspensão dianteira</span>
                        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid #263148', fontSize: '0.82rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>4 peças</span>
                          <strong style={{ color: '#10b981' }}>R$ 890,00</strong>
                        </div>
                      </div>

                      <div className="mock-card" style={{ borderColor: 'rgba(16, 185, 129, 0.45)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>Strada Working</strong>
                          <span className="badge" style={{ background: 'rgba(16,185,129,0.18)', color: '#34d399' }}>Pronto</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: '#60a5fa', fontWeight: 700 }}>Placa: JKL-9A12</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Cliente: Oficina / João P.</span>
                        <span style={{ fontSize: '0.76rem', color: '#a7f3d0' }}>Troca de óleo + pastilhas concluída</span>
                        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.45rem', borderTop: '1px solid #263148', fontSize: '0.82rem' }}>
                          <span style={{ color: '#22c55e', fontWeight: 700 }}>📲 Avisar Wpp</span>
                          <strong style={{ color: '#10b981' }}>R$ 640,00</strong>
                        </div>
                      </div>

                      <div className="mock-card" style={{ borderColor: 'rgba(245, 158, 11, 0.45)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong>Gol G6 1.6</strong>
                          <span className="badge" style={{ background: 'rgba(245,158,11,0.18)', color: '#fbbf24' }}>Aguardando</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: '#60a5fa', fontWeight: 700 }}>Placa: ABC-1D23</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Cliente: Marcos Lima</span>
                        <span style={{ fontSize: '0.76rem', color: '#fde68a' }}>Defeito: Vazamento de água / radiador</span>
                        <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid #263148', fontSize: '0.82rem' }}>
                          <span style={{ color: 'var(--text-muted)' }}>2 peças</span>
                          <strong style={{ color: '#10b981' }}>R$ 650,00</strong>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {abaMock === 'agenda' && (
                  <>
                    <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.4)', borderRadius: 12, padding: '0.9rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <strong style={{ color: '#fbbf24', fontSize: '0.96rem' }}>📍 Aguardando lá fora (2 veículos esperando vaga no pátio)</strong>
                        <span className="badge" style={{ background: '#f59e0b', color: '#111' }}>Ordem de chegada</span>
                      </div>
                      <div className="grid-2" style={{ gap: '0.7rem' }}>
                        <div className="mock-card" style={{ borderColor: 'rgba(245, 158, 11, 0.4)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <strong>#1 • HB20 1.6 Prata</strong>
                            <span style={{ fontSize: '0.72rem', color: '#fbbf24' }}>há 22 min</span>
                          </div>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Placa: KLM-8B90 • Cliente: Fernanda S.</span>
                          <span style={{ fontSize: '0.76rem', color: '#fde68a' }}>Pediu: Revisão de freios e alinhamento</span>
                          <span style={{ fontSize: '0.76rem', color: '#60a5fa', fontWeight: 800 }}>▶ Entrar no Pátio (Abrir O.S. em 1 clique)</span>
                        </div>
                        <div className="mock-card" style={{ borderColor: 'rgba(245, 158, 11, 0.4)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <strong>#2 • Hilux 2.8 Diesel</strong>
                            <span style={{ fontSize: '0.72rem', color: '#fbbf24' }}>há 8 min</span>
                          </div>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Placa: RTY-3C44 • Cliente: Roberto A.</span>
                          <span style={{ fontSize: '0.76rem', color: '#fde68a' }}>Pediu: Troca de óleo e filtros (deixou a chave)</span>
                          <span style={{ fontSize: '0.76rem', color: '#60a5fa', fontWeight: 800 }}>▶ Entrar no Pátio (Abrir O.S. em 1 clique)</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      📅 <strong>Calendário mensal completo abaixo</strong> com todos os carros marcados por dia e auto-cadastro automático de cliente e placa.
                    </div>
                  </>
                )}

                {abaMock === 'notas' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <strong>🧾 Controle de Notas & Contas a Receber</strong>
                      <span className="badge" style={{ background: 'rgba(239, 68, 68, 0.16)', color: '#f87171' }}>
                        Em aberto: R$ 1.420,00
                      </span>
                    </div>
                    <div className="grid-2" style={{ gap: '0.75rem' }}>
                      <div className="mock-card" style={{ borderColor: 'rgba(239, 68, 68, 0.4)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong>José Antônio</strong>
                          <span className="badge" style={{ background: 'rgba(245,158,11,0.18)', color: '#fbbf24' }}>Paga Parcial</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Nota antiga (14/08/2025) • Caderno pág. 12</span>
                        <span style={{ fontSize: '0.82rem' }}>Total: R$ 850,00 • Pago: <strong style={{ color: '#10b981' }}>R$ 400,00</strong> • Resta: <strong style={{ color: '#f87171' }}>R$ 450,00</strong></span>
                        <span style={{ fontSize: '0.75rem', color: '#60a5fa', fontWeight: 700 }}>📄 Baixar Imagem PNG • 📲 Mandar no WhatsApp • 🖨️ 80mm / A4</span>
                      </div>
                      <div className="mock-card" style={{ borderColor: 'rgba(16, 185, 129, 0.4)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                          <strong>Auto Escola Central</strong>
                          <span className="badge" style={{ background: 'rgba(16,185,129,0.18)', color: '#34d399' }}>Em Dia</span>
                        </div>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>3 veículos cadastrados • 12 notas quitadas</span>
                        <span style={{ fontSize: '0.82rem', color: '#a7f3d0' }}>Histórico completo de serviços, peças e datas de pagamento salvo na nuvem.</span>
                      </div>
                    </div>
                  </>
                )}

                {abaMock === 'pedidos' && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <strong>📦 Pedidos & Cotações ao Fornecedor</strong>
                      <span className="badge" style={{ background: 'rgba(56, 189, 248, 0.16)', color: '#38bdf8' }}>
                        Busca por código ou nome
                      </span>
                    </div>
                    <div className="mock-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', paddingBottom: '0.45rem', borderBottom: '1px solid #263148' }}>
                        <span><strong>2x</strong> <code style={{ color: '#60a5fa' }}>[SNA535]</code> Pastilha de Freio Dianteira</span>
                        <span style={{ color: '#10b981', fontWeight: 700 }}>Último pago: R$ 78,50</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', paddingBottom: '0.45rem', borderBottom: '1px solid #263148' }}>
                        <span><strong>4x</strong> <code style={{ color: '#60a5fa' }}>[PSL55]</code> Filtro de Óleo Tecfil</span>
                        <span style={{ color: '#10b981', fontWeight: 700 }}>Último pago: R$ 19,90</span>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.35rem', fontSize: '0.78rem' }}>
                        <span className="badge" style={{ background: 'rgba(56,189,248,0.16)', color: '#38bdf8' }}>📲 Pedir Cotação no WhatsApp</span>
                        <span className="badge" style={{ background: 'rgba(34,197,94,0.16)', color: '#22c55e' }}>✅ Enviar Pedido Confirmado</span>
                        <span className="badge" style={{ background: 'rgba(245,158,11,0.16)', color: '#fbbf24' }}>✏️ Editar preços quando voltar</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ANTES VS DEPOIS */}
      <section id="antes-depois" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">A diferença na rotina</span>
            <h2>Sua oficina hoje vs. com o {CONFIG.marca}</h2>
            <p>Um único fiado esquecido ou uma peça sem controle já custa mais caro do que ter a oficina organizada.</p>
          </div>

          <div className="grid-2">
            <div className="card" style={{ borderColor: 'rgba(239, 68, 68, 0.35)' }}>
              <h3 style={{ color: '#f87171', marginBottom: '1rem', fontSize: '1.25rem' }}>❌ Sem organização (no caderno)</h3>
              <ul className="pricing-list">
                <li><XCircle size={17} color="#ef4444" style={{ flexShrink: 0, marginTop: 3 }} /> Notas antigas se perdem e clientes devedores ficam esquecidos.</li>
                <li><XCircle size={17} color="#ef4444" style={{ flexShrink: 0, marginTop: 3 }} /> Pátio lota, carro fica lá fora e ninguém lembra a ordem ou o defeito.</li>
                <li><XCircle size={17} color="#ef4444" style={{ flexShrink: 0, marginTop: 3 }} /> Cliente sai da oficina e só volta quando lembra (ou vai no concorrente).</li>
                <li><XCircle size={17} color="#ef4444" style={{ flexShrink: 0, marginTop: 3 }} /> Peças saem do estoque sem controle e falta item na hora do serviço.</li>
                <li><XCircle size={17} color="#ef4444" style={{ flexShrink: 0, marginTop: 3 }} /> Faturamento fica exposto ou você nunca sabe quanto realmente entrou.</li>
              </ul>
            </div>

            <div className="card" style={{ borderColor: 'rgba(16, 185, 129, 0.4)' }}>
              <h3 style={{ color: '#34d399', marginBottom: '1rem', fontSize: '1.25rem' }}>✅ Com o {CONFIG.marca}</h3>
              <ul className="pricing-list">
                <li><CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} /> Lista automática de quem está em débito, com baixa parcial e histórico.</li>
                <li><CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} /> Agenda + fila "Aguardando lá fora" que vira O.S. com 1 clique.</li>
                <li><CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} /> Lembrete automático de troca de óleo e correia direto no WhatsApp.</li>
                <li><CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} /> Busca por código/nome, cotação com fornecedor e estoque atualizado.</li>
                <li><CheckCircle2 size={17} color="#10b981" style={{ flexShrink: 0, marginTop: 3 }} /> Resumo de caixa protegido por senha, funcionando no PC e no celular.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RECURSOS COMPLETOS */}
      <section id="recursos" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Tudo o que você precisa</span>
            <h2>Recursos pensados para o dia a dia real da oficina</h2>
            <p>Nada de 50 menus inúteis que ninguém usa. Cada botão foi criado para economizar tempo no balcão e no pátio.</p>
          </div>

          <div className="grid-4">
            {RECURSOS.map((r, i) => {
              const Icon = r.icon;
              return (
                <div key={i} className="card">
                  <div className="icon-box" style={{ background: r.bg, color: r.cor }}>
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{r.titulo}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{r.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA EM 3 PASSOS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Implantação rápida</span>
            <h2>Comece a usar em menos de 1 dia</h2>
          </div>

          <div className="grid-3">
            <div className="card">
              <span className="badge" style={{ background: 'rgba(239,68,68,0.16)', color: '#f87171', marginBottom: '0.75rem' }}>PASSO 1</span>
              <h3 style={{ marginBottom: '0.4rem' }}>Personalizamos para sua oficina</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Colocamos o nome da sua oficina, configuramos seu banco exclusivo na nuvem e liberamos seu acesso no PC e celular.
              </p>
            </div>
            <div className="card">
              <span className="badge" style={{ background: 'rgba(59,130,246,0.16)', color: '#60a5fa', marginBottom: '0.75rem' }}>PASSO 2</span>
              <h3 style={{ marginBottom: '0.4rem' }}>Você já começa sem travar</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Não precisa parar tudo para cadastrar antes: conforme atende os carros e lança notas antigas, clientes e veículos já ficam salvos sozinhos.
              </p>
            </div>
            <div className="card">
              <span className="badge" style={{ background: 'rgba(16,185,129,0.16)', color: '#34d399', marginBottom: '0.75rem' }}>PASSO 3</span>
              <h3 style={{ marginBottom: '0.4rem' }}>Controle total na palma da mão</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Acompanhe o pátio, cobre notas pelo WhatsApp, receba retorno de revisões e tenha seu caixa organizado todo dia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="section">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Investimento</span>
            <h2>Escolha o plano ideal para o tamanho da sua oficina</h2>
            <p>Sem fidelidade abusiva e com suporte direto pelo WhatsApp para configurar tudo com você.</p>
          </div>

          <div className="grid-2" style={{ maxWidth: '880px', margin: '0 auto' }}>
            <div className="card pricing-card">
              <div>
                <span className="badge" style={{ background: 'rgba(59,130,246,0.16)', color: '#60a5fa', marginBottom: '0.75rem' }}>OFICINA ESSENCIAL</span>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Gestão de Oficina</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.1rem' }}>
                  Ideal para oficinas mecânicas que querem organizar pátio, agenda, O.S. e contas a receber.
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>R$</span>
                  <strong style={{ fontSize: '2.75rem', fontWeight: 900 }}>{CONFIG.precoEssencial}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>/mês</span>
                </div>
                <ul className="pricing-list">
                  <li><CheckCircle2 size={16} color="#10b981" /> Ordens de Serviço + Pátio em tempo real</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Agenda com fila "Aguardando lá fora"</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Notas em PNG / Cupom 80mm / A4 + Notas Antigas</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Lembretes de Revisão no WhatsApp</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> PC + Celular sincronizados na nuvem</li>
                </ul>
              </div>
              <a
                href={wppLink(`Olá! Tenho interesse no Plano Oficina Essencial (R$ ${CONFIG.precoEssencial}/mês) do ${CONFIG.marca}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ width: '100%' }}
              >
                Quero este plano <ArrowRight size={16} />
              </a>
            </div>

            <div className="card pricing-card featured">
              <div>
                <span className="badge" style={{ background: '#ef4444', color: '#fff', marginBottom: '0.75rem' }}>MAIS ESCOLHIDO</span>
                <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Oficina + Autopeças Completo</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '1.1rem' }}>
                  Tudo do Essencial + controle completo de autopeças, vendas de balcão, pedidos e encomendas.
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.25rem', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>R$</span>
                  <strong style={{ fontSize: '2.75rem', fontWeight: 900 }}>{CONFIG.precoCompleto}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>/mês</span>
                </div>
                <ul className="pricing-list">
                  <li><CheckCircle2 size={16} color="#10b981" /> <strong>Tudo do plano Oficina Essencial</strong></li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Catálogo de Peças com busca inteligente e baixa automática</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Venda de Balcão com recibo instantâneo</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Pedidos & Cotações direto no WhatsApp dos fornecedores</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Controle de Encomendas (Mercado Livre / sob medida) com margem</li>
                  <li><CheckCircle2 size={16} color="#10b981" /> Personalização com a marca da sua oficina + suporte prioritário</li>
                </ul>
              </div>
              <a
                href={wppLink(`Olá! Quero conhecer o Plano Completo (R$ ${CONFIG.precoCompleto}/mês) do ${CONFIG.marca} para minha oficina/autopeças!`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-red"
                style={{ width: '100%' }}
              >
                Agendar Demonstração Gratuita <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="section section-alt">
        <div className="container">
          <div className="section-head">
            <span className="section-tag">Perguntas Frequentes</span>
            <h2>Tire suas dúvidas</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const aberto = faqAberto === idx;
              return (
                <div key={idx} className="faq-item">
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setFaqAberto(aberto ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: aberto ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        flexShrink: 0
                      }}
                    />
                  </button>
                  {aberto && <div className="faq-a">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="section" style={{ textAlign: 'center' }}>
        <div className="container">
          <div
            className="card"
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              padding: '3rem 1.75rem',
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.16), rgba(59, 130, 246, 0.12))',
              borderColor: 'rgba(239, 68, 68, 0.35)'
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', marginBottom: '0.75rem' }}>
              Quer ver o {CONFIG.marca} funcionando ao vivo?
            </h2>
            <p style={{ color: '#cbd5e1', maxWidth: '580px', margin: '0 auto 1.75rem' }}>
              Chame no WhatsApp agora e veja em 5 minutos como sua oficina pode sair do papel e trabalhar com controle total no PC e no celular.
            </p>
            <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="btn btn-green" style={{ padding: '0.95rem 1.8rem', fontSize: '1rem' }}>
              <MessageCircle size={19} /> Falar no WhatsApp Agora
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="lp-footer">
        <div className="container">
          <strong>{CONFIG.marca}</strong> — {CONFIG.subtituloMarca} • Todos os direitos reservados.
        </div>
      </footer>

      {/* BOTÃO FLUTUANTE WHATSAPP */}
      <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="wpp-float">
        <MessageCircle size={19} /> Falar no WhatsApp
      </a>
    </div>
  );
}
