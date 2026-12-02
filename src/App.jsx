import React, { useState } from 'react';
import { MessageCircle, Check, Play, Mail, Smartphone, WifiOff, Lock } from 'lucide-react';

// =========================================================================
// CONFIGURAÇÕES RÁPIDAS (nome, contato e preços)
// =========================================================================
const CONFIG = {
  marca: 'AutoGestor',
  whatsappNumero: '5577999695024',
  whatsappExibicao: '(77) 99969-5024',
  email: 'luanfelipepf@gmail.com',
  mensagemPadraoWpp: 'Olá! Vi a página do AutoGestor e quero saber mais para a minha oficina.',
  precoMensal: 50,
  precoAnual: 400,
  // Demonstração online (modo demo do sistema: usuário admin / senha admin)
  linkDemo: 'https://autogestor-demo.vercel.app'
};

const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
const ANUAL_POR_MES = Math.round((CONFIG.precoAnual / 12) * 100) / 100;
const ECONOMIA_ANUAL = CONFIG.precoMensal * 12 - CONFIG.precoAnual;
const MESES_GRATIS = Math.floor(ECONOMIA_ANUAL / CONFIG.precoMensal);
const DESCONTO_PCT = Math.round((ECONOMIA_ANUAL / (CONFIG.precoMensal * 12)) * 100);

const wppLink = (msg = CONFIG.mensagemPadraoWpp) =>
  `https://wa.me/${CONFIG.whatsappNumero}?text=${encodeURIComponent(msg)}`;

const DIA = [
  {
    hora: '7h40',
    titulo: 'Chegou carro e o pátio está cheio',
    texto: 'Anote na fila "Aguardando lá fora": nome, placa e o que o cliente pediu. Abriu vaga, vira O.S. com um toque, sem digitar de novo.',
    img: { src: '/img/agenda.webp', alt: 'Tela da agenda com a fila de carros aguardando lá fora', w: 2560, h: 925 }
  },
  {
    hora: '8h30',
    titulo: 'O.S. aberta pela placa',
    texto: 'Digitou a placa, o sistema acha o carro e o dono. Cliente novo fica cadastrado sozinho para a próxima vez.'
  },
  {
    hora: '11h00',
    titulo: 'O pátio inteiro numa tela',
    texto: 'Quem está aguardando, em serviço ou pronto, há quanto tempo e quanto tem de serviço parado no pátio.',
    img: { src: '/img/patio.webp', alt: 'Painel do pátio com três carros, cada um com status, defeito e valor', w: 2560, h: 980 }
  },
  {
    hora: '14h00',
    titulo: 'Faltou peça',
    texto: 'Monte o pedido pelo código, mande a cotação no WhatsApp do vendedor e dê entrada no estoque quando a peça chegar.'
  },
  {
    hora: '16h20',
    titulo: 'Serviço pronto',
    texto: 'Avise o cliente no WhatsApp e mande a nota com o nome e o CNPJ da sua oficina: imagem, cupom 80 mm ou folha A4.'
  },
  {
    hora: '18h00',
    titulo: 'Fechamento do dia',
    texto: 'Quem pagou metade fica com o saldo anotado. A lista de quem está devendo está a um toque, e o caixa só abre com a sua senha.'
  },
  {
    hora: '3 meses depois',
    titulo: 'O cliente volta',
    texto: 'O sistema avisa que está na hora da troca de óleo ou da correia e abre o WhatsApp com a mensagem pronta.'
  }
];

const CADERNO = [
  ['Nota antiga perdida no meio das folhas', 'Lista de quem deve, com pagamento parcial e data'],
  ['Carro lá fora e ninguém lembra a ordem', 'Fila de chegada com o pedido de cada cliente'],
  ['Cliente some depois da troca de óleo', 'Lembrete no WhatsApp na data certa'],
  ['Peça acaba e só descobre com o carro aberto', 'Aviso de estoque mínimo e pedido ao fornecedor'],
  ['Faturamento à vista de quem passa no balcão', 'Caixa escondido, abre só com senha']
];

const FAQS = [
  {
    q: 'Preciso instalar algum programa?',
    a: 'Não. Abre no navegador do computador e do celular, e dá para colocar um atalho na tela como se fosse aplicativo.'
  },
  {
    q: 'E se a internet da oficina cair?',
    a: 'Você continua trabalhando. Tudo fica guardado no aparelho e vai para a nuvem sozinho quando a internet voltar.'
  },
  {
    q: 'Tenho um monte de nota antiga no caderno. Consigo passar?',
    a: 'Consegue. Tem um botão de nota antiga: você lança o cliente, a data e o valor, sem precisar de placa e sem mexer no estoque.'
  },
  {
    q: 'A nota sai com o nome da minha oficina?',
    a: 'Sai. No primeiro acesso você preenche nome, CNPJ, telefone, WhatsApp e endereço. Eles aparecem na nota, no cupom, na imagem e nas mensagens.'
  },
  {
    q: 'Tem fidelidade ou multa para cancelar?',
    a: 'No mensal não tem fidelidade: parou de pagar, encerra. No anual você paga uma vez e usa os 12 meses com desconto.'
  },
  {
    q: 'Tem limite de usuários, carros ou notas?',
    a: 'Não. PC do balcão e celulares da oficina, com quantos carros, clientes, peças e notas precisar, pelo mesmo valor.'
  },
  {
    q: 'Meus dados ficam seguros?',
    a: 'Ficam na nuvem, separados dos dados de outras oficinas, com cópia de segurança diária. Se um dia atrasar o pagamento, nada é apagado: volta tudo quando regularizar.'
  }
];

const RECURSOS = [
  'Pátio em tempo real e ordens de serviço',
  'Agenda com fila de quem está aguardando lá fora',
  'Nota em imagem, cupom 80 mm e A4, com seu CNPJ',
  'Notas antigas do caderno e pagamento parcial',
  'Peças, estoque e venda de balcão',
  'Pedidos e cotações no WhatsApp do fornecedor',
  'Lembrete de troca de óleo e correia',
  'PC e celulares juntos, funciona sem internet',
  'Usuários ilimitados e suporte no WhatsApp'
];

function BotaoWpp({ msg, children, className = '' }) {
  return (
    <a href={wppLink(msg)} target="_blank" rel="noopener noreferrer" className={`btn btn-wpp ${className}`}>
      <MessageCircle size={19} aria-hidden="true" /> {children}
    </a>
  );
}

function BotaoDemo({ children = 'Testar a demonstração', className = '' }) {
  return (
    <a href={CONFIG.linkDemo} target="_blank" rel="noopener noreferrer" className={`btn btn-amarelo ${className}`}>
      <Play size={18} aria-hidden="true" /> {children}
    </a>
  );
}

export default function App() {
  const [cobranca, setCobranca] = useState('anual');

  return (
    <>
      <a href="#conteudo" className="pular">Pular para o conteúdo</a>

      <header className="topo">
        <div className="largura topo-linha">
          <a href="#inicio" className="marca" aria-label={`${CONFIG.marca}, início`}>
            <span className="marca-selo" aria-hidden="true">A</span>
            {CONFIG.marca}
          </a>
          <nav className="topo-nav" aria-label="Seções">
            <a href="#dia">Como funciona</a>
            <a href="#preco">Preço</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a href={CONFIG.linkDemo} target="_blank" rel="noopener noreferrer" className="topo-demo">Testar grátis</a>
        </div>
      </header>

      <main id="conteudo">
        {/* ===== Abertura ===== */}
        <section id="inicio" className="abertura">
          <div className="largura abertura-grade">
            <div className="abertura-texto">
              <p className="abertura-para">Para oficina mecânica e autopeças</p>
              <h1>O caderno da oficina, agora no celular.</h1>
              <p className="abertura-sub">
                Abra a O.S. pela placa, saiba quem está devendo e mande a nota no WhatsApp do cliente.
                No PC do balcão e no celular ao mesmo tempo, até sem internet.
              </p>
              <div className="acoes">
                <BotaoDemo />
                <BotaoWpp>Falar no WhatsApp</BotaoWpp>
              </div>
              <p className="abertura-nota">
                Na demonstração entre com usuário <b>admin</b> e senha <b>admin</b>.<br />
                R$ {fmt(CONFIG.precoMensal)} por mês, ou R$ {fmt(CONFIG.precoAnual)} por ano.
              </p>
            </div>

            <figure className="papel-cena" aria-label="Nota gerada pelo sistema e enviada no WhatsApp">
              <div className="papel">
                <img src="/img/nota.webp" width="760" height="661" alt="Nota da ordem de serviço 0002 da Oficina Boa Viagem: pastilha de freio, filtro de óleo e troca de óleo, total R$ 239,80" />
                <span className="papel-picote" aria-hidden="true" />
              </div>
              <div className="balao" aria-hidden="true">
                <span className="balao-nome">Para: João Pereira</span>
                <span>Nota da O.S. 0002</span>
                <span>Strada, placa JKL9A12</span>
                <strong>Total R$ 239,80</strong>
                <span className="balao-hora">16:21 ✓✓</span>
              </div>
              <figcaption>Nota de verdade, gerada pelo sistema com os dados da oficina.</figcaption>
            </figure>
          </div>
        </section>

        {/* ===== Um dia na oficina ===== */}
        <section id="dia" className="dia">
          <div className="largura">
            <h2>Um dia na oficina com o {CONFIG.marca}</h2>
            <ol className="linha-tempo">
              {DIA.map((p) => (
                <li key={p.hora} className={p.img ? 'com-imagem' : ''}>
                  <span className="hora">{p.hora}</span>
                  <div className="passo">
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                    {p.img && (
                      <div className="tela">
                        <img src={p.img.src} alt={p.img.alt} width={p.img.w} height={p.img.h} loading="lazy" />
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <div className="dia-fim">
              <BotaoDemo>Ver isso funcionando agora</BotaoDemo>
            </div>
          </div>
        </section>

        {/* ===== Caderno x AutoGestor ===== */}
        <section className="comparar" aria-labelledby="comparar-titulo">
          <div className="largura">
            <h2 id="comparar-titulo">O que muda em relação ao caderno</h2>
            <div className="comparar-grade">
              <div className="caderno">
                <h3>No caderno</h3>
                <ul>
                  {CADERNO.map(([antes]) => <li key={antes}>{antes}</li>)}
                </ul>
              </div>
              <div className="sistema">
                <h3>No {CONFIG.marca}</h3>
                <ul>
                  {CADERNO.map(([, depois]) => (
                    <li key={depois}><Check size={18} aria-hidden="true" /> {depois}</li>
                  ))}
                </ul>
              </div>
            </div>
            <ul className="garantias">
              <li><Smartphone size={20} aria-hidden="true" /> PC e celular juntos, sem instalar nada</li>
              <li><WifiOff size={20} aria-hidden="true" /> Continua funcionando se a internet cair</li>
              <li><Lock size={20} aria-hidden="true" /> Dados da sua oficina separados e com cópia diária</li>
            </ul>
          </div>
        </section>

        {/* ===== Preço ===== */}
        <section id="preco" className="preco">
          <div className="largura preco-grade">
            <div className="preco-texto">
              <h2>Um preço, tudo incluso</h2>
              <p>
                Sem taxa de implantação e sem cobrar por usuário. Uma nota antiga que você deixa de esquecer
                de cobrar já paga o mês.
              </p>
              <ul className="preco-lista">
                {RECURSOS.map((r) => <li key={r}><Check size={18} aria-hidden="true" /> {r}</li>)}
              </ul>
            </div>

            <div className="etiqueta">
              <div className="alternar" role="radiogroup" aria-label="Forma de pagamento">
                {[
                  { id: 'anual', label: 'Anual', extra: `-${DESCONTO_PCT}%` },
                  { id: 'mensal', label: 'Mensal' }
                ].map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    role="radio"
                    aria-checked={cobranca === op.id}
                    className={cobranca === op.id ? 'ativo' : ''}
                    onClick={() => setCobranca(op.id)}
                  >
                    {op.label}{op.extra && <span className="alternar-extra">{op.extra}</span>}
                  </button>
                ))}
              </div>

              {cobranca === 'anual' ? (
                <div className="valor" aria-live="polite">
                  <p className="valor-numero"><span className="valor-rs">R$</span>{fmt(CONFIG.precoAnual)}<span className="valor-per">por ano</span></p>
                  <p className="valor-detalhe">
                    Sai por <b>R$ {fmt(ANUAL_POR_MES)} por mês</b>. São {MESES_GRATIS} meses de graça:
                    você economiza R$ {fmt(ECONOMIA_ANUAL)} em relação ao mensal.
                  </p>
                </div>
              ) : (
                <div className="valor" aria-live="polite">
                  <p className="valor-numero"><span className="valor-rs">R$</span>{fmt(CONFIG.precoMensal)}<span className="valor-per">por mês</span></p>
                  <p className="valor-detalhe">Sem fidelidade. Menos de R$ 1,70 por dia.</p>
                </div>
              )}

              <BotaoWpp
                className="largo"
                msg={cobranca === 'anual'
                  ? `Olá! Quero assinar o ${CONFIG.marca} no plano anual (R$ ${fmt(CONFIG.precoAnual)} por ano).`
                  : `Olá! Quero assinar o ${CONFIG.marca} no plano mensal (R$ ${fmt(CONFIG.precoMensal)} por mês).`}
              >
                Assinar o {cobranca === 'anual' ? 'anual' : 'mensal'} pelo WhatsApp
              </BotaoWpp>
              <a className="etiqueta-demo" href={CONFIG.linkDemo} target="_blank" rel="noopener noreferrer">
                Prefere testar antes? Abra a demonstração
              </a>
            </div>
          </div>
        </section>

        {/* ===== Dúvidas ===== */}
        <section id="duvidas" className="duvidas">
          <div className="largura largura-estreita">
            <h2>Dúvidas comuns</h2>
            {FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ===== Fecho ===== */}
        <section className="fecho">
          <div className="largura fecho-grade">
            <div>
              <h2>Teste hoje no seu celular.</h2>
              <p>Leva 5 minutos para ver se serve para a sua oficina. Se gostar, a gente configura com você pelo WhatsApp.</p>
            </div>
            <div className="acoes">
              <BotaoDemo />
              <BotaoWpp>Falar no WhatsApp</BotaoWpp>
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="largura rodape-linha">
          <span>{CONFIG.marca}, sistema para oficinas mecânicas e autopeças</span>
          <span className="rodape-contato">
            <a href={wppLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> {CONFIG.whatsappExibicao}</a>
            <a href={`mailto:${CONFIG.email}`}><Mail size={16} aria-hidden="true" /> {CONFIG.email}</a>
          </span>
        </div>
      </footer>

      <a href={wppLink()} target="_blank" rel="noopener noreferrer" className="wpp-flutuante" aria-label="Falar no WhatsApp">
        <MessageCircle size={24} aria-hidden="true" />
      </a>
    </>
  );
}
