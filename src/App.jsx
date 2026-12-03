import React, { useEffect, useState } from 'react';
import {
  MessageCircle, Check, Play, Mail, WifiOff, Lock, CarFront, HandCoins, PackageX,
  FileX2, Droplet, Users, ShoppingCart, ClipboardList, CalendarClock, Bell, Truck, Gauge, FileText, ChevronDown
} from 'lucide-react';
import { eventoPixel, iniciarPixel, observarUmaVez } from './pixel.js';

// =========================================================================
// CONFIGURAÇÕES (mude aqui: contato, preços, links e pendências)
// =========================================================================
const CONFIG = {
  marca: 'AutoGestor',
  whatsappNumero: '5577999695024',
  whatsappExibicao: '(77) 99969-5024',
  email: 'luanfelipepf@gmail.com',
  msgWhatsapp: 'Olá! Vi o anúncio do AutoGestor e quero saber mais.',

  precoMensal: 50,
  precoAnual: 400,
  diasTeste: 7,
  // Opcionais da oferta: deixe null para esconder (use só se for verdade!)
  parcelasAnual: null,          // ex.: { vezes: 12, valor: '39,96' }
  lancamentoAte: null,          // ex.: '31/01/2027'  -> "Preço de lançamento válido até 31/01/2027"

  // Endereço do sistema (versão online com banco). Vazio = o teste grátis é pedido pelo WhatsApp.
  linkApp: 'https://autogestor-app-iota.vercel.app', // trocar pelo domínio próprio quando tiver
  linkDemo: 'https://autogestor-demo.vercel.app',
  videoDemo: '',                // ex.: '/video/os-whatsapp.mp4' (vídeo 2, sem som)

  // Rodapé (a Meta pede nome/CNPJ e as políticas publicadas)
  responsavel: '',              // ex.: nome completo ou razão social
  documento: '',                // ex.: 'CNPJ 00.000.000/0001-00'

  // Pixel da Meta: coloque o ID para ligar PageView, ViewContent e Lead
  metaPixelId: ''
};

const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
const ANUAL_MES = '33,33';
const ECONOMIA = CONFIG.precoMensal * 12 - CONFIG.precoAnual;

const wppLink = (msg = CONFIG.msgWhatsapp) => `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(msg)}`;

// Repassa os parâmetros do anúncio (utm_*, fbclid) para o sistema, para medir de onde veio o teste
const paramsCampanha = () => {
  try {
    const q = new URLSearchParams(window.location.search);
    const out = new URLSearchParams();
    q.forEach((v, k) => { if (k.startsWith('utm_') || k === 'fbclid') out.set(k, v); });
    return out;
  } catch { return new URLSearchParams(); }
};

const linkTeste = (plano) => {
  if (!CONFIG.linkApp) {
    return wppLink(`Olá! Quero testar o AutoGestor grátis por ${CONFIG.diasTeste} dias${plano ? ` (tenho interesse no plano ${plano})` : ''}. Nome da oficina: `);
  }
  const p = paramsCampanha();
  p.set('cadastro', '1');
  if (plano) p.set('plano', plano);
  return `${CONFIG.linkApp.replace(/\/$/, '')}/?${p.toString()}`;
};

const clicouTeste = (origem) => eventoPixel('Lead', { content_name: `teste_gratis_${origem}`, currency: 'BRL', value: 0 });
const clicouWpp = (origem) => eventoPixel('Lead', { content_name: `whatsapp_${origem}`, currency: 'BRL', value: 0 });

// =========================================================================
// CONTEÚDO (mesmas palavras dos 5 anúncios)
// =========================================================================
const DORES = [
  { icon: CarFront, t: 'Carro esquecido no pátio, sem saber o que falta fazer' },
  { icon: HandCoins, t: 'Cliente que não pagou e você nem lembra quanto deve' },
  { icon: PackageX, t: 'Peça que acabou bem na hora do serviço' },
  { icon: FileX2, t: 'O.S. em papel que some, rasga ou ninguém entende a letra' },
  { icon: Droplet, t: 'Cliente que fez a troca de óleo no concorrente porque ninguém avisou' }
];

const PASSOS = [
  { t: 'Chegou um carro?', d: 'Um toque e a O.S. está aberta, com placa, cliente e defeito.' },
  { t: 'Lance peças e mão de obra', d: 'O estoque baixa sozinho e o valor vai somando.' },
  { t: 'Terminou?', d: 'A nota sai pronta em imagem, cupom 80 mm, folha A4 ou direto no WhatsApp do cliente.' }
];

const FUNCOES = [
  { img: 'patio', icon: Gauge, t: 'Pátio ao vivo', d: 'Quem está aguardando, em serviço e pronto para entrega, com o total no pátio.' },
  { img: 'os', icon: ClipboardList, t: 'Ordens de serviço', d: 'Peças, mão de obra, desconto e forma de pagamento numa tela só.' },
  { img: 'nota', icon: FileText, t: 'Notas e cobrança', d: 'Imagem, cupom 80 mm, folha A4 e envio no WhatsApp, com o nome da sua oficina.' },
  { img: 'fiado', icon: HandCoins, t: 'Contas a receber / fiado', d: 'Extrato por cliente, nota mais antiga em aberto e cobrança com um toque.' },
  { img: 'estoque', icon: PackageX, t: 'Estoque com alerta de mínimo', d: 'Avisa antes de a peça acabar.' },
  { img: 'pedidos', icon: Truck, t: 'Pedidos e cotação para fornecedores', d: 'Monte a lista e mande pelo WhatsApp do vendedor.' },
  { img: 'agenda', icon: CalendarClock, t: 'Agenda', d: 'Com a fila de quem está "aguardando lá fora".' },
  { img: 'revisoes', icon: Bell, t: 'Revisões', d: 'Lembra quando o cliente precisa voltar (óleo, correia, freios) e manda o aviso pronto no WhatsApp.' }
];

const EXTRAS = [
  { icon: ShoppingCart, t: 'Venda de balcão', d: 'Para a autopeças: carrinho, baixa no estoque e histórico.' },
  { icon: Lock, t: 'Caixa protegido por senha', d: 'Só o dono vê o faturamento.' },
  { icon: WifiOff, t: 'Celular e PC, até sem internet', d: 'Sincroniza sozinho quando a conexão volta.' },
  { icon: Users, t: 'Funcionários', d: 'Cada um com seu login, na mesma empresa.' }
];

const FAQ = [
  { q: 'Quanto custa?', a: `R$ ${fmt(CONFIG.precoMensal)} por mês, ou R$ ${fmt(CONFIG.precoAnual)} por ano na oferta de lançamento (R$ ${ANUAL_MES} por mês). Antes, ${CONFIG.diasTeste} dias grátis sem cartão.` },
  { q: 'Preciso de computador?', a: 'Não. Funciona no celular e no PC, pelo navegador. Não precisa instalar nada.' },
  { q: 'E se a internet cair?', a: 'Continua funcionando e sincroniza sozinho quando a internet volta.' },
  { q: 'É difícil de usar?', a: 'Botões grandes e diretos: chegou carro, abrir O.S., finalizar venda. O funcionário aprende no primeiro dia.' },
  { q: 'Meus dados ficam seguros?', a: 'Cada oficina só enxerga os próprios dados, guardados na nuvem com cópia diária. O caixa tem senha.' },
  { q: 'Funciona para autopeças também?', a: 'Sim: venda de balcão, estoque com alerta de mínimo e pedidos a fornecedores.' },
  { q: 'Posso colocar meus funcionários?', a: 'Sim, cada um com seu login, todos na mesma empresa.' },
  { q: 'Como faço para cancelar?', a: 'Pelo WhatsApp, sem multa.' },
  { q: 'Emite nota fiscal eletrônica (NF-e/NFC-e)?', a: 'Não. O AutoGestor gera nota de cobrança e recibo (imagem, cupom 80 mm, A4 e WhatsApp) com os dados da sua oficina. A nota fiscal eletrônica continua sendo emitida pelo sistema que você já usa para isso.' }
];

// =========================================================================
// PEÇAS VISUAIS
// =========================================================================
function Celular({ img, alt, prioridade = false, className = '', ampliar = false }) {
  if (img === 'nota') {
    // A nota real gerada pelo sistema, do jeito que o cliente recebe no WhatsApp
    return (
      <div className={`celular celular-wpp ${className}`}>
        <div className="celular-tela">
          <div className="wpp-topo" aria-hidden="true"><span className="wpp-avatar">J</span><span><b>João Pereira</b><small>online</small></span></div>
          <div className="wpp-conversa">
            <figure className="wpp-balao">
              <img src="/img/nota.webp" alt={alt} width="760" height="661" loading="lazy" decoding="async" />
              <figcaption>Nota da O.S. 0002, total R$ 239,80. Obrigado pela preferência!<span className="wpp-hora">16:21 ✓✓</span></figcaption>
            </figure>
          </div>
        </div>
      </div>
    );
  }
  const imagem = (
    <img
      src={`/img/tel/${img}-390.webp`}
      srcSet={`/img/tel/${img}-390.webp 390w, /img/tel/${img}.webp 780w`}
      sizes="(max-width: 640px) 45vw, 300px"
      alt={alt}
      width="390"
      height="844"
      loading={prioridade ? 'eager' : 'lazy'}
      fetchpriority={prioridade ? 'high' : undefined}
      decoding="async"
    />
  );
  return (
    <div className={`celular ${className}`}>
      <div className="celular-tela">
        {ampliar ? <a href={`/img/tel/${img}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar: ${alt}`}>{imagem}</a> : imagem}
      </div>
    </div>
  );
}

function BotaoTeste({ origem, plano, children, className = '' }) {
  return (
    <a href={linkTeste(plano)} target={CONFIG.linkApp ? undefined : '_blank'} rel="noopener noreferrer"
      className={`btn btn-vermelho ${className}`} onClick={() => clicouTeste(origem)}>
      {children || `Testar grátis por ${CONFIG.diasTeste} dias`}
    </a>
  );
}

function Confianca({ itens, centro }) {
  return (
    <ul className={`confianca ${centro ? 'centro' : ''}`}>
      {itens.map((t) => <li key={t}><Check size={16} aria-hidden="true" /> {t}</li>)}
    </ul>
  );
}

// =========================================================================
// PÁGINA
// =========================================================================
export default function App() {
  const [faqAberta, setFaqAberta] = useState(0);

  useEffect(() => {
    iniciarPixel(CONFIG.metaPixelId);
    return observarUmaVez('oferta', () => eventoPixel('ViewContent', { content_name: 'oferta_precos', currency: 'BRL', value: CONFIG.precoAnual }));
  }, []);

  return (
    <>
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>

      <header className="topo">
        <div className="largura topo-linha">
          <a href="#inicio" className="marca"><span className="marca-icone" aria-hidden="true">A</span>{CONFIG.marca}</a>
          <BotaoTeste origem="topo" className="btn-pequeno">Testar grátis</BotaoTeste>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. TOPO */}
        <section id="inicio" className="abertura">
          <div className="largura abertura-grade">
            <div className="abertura-texto">
              <h1>Sua oficina ainda roda no caderninho?</h1>
              <p className="abertura-sub">Pátio, ordens de serviço, estoque, fiado e revisões no celular e no PC. Até sem internet.</p>
              <BotaoTeste origem="hero" className="btn-grande" />
              <p className="faixa-lancamento">🔥 Lançamento: plano anual por <strong>R$ {fmt(CONFIG.precoAnual)}</strong> (R$ 33/mês)</p>
              <Confianca itens={['Sem instalar nada', 'Funciona no celular e no PC', 'Cancele quando quiser']} />
            </div>
            <div className="abertura-midia">
              <Celular img="patio" prioridade alt="Celular mostrando o pátio da oficina: 4 veículos, 1 aguardando, 2 em serviço, 1 pronto, total no pátio R$ 659,80" />
            </div>
          </div>
        </section>

        {/* 2. DORES */}
        <section className="secao dores">
          <div className="largura">
            <h2>Se você se identifica com isso…</h2>
            <ul className="dores-lista">
              {DORES.map(({ icon: Icon, t }) => (
                <li key={t}><Icon size={24} aria-hidden="true" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. APRESENTAÇÃO */}
        <section className="secao apresentacao">
          <div className="largura apresentacao-grade">
            <div>
              <h2>Conheça o {CONFIG.marca}</h2>
              <p className="lead">O sistema feito para o dia a dia da oficina mecânica e autopeças. Do carro chegar até a nota no WhatsApp do cliente.</p>
            </div>
            {CONFIG.videoDemo ? (
              <div className="video-moldura">
                <video src={CONFIG.videoDemo} autoPlay muted loop playsInline preload="metadata" aria-label="Demonstração: da O.S. até a nota no WhatsApp" />
              </div>
            ) : (
              <div className="dupla">
                <Celular img="os" alt="Ordem de serviço do Strada com pastilha de freio, filtro de óleo e troca de óleo, total R$ 239,80" />
                <Celular img="nota" alt="Nota da O.S. 0002 com o nome, CNPJ e WhatsApp da oficina, total R$ 239,80" />
              </div>
            )}
          </div>
        </section>

        {/* 4. COMO FUNCIONA */}
        <section id="como-funciona" className="secao passos">
          <div className="largura">
            <h2>Como funciona em 3 passos</h2>
            <ol className="passos-lista">
              {PASSOS.map((p, i) => (
                <li key={p.t}>
                  <span className="passo-num" aria-hidden="true">{i + 1}</span>
                  <h3>{p.t}</h3>
                  <p>{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. FUNCIONALIDADES */}
        <section id="funcoes" className="secao funcoes">
          <div className="largura">
            <h2>Tudo o que a oficina precisa, num lugar só</h2>
            <p className="lead">Telas reais do sistema.</p>
            <div className="funcoes-grade">
              {FUNCOES.map(({ img, icon: Icon, t, d }) => (
                <article key={t} className="funcao">
                  <Celular img={img} ampliar alt={`Tela do AutoGestor: ${t}`} />
                  <div className="funcao-texto">
                    <h3><Icon size={20} aria-hidden="true" /> {t}</h3>
                    <p>{d}</p>
                  </div>
                </article>
              ))}
            </div>
            <ul className="extras">
              {EXTRAS.map(({ icon: Icon, t, d }) => (
                <li key={t}><Icon size={22} aria-hidden="true" /><div><strong>{t}</strong><span>{d}</span></div></li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. PALMA DA MÃO */}
        <section className="secao palma">
          <div className="largura palma-grade">
            <Celular img="caixa" alt="Painel no celular com o caixa protegido por senha e o alerta de peças em estoque crítico" />
            <div>
              <h2>A sua oficina na palma da mão</h2>
              <p className="lead">Veja o pátio, o que tem para receber, quem vem amanhã e o que precisa pedir, de onde você estiver.</p>
              <ul className="palma-lista">
                <li><Gauge size={20} aria-hidden="true" /> Carros no pátio e total em serviço</li>
                <li><HandCoins size={20} aria-hidden="true" /> Quanto tem para receber</li>
                <li><CalendarClock size={20} aria-hidden="true" /> Quem está agendado</li>
                <li><Truck size={20} aria-hidden="true" /> Peças que precisam ser pedidas</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7. PROVA (só material real) */}
        <section className="secao prova">
          <div className="largura prova-caixa">
            <h2>Teste grátis por {CONFIG.diasTeste} dias e veja na sua oficina</h2>
            <p className="lead">Todas as telas desta página são do sistema funcionando. Prefere mexer antes de se cadastrar? Abra a demonstração no celular.</p>
            <div className="acoes">
              <BotaoTeste origem="prova" />
              <a className="btn btn-contorno" href={CONFIG.linkDemo} target="_blank" rel="noopener noreferrer" onClick={() => eventoPixel('ViewContent', { content_name: 'demo' })}>
                <Play size={18} aria-hidden="true" /> Ver a demonstração
              </a>
            </div>
            <p className="nota-pequena">Na demonstração, entre com usuário <strong>admin</strong> e senha <strong>admin</strong>.</p>
          </div>
        </section>

        {/* 8. OFERTA */}
        <section id="oferta" className="secao oferta">
          <div className="largura">
            <h2>Escolha o seu plano</h2>
            <p className="lead">Os dois começam com {CONFIG.diasTeste} dias grátis, sem cartão.</p>
            <div className="planos">
              <article className="plano plano-anual">
                <span className="selo">Oferta de lançamento</span>
                <h3>🔥 Plano Anual</h3>
                <p className="de">De <s>R$ {fmt(CONFIG.precoMensal * 12)},00</s> por</p>
                <p className="preco"><span className="rs">R$</span>{fmt(CONFIG.precoAnual)}<span className="per">,00/ano</span></p>
                <p className="equivale">Equivale a <strong>R$ {ANUAL_MES} por mês</strong></p>
                <p className="economia">Você economiza R$ {fmt(ECONOMIA)} (4 meses grátis)</p>
                {CONFIG.parcelasAnual && <p className="parcelas">ou {CONFIG.parcelasAnual.vezes}x de R$ {CONFIG.parcelasAnual.valor} no cartão</p>}
                <BotaoTeste origem="oferta_anual" plano="anual" className="btn-largo">Garantir o preço de lançamento</BotaoTeste>
                {CONFIG.lancamentoAte && <p className="prazo">Preço de lançamento válido até {CONFIG.lancamentoAte}</p>}
              </article>
              <article className="plano">
                <h3>Plano Mensal</h3>
                <p className="preco"><span className="rs">R$</span>{fmt(CONFIG.precoMensal)}<span className="per">,00/mês</span></p>
                <p className="equivale">Menos de R$ 1,70 por dia</p>
                <p className="economia neutra">Sem fidelidade</p>
                <BotaoTeste origem="oferta_mensal" plano="mensal" className="btn-largo btn-secundario">Assinar mensal</BotaoTeste>
              </article>
            </div>
            <div className="incluso">
              <p><strong>Nos dois planos:</strong> teste grátis de {CONFIG.diasTeste} dias sem cartão, todas as funcionalidades, celular e PC, funcionários, suporte pelo WhatsApp e atualizações. Cancele quando quiser, sem multa.</p>
              <p className="ancora">Uma única troca de óleo que o sistema te lembra de avisar já paga o mês inteiro.</p>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section id="duvidas" className="secao faq">
          <div className="largura largura-texto">
            <h2>Perguntas frequentes</h2>
            {FAQ.map((f, i) => {
              const aberta = faqAberta === i;
              return (
                <div key={f.q} className={`faq-item ${aberta ? 'aberta' : ''}`}>
                  <h3>
                    <button type="button" aria-expanded={aberta} aria-controls={`faq-${i}`} onClick={() => setFaqAberta(aberta ? -1 : i)}>
                      {f.q} <ChevronDown size={20} aria-hidden="true" />
                    </button>
                  </h3>
                  <p id={`faq-${i}`} hidden={!aberta}>{f.a}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 10. CHAMADA FINAL */}
        <section className="secao final">
          <div className="largura largura-texto final-caixa">
            <h2>O que você está esperando para organizar a sua oficina?</h2>
            <p className="lead">Cada dia no caderninho é carro esquecido, fiado que não volta e cliente que vai para o concorrente. Teste o {CONFIG.marca} por {CONFIG.diasTeste} dias e garanta o plano anual de lançamento por R$ {fmt(CONFIG.precoAnual)}.</p>
            <BotaoTeste origem="final" className="btn-grande">Quero testar grátis agora</BotaoTeste>
            <Confianca centro itens={['Sem instalar nada', 'Cancele quando quiser', 'Suporte pelo WhatsApp']} />
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="largura rodape-grade">
          <div>
            <strong className="rodape-marca">{CONFIG.marca}</strong>
            <p>Sistema para oficinas mecânicas e autopeças.</p>
            {(CONFIG.responsavel || CONFIG.documento) && <p>{[CONFIG.responsavel, CONFIG.documento].filter(Boolean).join(', ')}</p>}
          </div>
          <div className="rodape-links">
            <a href={wppLink()} target="_blank" rel="noopener noreferrer" onClick={() => clicouWpp('rodape')}><MessageCircle size={16} aria-hidden="true" /> {CONFIG.whatsappExibicao}</a>
            <a href={`mailto:${CONFIG.email}`}><Mail size={16} aria-hidden="true" /> {CONFIG.email}</a>
            <a href="/privacidade.html">Política de Privacidade</a>
            <a href="/termos.html">Termos de Uso</a>
          </div>
        </div>
      </footer>

      <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="wpp-flutuante" aria-label="Falar no WhatsApp" onClick={() => clicouWpp('flutuante')}>
        <MessageCircle size={28} aria-hidden="true" />
      </a>
    </>
  );
}
