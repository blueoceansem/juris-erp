import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleAlert,
  Headphones,
  Layers,
  Menu,
  MessageCircle,
  MousePointer2,
  Receipt,
  ShoppingBag,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import logoInverse from "@/assets/jungle-erp-logo-inversa.png.asset.json";
import logoMain from "@/assets/jungle-erp-logo-principal.png.asset.json";
import j3d from "@/assets/jungle-j-3d.webp.asset.json";
import shopkeeper from "@/assets/lojista-atendendo.webp.asset.json";
import { useServerFn } from "@tanstack/react-start";
import { submitLead } from "@/lib/leads.functions";
import { LEAD_OFFERINGS, type LeadInput } from "@/lib/leads";
import "../jungle.css";

const description =
  "Atendimento, CRM e financeiro numa só plataforma. Veja o funil da Jungle ERP com nossa equipe.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jungle ERP — Da conversa ao fechamento" },
      { name: "description", content: description },
      { property: "og:title", content: "Jungle ERP — Da conversa ao fechamento" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

const ICON = 1.6;
const modules: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: "Atendimento e CRM", text: "Organize conversas, clientes e oportunidades.", Icon: MessageCircle },
  { title: "Vendas e catálogo", text: "Apresente produtos e serviços e registre pedidos.", Icon: ShoppingBag },
  { title: "Contratos e financeiro", text: "Acompanhe contratos, recebimentos e comissões.", Icon: Receipt },
];
const pains = [
  { title: "Proposta sem retorno", text: "Você enviou, o cliente sumiu e ninguém lembrou de retomar.", answer: "Próximo passo à vista", detail: "Cada negociação mostra a etapa e o próximo contato.", scene: "clock" },
  { title: "Histórico espalhado", text: "Quem atende pergunta de novo o que o cliente já contou.", answer: "Conversa com contexto", detail: "Retome a conversa com o histórico do cliente em mãos.", scene: "bubble" },
  { title: "Pedido sem registro", text: "A venda combinada na conversa depende de alguém anotar depois.", answer: "Venda registrada", detail: "Registre o pedido com o cliente e os itens da negociação.", scene: "note" },
  { title: "Contrato e caixa soltos", text: "Fechou a venda e o resto fica para outra ferramenta.", answer: "Gestão do vendido", detail: "Acompanhe contratos, recebimentos e comissões a pagar.", scene: "contract" },
] as const;
type SceneName = (typeof pains)[number]["scene"];
const looseCards: { label: string; scene: SceneName }[] = [
  { label: "Conversa", scene: "bubble" },
  { label: "Proposta", scene: "clock" },
  { label: "Pedido", scene: "note" },
  { label: "Contrato", scene: "contract" },
];
const panelRows = ["Atendimento", "CRM de vendas", "Contratos", "Financeiro"];
const benefits: { title: string; text: string; Icon: LucideIcon }[] = [
  { title: "Um nome, toda a venda", text: "Atendimento, CRM, vendas, contratos e financeiro numa só plataforma.", Icon: Layers },
  { title: "Funil por oportunidade", text: "Cada negociação com etapa e próximo passo definido.", Icon: MessageCircle },
  { title: "Catálogo e pedidos", text: "Apresente produtos e serviços e registre pedidos.", Icon: ShoppingBag },
  { title: "Contratos e comissões", text: "Acompanhe contratos, recebimentos e comissões.", Icon: Wallet },
];
const threadNodes = ["Conversa", "Proposta", "Venda", "Contrato", "Recebimento"];

const vars = (v: Record<string, string | number>) => v as CSSProperties;
const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Tilt of up to `max` degrees following the mouse; fixed on touch. */
function tilt(max: number) {
  return {
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      if (e.pointerType !== "mouse" || prefersReduced()) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--rx", (y - 0.5) * -2 * max + "deg");
      el.style.setProperty("--ry", (x - 0.5) * 2 * max + "deg");
      el.style.setProperty("--mx", x * 100 + "%");
      el.style.setProperty("--my", y * 100 + "%");
    },
    onPointerLeave: (e: ReactPointerEvent<HTMLElement>) => {
      e.currentTarget.style.setProperty("--rx", "0deg");
      e.currentTarget.style.setProperty("--ry", "0deg");
    },
  };
}

function Brand({ swap = false }: { swap?: boolean }) {
  return (
    <a className={"brand" + (swap ? " brand-swap" : "")} href="#inicio" aria-label="Jungle ERP — início">
      <img className="logo-inverse" src={logoInverse.url} alt="" width={700} height={179} />
      {swap && <img className="logo-main" src={logoMain.url} alt="" width={700} height={179} />}
    </a>
  );
}

function focusForm() {
  window.setTimeout(
    () => document.querySelector<HTMLInputElement>("#lead-name")?.focus({ preventScroll: true }),
    650,
  );
}
function CTA({ indigo = false, glow = false }: { indigo?: boolean; glow?: boolean }) {
  return (
    <a href="#contato" className={"cta" + (indigo ? " cta-indigo" : "") + (glow ? " cta-glow" : "")} onClick={focusForm}>
      Ver o funil funcionando
      <ArrowRight size={19} strokeWidth={ICON} />
    </a>
  );
}
/** Pulls its child up to 4px towards the cursor. */
function Magnet({ children }: { children: ReactNode }) {
  return (
    <span
      className="magnet"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || prefersReduced()) return;
        const r = e.currentTarget.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
        e.currentTarget.style.setProperty("--tx", dx * 4 + "px");
        e.currentTarget.style.setProperty("--ty", dy * 4 + "px");
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--tx", "0px");
        e.currentTarget.style.setProperty("--ty", "0px");
      }}
    >
      {children}
    </span>
  );
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
function DrawCheck({ size = 16 }: { size?: number }) {
  return (
    <svg className="draw" width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8.6l3.1 3.1L13 4.8" pathLength={1} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Typing() {
  return (
    <span className="typing" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}
function Chat({ loop = false }: { loop?: boolean }) {
  return (
    <div className={"chat-panel" + (loop ? " chat-loop" : "")}>
      <div className="chat-head">
        <span className="avatar">C</span>
        <div>
          <strong>Clara Lima</strong>
          <small>ATENDIMENTO</small>
        </div>
        <span className="chat-status" />
      </div>
      <p className="bubble incoming">Você tem o plano para empresas?</p>
      <div className="reply-slot">
        <Typing />
        <p className="bubble outgoing">Tenho! Vou preparar a proposta.</p>
      </div>
      <div className="chat-bottom">
        <span aria-hidden="true">· · ·</span>
        <span className="mini-action">
          Criar venda <ArrowUpRight size={12} strokeWidth={ICON} />
        </span>
      </div>
    </div>
  );
}
function Deal({ title = "Plano empresarial", chip = "Proposta enviada", next = true }: { title?: string; chip?: string; next?: boolean }) {
  return (
    <div className="deal-panel">
      <small>OPORTUNIDADE</small>
      <strong>{title}</strong>
      <span className="status-chip">{chip}</span>
      {next && (
        <>
          <hr />
          <small>PRÓXIMO PASSO</small>
          <p>
            Retomar a conversa <ChevronRight size={15} strokeWidth={ICON} />
          </p>
        </>
      )}
    </div>
  );
}
function Thread({ lit, className }: { lit: number; className: string }) {
  return (
    <div className={"thread " + className} aria-hidden="true" style={vars({ "--fill": Math.max(0, lit - 1) / 4 })}>
      <span className="thread-cut" />
      {threadNodes.map((t, i) => (
        <span key={t} className={"thread-node" + (i < lit ? " on" : "") + (i === lit - 1 ? " current" : "")}>
          <i />
          <b>{t}</b>
        </span>
      ))}
    </div>
  );
}

function Hero() {
  const head = ["Da", "conversa", "ao", "fechamento,"];
  const tail = ["cada", "negociação", "à", "vista."];
  return (
    <section className="section hero" id="inicio" data-tone="dark" data-node="1">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Eyebrow>JUNGLE ERP · PARA QUEM VENDE PRODUTOS, SERVIÇOS E PLANOS</Eyebrow>
          <h1 aria-label="Da conversa ao fechamento, cada negociação à vista.">
            {head.map((w, i) => (
              <span key={w} aria-hidden="true">
                <span className="word" style={vars({ "--i": i })}>{w}</span>{" "}
              </span>
            ))}
            <em aria-hidden="true">
              {tail.map((w, i) => (
                <span key={w}>
                  <span className="word" style={vars({ "--i": i + head.length })}>{w}</span>{" "}
                </span>
              ))}
            </em>
          </h1>
          <p className="lead">
            Sua equipe atende, acompanha cada proposta e registra a venda. Depois, segue com contratos e financeiro.
          </p>
          <div className="hero-buttons">
            <CTA />
            <a className="secondary" href="#como-funciona">
              Ver como funciona <ArrowUpRight size={17} strokeWidth={ICON} />
            </a>
          </div>
          <div className="hero-seals">
            {modules.map(({ title, Icon }, i) => (
              <span key={title} style={vars({ "--i": i })}>
                <Icon size={17} strokeWidth={ICON} />
                {title}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-art" {...tilt(8)}>
          <div className="hero-halo" />
          <div className="diagonals" />
          <div className="sculpture">
            <img className="hero-j" src={j3d.url} alt="" width={800} height={1000} fetchPriority="high" />
          </div>
          <div className="hero-stack">
            <div className="depth-card depth-2">
              <Deal title="Luminária Arco" next={false} />
            </div>
            <div className="depth-card depth-1">
              <Deal title="Plano familiar" chip="Venda fechada" next={false} />
            </div>
            <div className="hero-chat">
              <Chat loop />
              <span className="ghost-cursor" aria-hidden="true">
                <MousePointer2 size={22} strokeWidth={ICON} />
              </span>
            </div>
          </div>
          <div className="hero-deal">
            <Deal />
          </div>
          <span className="caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
        </div>
      </div>
      <div className="container hero-foot">
        <span>TODA VENDA COMEÇA COM UMA CONVERSA.</span>
      </div>
    </section>
  );
}

/** Line micro-scenes (1.6px) that play once before each card answers. */
function Scene({ name }: { name: SceneName }) {
  const common = { className: "scene scene-" + name, width: 40, height: 40, viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
  if (name === "clock")
    return (
      <svg {...common}>
        <circle cx="20" cy="20" r="14" />
        <path d="M20 20l6 4" />
        <path className="hand" d="M20 20V10" />
      </svg>
    );
  if (name === "bubble")
    return (
      <svg {...common}>
        <path d="M8 9h24a3 3 0 013 3v13a3 3 0 01-3 3H18l-7 6v-6H8a3 3 0 01-3-3V12a3 3 0 013-3z" />
        <path className="dot d1" d="M13 18.5h.01" strokeWidth="3" />
        <path className="dot d2" d="M20 18.5h.01" strokeWidth="3" />
        <path className="dot d3" d="M27 18.5h.01" strokeWidth="3" />
      </svg>
    );
  if (name === "note")
    return (
      <svg {...common}>
        <path d="M6 30h28" strokeDasharray="2 4" />
        <g className="postit">
          <path d="M11 4h18v13l-6 6H11z" />
          <path d="M29 17h-6v6" />
          <path d="M15 10h9M15 14h6" />
        </g>
      </svg>
    );
  return (
    <svg {...common}>
      <g className="doc">
        <path d="M6 6h11l4 4v24H6z" />
        <path d="M10 16h7M10 21h7M10 26h4" />
      </g>
      <g className="coin">
        <circle cx="31" cy="24" r="6" />
        <path d="M31 21.5v5" />
      </g>
    </svg>
  );
}
function ProblemCard({ item, index }: { item: (typeof pains)[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      className={"pain-card reveal" + (flipped ? " flipped" : "")}
      aria-pressed={flipped}
      onClick={() => setFlipped((v) => !v)}
      style={vars({ "--delay": index * 150 + "ms", "--i": index })}
    >
      <span className="pain-inner">
        <span className="face front">
          <span className="card-top">
            <small>0{index + 1}</small>
            <Scene name={item.scene} />
          </span>
          <strong>{item.title}</strong>
          <span>{item.text}</span>
        </span>
        <span className="face back">
          <span className="card-top">
            <small>JUNGLE ERP</small>
            <span className="back-check">
              <Check size={20} strokeWidth={ICON} />
            </span>
          </span>
          <strong>{item.answer}</strong>
          <span>{item.detail}</span>
        </span>
      </span>
    </button>
  );
}
function Problem() {
  return (
    <section className="section paper cut" id="problema" data-tone="light" data-node="2">
      <div className="container">
        <div className="problem-intro reveal">
          <div>
            <Eyebrow>O QUE FICA PARA TRÁS</Eyebrow>
            <h2>
              Enviou a proposta. <em>Quem retoma a conversa?</em>
            </h2>
          </div>
          <div className="assembly" role="img" aria-label="Conversa, proposta, pedido e contrato reunidos em atendimento, CRM de vendas, contratos e financeiro">
            <div className="loose-cards">
              {looseCards.map(({ label, scene }, i) => (
                <span className="slot" key={label} style={vars({ "--i": i })}>
                  <span className={"loose-card depth-" + (i % 3)}>
                    <Scene name={scene} />
                    {label}
                  </span>
                </span>
              ))}
            </div>
            <span className="assembly-path" />
            <div className="assembly-target">
              <img className="panel-logo" src={logoInverse.url} alt="" width={700} height={179} loading="lazy" />
              {panelRows.map((v, i) => (
                <span className="panel-row" key={v} style={vars({ "--i": i })}>
                  <DrawCheck />
                  {v}
                </span>
              ))}
            </div>
            <span className="caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
          </div>
        </div>
        <div className="pain-grid">
          {pains.map((item, index) => (
            <ProblemCard key={item.title} item={item} index={index} />
          ))}
        </div>
        <div className="section-action reveal">
          <CTA indigo />
        </div>
      </div>
    </section>
  );
}

function FunnelCard({ kind, title, chip, chipTo, className = "" }: { kind: string; title: string; chip?: string; chipTo?: string; className?: string }) {
  return (
    <article className={className}>
      <small>{kind}</small>
      <strong>{title}</strong>
      {chip && (
        <span className="chip-swap">
          <span className={"status-chip" + (chipTo ? " chip-from" : "")} aria-hidden={chipTo ? true : undefined}>{chip}</span>
          {chipTo && <span className="status-chip chip-done chip-to">{chipTo}</span>}
        </span>
      )}
    </article>
  );
}
function Funnel({ play }: { play: boolean }) {
  return (
    <div className={"funnel" + (play ? " play" : "")}>
      <div className="funnel-head">
        <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        <small>OPORTUNIDADES</small>
      </div>
      <div className="funnel-columns">
        <div className="funnel-col">
          <small>NOVO CONTATO</small>
          <FunnelCard kind="PRODUTO" title="Luminária Arco" />
        </div>
        <div className="funnel-col">
          <small>PROPOSTA ENVIADA</small>
          <FunnelCard kind="SERVIÇO" title="Plano empresarial" chip="Proposta enviada" />
          <FunnelCard className="leaving" kind="SERVIÇO" title="Plano familiar" chip="Proposta enviada" />
        </div>
        <div className="funnel-col target">
          <small>VENDA FECHADA</small>
          <FunnelCard className="arriving" kind="SERVIÇO" title="Plano familiar" chip="Proposta enviada" chipTo="Venda fechada" />
        </div>
      </div>
      <div className="funnel-foot">ILUSTRAÇÃO · DADOS FICTÍCIOS</div>
    </div>
  );
}
function Solution() {
  const [tab, setTab] = useState(0);
  const [funnelPlayed, setFunnelPlayed] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const select = (i: number) => {
    if (i !== 0) setFunnelPlayed(true);
    setTab(i);
  };
  return (
    <section className="section night cut" id="solucao" data-tone="dark" data-node="3">
      <div className="container solution-grid">
        <div className="reveal">
          <Eyebrow>UMA PLATAFORMA, TODA A VENDA</Eyebrow>
          <h2>
            Atendimento, CRM e financeiro <em>numa só plataforma.</em>
          </h2>
          <p className="lead">A Jungle ERP acompanha a venda do primeiro contato à gestão do que foi vendido.</p>
          <div className="tabs" role="tablist" aria-label="Público" style={vars({ "--tab": tab })}>
            <span className="tab-pill" aria-hidden="true" />
            {["Quem decide", "Quem usa"].map((t, i) => (
              <button
                key={t}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                role="tab"
                id={"audience-" + i}
                aria-controls="audience-panel"
                aria-selected={tab === i}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault();
                    select(1 - i);
                    refs.current[1 - i]?.focus();
                  }
                }}
              >
                {i === 0 ? <Users size={17} strokeWidth={ICON} /> : <Headphones size={17} strokeWidth={ICON} />} {t}
              </button>
            ))}
          </div>
          <div className="audience" role="tabpanel" id="audience-panel" aria-labelledby={"audience-" + tab} key={tab}>
            <strong>{tab === 0 ? "Gestores" : "Atendentes e vendedores"}</strong>
            <p>
              {tab === 0
                ? "Empresas que vendem produtos, serviços ou planos e precisam acompanhar a operação."
                : "Conversam com clientes, retomam propostas e registram pedidos."}
            </p>
          </div>
          <div className="module-list">
            {modules.map(({ title, text, Icon }, i) => (
              <div key={title} style={vars({ "--i": i })}>
                <Icon size={20} strokeWidth={ICON} />
                <span>
                  <b>{title}</b>
                  <small>{text}</small>
                </span>
              </div>
            ))}
          </div>
          <CTA />
        </div>
        <div className="solution-visual reveal">
          <div className="visual-surface" key={tab} {...tilt(6)}>
            {tab === 0 ? (
              <Funnel play={!funnelPlayed} />
            ) : (
              <div className="seller-scene">
                <div className="photo" data-parallax="20">
                  <img src={shopkeeper.url} alt="Lojista respondendo um cliente pelo celular" width={800} height={1000} loading="lazy" />
                </div>
                <div className="seller-cards">
                  <Chat />
                  <Deal />
                </div>
                <span className="caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
              </div>
            )}
            <span className="reflection" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { title: "Atenda com contexto", text: "A conversa mantém o cliente em contexto, com o histórico à mão.", label: "ATENDIMENTO", Icon: MessageCircle },
  { title: "Acompanhe no funil", text: "Veja em que etapa está cada oportunidade e combine o próximo contato.", label: "FUNIL", Icon: Layers },
  { title: "Registre e siga", text: "Registre a venda e dê sequência a contratos e ao financeiro.", label: "PEDIDO", Icon: Receipt },
];
const doubts = [
  { q: "Como registro uma venda?", a: "Na tela de atendimento, a ação principal leva ao registro da venda." },
  { q: "É só um CRM?", a: "Não. Reúne atendimento, CRM, vendas, catálogo, contratos e financeiro." },
];
function How() {
  const [lit, setLit] = useState(0);
  const stepsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    if (prefersReduced()) {
      setLit(3);
      return;
    }
    let frame = 0;
    let best = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      best = Math.max(best, Math.min(1, Math.max(0, (vh * 0.82 - top) / (vh * 0.4))));
      el.style.setProperty("--p", String(best));
      let n = 0;
      el.querySelectorAll(".step").forEach((s, i) => {
        if (s.getBoundingClientRect().top < vh * (0.8 - i * 0.14)) n = i + 1;
      });
      setLit((v) => Math.max(v, n));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section className="section paper cut" id="como-funciona" data-tone="light" data-node="4">
      <div className="container">
        <div className="center-title reveal">
          <Eyebrow>DA CONVERSA À VENDA</Eyebrow>
          <h2>
            Da conversa à venda <em>em três passos.</em>
          </h2>
        </div>
        <div className="steps" ref={stepsRef}>
          <span className="steps-line" aria-hidden="true">
            <i />
            <b />
            <b />
          </span>
          {steps.map((step, i) => (
            <article className={"step" + (i < lit ? " lit" : "")} key={step.title} tabIndex={0}>
              <div className="step-top">
                <span>{i + 1}</span>
                <small>
                  <step.Icon size={16} strokeWidth={ICON} />
                  {step.label}
                </small>
              </div>
              <div className="step-art">
                {i === 0 ? (
                  <div className="small-chat">
                    <p className="bubble incoming">Você tem o plano para empresas?</p>
                    <div className="reply-slot">
                      <Typing />
                      <p className="bubble outgoing">Tenho! Vou preparar a proposta.</p>
                    </div>
                  </div>
                ) : i === 1 ? (
                  <div className="mini-flow">
                    <div>
                      <small>PROPOSTA ENVIADA</small>
                    </div>
                    <div className="mini-target">
                      <small>VENDA FECHADA</small>
                    </div>
                    <strong className="mini-card">Plano empresarial</strong>
                  </div>
                ) : (
                  <div className="order">
                    <span className="order-item">
                      <small>PEDIDO</small>
                      <b>
                        Plano empresarial <em>1 ITEM</em>
                      </b>
                    </span>
                    <span>
                      <small>PRÓXIMO PASSO</small>
                      <b>Preparar contrato</b>
                    </span>
                    <span>
                      <small>RECEBIMENTO</small>
                      <b className="chip-swap">
                        <span className="status-chip chip-from" aria-hidden="true">Pendente</span>
                        <span className="status-chip chip-done chip-to">
                          <DrawCheck size={14} /> Recebido
                        </span>
                      </b>
                    </span>
                  </div>
                )}
                <span className="step-caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="doubts-label reveal">DÚVIDAS RESPONDIDAS AQUI</p>
        <div className="doubts">
          {doubts.map(({ q, a }, i) => (
            <div className="doubt reveal" key={q} style={vars({ "--delay": i * 150 + "ms" })}>
              <p className="bubble incoming">{q}</p>
              <div className="reply-slot">
                <Typing />
                <p className="bubble outgoing">{a}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="section-action reveal">
          <CTA indigo />
        </div>
      </div>
    </section>
  );
}

const DEFAULT_MODULE = 1;
function Orbit({ active, setActive }: { active: number; setActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useRef({ angle: 0, paused: false, drag: null as null | { start: number; base: number } });
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    let last = performance.now();
    let visible = false;
    const io = new IntersectionObserver((es) => {
      visible = es.some((e) => e.isIntersecting);
    });
    io.observe(el);
    const tick = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      const s = state.current;
      if (visible && !s.paused && !s.drag) {
        s.angle = (s.angle + dt * 0.009) % 360; // 40s per turn
        el.style.setProperty("--a", s.angle + "deg");
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);
  const pointerAngle = (e: ReactPointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
  };
  return (
    <div
      className="orbit reveal"
      ref={ref}
      onPointerEnter={() => {
        state.current.paused = true;
      }}
      onPointerLeave={() => {
        state.current.paused = false;
        state.current.drag = null;
        setActive(DEFAULT_MODULE);
      }}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse") state.current.drag = { start: pointerAngle(e), base: state.current.angle };
      }}
      onPointerUp={() => {
        state.current.drag = null;
      }}
      onPointerMove={(e) => {
        const d = state.current.drag;
        if (!d || e.buttons !== 1) return;
        state.current.angle = (d.base + pointerAngle(e) - d.start + 720) % 360;
        e.currentTarget.style.setProperty("--a", state.current.angle + "deg");
      }}
    >
      <div className="orbit-line" />
      <div className="orbit-line inner" />
      <div className="orbit-spin">
        {modules.map(({ title, Icon }, i) => (
          <div className={"arm" + (active === i + 1 ? " active" : "")} key={title} style={vars({ "--arm": i * 120 + "deg" })}>
            <span className="spoke" aria-hidden="true">
              <i className="pulse" />
            </span>
            <button
              type="button"
              className="orbit-node"
              aria-pressed={active === i + 1}
              onMouseEnter={() => setActive(i + 1)}
              onFocus={() => setActive(i + 1)}
              onBlur={() => setActive(DEFAULT_MODULE)}
              onClick={() => setActive(i + 1)}
            >
              <Icon size={24} strokeWidth={ICON} />
              <b>{title}</b>
            </button>
          </div>
        ))}
      </div>
      <div className="orbit-center">
        <img src={j3d.url} alt="" width={800} height={1000} loading="lazy" />
        <small>JUNGLE ERP</small>
      </div>
    </div>
  );
}
function Differences() {
  const [active, setActive] = useState(DEFAULT_MODULE);
  return (
    <section className="section indigo cut" id="diferenciais" data-tone="dark" data-node="4">
      <div className="container">
        <div className="difference-grid">
          <div className="reveal">
            <Eyebrow>POR QUE A JUNGLE ERP</Eyebrow>
            <h2>Uma venda acompanhada do primeiro contato ao financeiro.</h2>
            <p className="lead">Tudo o que a equipe precisa para vender e acompanhar o que foi vendido.</p>
            <div className="benefit-grid" onMouseLeave={() => setActive(DEFAULT_MODULE)}>
              {benefits.map(({ title, text, Icon }, i) => (
                <article className={active === i ? "highlight" : ""} key={title} onMouseEnter={() => setActive(i)} style={vars({ "--i": i })}>
                  <Icon size={23} strokeWidth={ICON} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
          <Orbit active={active} setActive={setActive} />
        </div>
        <div className="closing reveal">
          <div>
            <h3>Toda venda começa com uma conversa.</h3>
            <p>Para empresas que vendem produtos, serviços e planos.</p>
          </div>
          <Magnet>
            <CTA glow />
          </Magnet>
        </div>
      </div>
    </section>
  );
}

const REQUIRED = ["name", "email", "phone", "company", "role"];
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function LeadForm({ onSent }: { onSent: () => void }) {
  const [offerings, setOfferings] = useState<NonNullable<LeadInput["offerings"]>>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "success">("idle");
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [shake, setShake] = useState(0);
  const send = useServerFn(submitLead);
  const fail = (message: string) => {
    setStatus("error");
    setError(message);
    setShake((n) => n + 1);
  };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!emailOk(String(data.get("email") || ""))) {
      setEmailError(true);
      setShake((n) => n + 1);
      form.querySelector<HTMLInputElement>('[name="email"]')?.focus();
      return;
    }
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10 || phone.length > 11) {
      fail("Informe um celular válido com DDD.");
      form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();
      return;
    }
    setStatus("sending");
    try {
      const result = await send({
        data: {
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          phone,
          company: String(data.get("company") || ""),
          role: String(data.get("role") || "") as LeadInput["role"],
          offerings,
        },
      });
      if (!result.ok) throw new Error("Falha");
      setStatus("success");
      onSent();
    } catch {
      fail("Não foi possível enviar. Tente novamente.");
    }
  }
  const sent = status === "success";
  return (
    <div className={"form-card reveal" + (sent ? " sent" : "") + (shake ? " shake" : "")} key={shake}>
      <span className="form-progress" aria-hidden="true" style={vars({ "--done": sent ? 1 : progress })} />
      {sent ? (
        <div className="form-success" role="status">
          <span className="status-chip chip-done received">
            <DrawCheck size={14} /> Recebido
          </span>
          <h3>Recebemos seus dados!</h3>
          <p>A equipe da Jungle ERP fala com você.</p>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onInput={(e) => {
            const data = new FormData(e.currentTarget);
            setProgress(REQUIRED.filter((k) => String(data.get(k) || "").trim().length > 1).length / REQUIRED.length);
          }}
        >
          <div className="fields">
            <label>
              Nome completo*
              <input id="lead-name" name="name" autoComplete="name" required minLength={2} placeholder="Seu nome" />
            </label>
            <label className={emailError ? "invalid" : ""}>
              E-mail*
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="voce@empresa.com"
                aria-invalid={emailError}
                aria-describedby={emailError ? "email-error" : undefined}
                onBlur={(e) => setEmailError(e.currentTarget.value !== "" && !emailOk(e.currentTarget.value))}
                onChange={(e) => {
                  if (emailError && emailOk(e.currentTarget.value)) setEmailError(false);
                }}
              />
              {emailError && (
                <span className="field-error" id="email-error" role="alert">
                  <CircleAlert size={14} strokeWidth={ICON} /> Informe um e-mail válido
                </span>
              )}
            </label>
            <label>
              Celular com DDD*
              <input name="phone" type="tel" autoComplete="tel" required placeholder="(00) 00000-0000" />
            </label>
            <label>
              Empresa*
              <input name="company" autoComplete="organization" required placeholder="Nome da empresa" />
            </label>
            <label>
              Você atua como*
              <select name="role" required defaultValue="">
                <option value="" disabled>
                  Selecione
                </option>
                <option>Gestor</option>
                <option>Atendente</option>
                <option>Vendedor</option>
              </select>
            </label>
            <fieldset>
              <legend>O que a empresa vende</legend>
              <div className="chips">
                {LEAD_OFFERINGS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={offerings.includes(item)}
                    onClick={() => setOfferings((v) => (v.includes(item) ? v.filter((x) => x !== item) : [...v, item]))}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
          <button className="cta submit" disabled={status === "sending"} type="submit">
            {status === "sending" ? "Enviando…" : "Falar com a equipe"}
            <ArrowRight size={19} strokeWidth={ICON} />
          </button>
          <p className="consent">Ao enviar, você autoriza o contato da Jungle ERP pelos dados informados.</p>
          {status === "error" && (
            <p className="form-error" role="alert">
              <CircleAlert size={16} strokeWidth={ICON} /> {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
function Contact({ onSent }: { onSent: () => void }) {
  return (
    <section className="section contact cut" id="contato" data-tone="dark" data-node="4">
      <div className="contact-photo" aria-hidden="true">
        <img src={shopkeeper.url} alt="" width={800} height={1000} loading="lazy" />
      </div>
      <img className="contact-j" data-parallax="12" src={j3d.url} alt="" width={800} height={1000} loading="lazy" />
      <div className="container">
        <div className="center-title reveal">
          <Eyebrow>FALE COM A EQUIPE</Eyebrow>
          <h2>
            Veja o funil da Jungle ERP <em>com a nossa equipe.</em>
          </h2>
          <p className="lead">Deixe seus dados e a equipe da Jungle ERP fala com você.</p>
        </div>
        <LeadForm onSent={onSent} />
        <div className="contact-seals">
          {modules.map(({ title }) => (
            <span key={title}>
              <Check size={17} strokeWidth={ICON} />
              {title}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landing() {
  const [menu, setMenu] = useState(false);
  const [headerTone, setHeaderTone] = useState("dark");
  const [railTone, setRailTone] = useState("dark");
  const [node, setNode] = useState(1);
  const [sticky, setSticky] = useState(false);
  const [sent, setSent] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const sections = Array.from(el.querySelectorAll<HTMLElement>("[data-tone]"));
    const hero = el.querySelector<HTMLElement>("#inicio");
    const contact = el.querySelector<HTMLElement>("#diferenciais .closing");
    const reduced = prefersReduced();
    const at = (y: number) => {
      let found = sections[0];
      for (const s of sections) if (s.getBoundingClientRect().top <= y) found = s;
      return found;
    };
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      setHeaderTone(at(36)?.dataset["tone"] ?? "dark");
      const mid = at(vh * 0.5);
      setRailTone(mid?.dataset["tone"] ?? "dark");
      setNode(Number(mid?.dataset["node"] ?? 1));
      if (hero && contact) setSticky(hero.getBoundingClientRect().bottom < 0 && contact.getBoundingClientRect().top > vh - 24);
      if (!reduced)
        for (const p of el.querySelectorAll<HTMLElement>("[data-parallax]")) {
          const r = p.getBoundingClientRect();
          const v = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
          p.style.setProperty("--py", v * Number(p.dataset["parallax"] ?? 0) + "px");
        }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    let observer: IntersectionObserver | undefined;
    if (!reduced && "IntersectionObserver" in window) {
      el.classList.add("motion");
      observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add(entry.target.classList.contains("cut") ? "entered" : "visible");
            observer?.unobserve(entry.target);
          }),
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      const io = observer;
      el.querySelectorAll(".reveal, .cut").forEach((n) => io.observe(n));
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      el.classList.remove("motion");
    };
  }, []);
  const lit = sent ? 5 : node;
  const close = () => setMenu(false);
  return (
    <div className="jungle" ref={root}>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <header className={"header tone-" + headerTone}>
        <div className="container header-content">
          <Brand swap />
          <nav className={menu ? "open" : ""} aria-label="Menu principal">
            <a onClick={close} href="#como-funciona">
              Como funciona
            </a>
            <a onClick={close} href="#solucao">
              Para quem
            </a>
            <a onClick={() => { close(); focusForm(); }} className="nav-cta" href="#contato">
              Falar com a equipe <ArrowUpRight size={15} strokeWidth={ICON} />
            </a>
          </nav>
          <button className="menu-button" aria-expanded={menu} aria-label={menu ? "Fechar menu" : "Abrir menu"} onClick={() => setMenu((v) => !v)}>
            {menu ? <X strokeWidth={ICON} /> : <Menu strokeWidth={ICON} />}
          </button>
        </div>
        <Thread lit={lit} className="thread-bar" />
      </header>
      <Thread lit={lit} className={"thread-rail tone-" + railTone} />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <How />
        <Differences />
        <Contact onSent={() => setSent(true)} />
      </main>
      <footer className="footer">
        <div className="container">
          <Brand />
          <p>Atendimento, CRM e vendas para empresas de produtos e serviços.</p>
          <small>© 2026 Jungle ERP</small>
        </div>
      </footer>
      <a className={"sticky-cta" + (sticky ? " show" : "")} href="#contato" onClick={focusForm} tabIndex={sticky ? 0 : -1} aria-hidden={!sticky}>
        Ver o funil funcionando <ArrowRight size={18} strokeWidth={ICON} />
      </a>
    </div>
  );
}
