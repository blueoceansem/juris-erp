import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, CircleCheck, FileText, Headphones, Layers3, Menu, MessageCircle, Package, ReceiptText, RotateCcw, Send, ShoppingBag, Users, Wallet, X } from "lucide-react";
import "../jungle.css";
import "../jungle-motion.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Jungle ERP | Da conversa ao fechamento" },
    { name: "description", content: "Atendimento, CRM, vendas, catálogo, contratos e financeiro em uma só plataforma. Conheça o funil da Jungle ERP." },
    { property: "og:title", content: "Jungle ERP — Da conversa ao fechamento" },
    { property: "og:description", content: "Cada negociação à vista, do primeiro contato à gestão do vendido." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }
  ] }),
  component: JungleLanding
});

const problems = [
  { title: "Proposta sem retorno", pain: "Você enviou, o cliente sumiu e ninguém lembrou de retomar.", solution: "Próximo passo à vista", answer: "Cada negociação mostra a etapa e o próximo contato.", icon: Send },
  { title: "Histórico espalhado", pain: "Quem atende pergunta de novo o que o cliente já contou.", solution: "Conversa com contexto", answer: "Retome a conversa com o histórico do cliente em mãos.", icon: MessageCircle },
  { title: "Pedido sem registro", pain: "A venda combinada na conversa depende de alguém anotar depois.", solution: "Venda registrada", answer: "Registre o pedido com o cliente e os itens da negociação.", icon: ShoppingBag },
  { title: "Contrato e caixa soltos", pain: "Fechou a venda e o resto fica para outra ferramenta.", solution: "Gestão do vendido", answer: "Acompanhe contratos, recebimentos e comissões a pagar.", icon: FileText }
];
const benefits = [
  { title: "Um nome, toda a venda", text: "Atendimento, CRM, vendas, contratos e financeiro numa só plataforma.", icon: Layers3 },
  { title: "Funil por oportunidade", text: "Cada negociação com etapa e próximo passo definido.", icon: RotateCcw },
  { title: "Catálogo e pedidos", text: "Apresente produtos e serviços e registre pedidos.", icon: Package },
  { title: "Contratos e comissões", text: "Acompanhe contratos, recebimentos e comissões.", icon: Wallet }
];
function Logo() { return <a className="j-logo" href="#inicio" aria-label="Jungle ERP, início"><b>J</b><span>ungle</span><small>ERP</small></a>; }
function CTA({ dark = false, children = "Ver o funil funcionando" }: { dark?: boolean; children?: string }) { return <a className={"j-cta" + (dark ? " j-cta-dark" : "")} href="#contato">{children}<ArrowRight size={18}/></a>; }
function HeroScene() {
  const [step, setStep] = useState(0);
  useEffect(() => { const preference = window.matchMedia("(prefers-reduced-motion: reduce)"); if (preference.matches) { setStep(3); return; } const timer = window.setInterval(() => setStep(v => (v + 1) % 4), 3000); return () => window.clearInterval(timer); }, []);
  return <div className="j-hero-scene" aria-label="Ilustração: uma conversa se transforma em oportunidade de venda">
    <div className="j-big-j" aria-hidden="true">J</div>
    <div className="j-chat j-float-card">
      <div className="j-person"><span>C</span><div><b>Clara Lima</b><small>ATENDIMENTO</small></div><i/></div>
      <p className="j-bubble">Você tem o plano para empresas?</p>
      <p className={"j-bubble j-bubble-out" + (step >= 1 ? " j-shown" : "")}>Tenho! Vou preparar a proposta.</p>
      <div className={"j-chat-action" + (step >= 2 ? " j-shown" : "")}><span>•••</span><strong>Criar venda →</strong></div>
    </div>
    <div className={"j-deal j-float-card" + (step === 3 ? " j-deal-active" : "")}>
      <small>OPORTUNIDADE</small><b>Plano empresarial</b><span>Proposta enviada</span><hr/><small>PRÓXIMO PASSO</small><p>Retomar a conversa <ChevronRight size={14}/></p>
    </div>
    <span className="j-illustration">ILUSTRAÇÃO · DADOS FICTÍCIOS</span>
  </div>;
}
function PainCard({ value, index }: { value: typeof problems[number]; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const Icon = value.icon;
  return <button type="button" className={"j-pain-card" + (flipped ? " j-flipped" : "")} onClick={() => setFlipped(v => !v)} aria-pressed={flipped} aria-label={value.title + ": " + (flipped ? value.answer : value.pain)}>
    <span className="j-card-face j-card-front"><span className="j-card-top"><small>{"0" + (index + 1)}</small><Icon size={24}/></span><strong>{value.title}</strong><span>{value.pain}</span><em>Ver como resolvemos <ArrowUpRight size={14}/></em></span>
    <span className="j-card-face j-card-back"><span className="j-card-top"><small>JUNGLE ERP</small><CircleCheck size={24}/></span><strong>{value.solution}</strong><span>{value.answer}</span><em>Voltar ao problema <RotateCcw size={14}/></em></span>
  </button>;
}
function Funnel() {
  const columns = [
    { heading: "NOVO CONTATO", deals: ["Luminária Arco", "Plano familiar"] },
    { heading: "PROPOSTA ENVIADA", deals: ["Plano empresarial"] },
    { heading: "VENDA FECHADA", deals: ["Plano familiar"] }
  ];
  return <div className="j-funnel"><div className="j-funnel-head"><span>● ● ●</span><b>VISÃO DE OPORTUNIDADES</b><span>Hoje</span></div><div className="j-funnel-cols">{columns.map(c => <div key={c.heading}><h4>{c.heading}</h4>{c.deals.map(deal => <article key={deal}><small>{deal.includes("Luminária") ? "PRODUTO" : "SERVIÇO"}</small><strong>{deal}</strong><span>Próximo passo definido</span></article>)}</div>)}</div><div className="j-funnel-bottom"><Check size={14}/> Cada oportunidade no seu lugar <small>ILUSTRAÇÃO · DADOS FICTÍCIOS</small></div></div>;
}
function ChatScene() {
  return <div className="j-funnel j-chat-scene"><div className="j-chat-sidebar"><span>C</span><MessageCircle/><Users/><ReceiptText/></div><div className="j-chat-pane"><div className="j-chat-pane-head"><b>Clara Lima</b><small>Atendimento em andamento</small></div><div className="j-scene-bubbles"><p>Você tem o plano para empresas?</p><p>Tenho! Vou preparar a proposta.</p><p>Ótimo, pode me enviar?</p></div><div className="j-composer">Escreva uma mensagem... <Send size={16}/></div></div><div className="j-scene-action"><small>PRÓXIMA AÇÃO</small><b>Criar venda</b><p>Plano empresarial</p></div><span className="j-illustration">ILUSTRAÇÃO · DADOS FICTÍCIOS</span></div>;
}
function Solution() {
  const [tab, setTab] = useState<"manager"|"seller">("manager");
  const first = useRef<HTMLButtonElement>(null);
  const second = useRef<HTMLButtonElement>(null);
  function onKey(e: React.KeyboardEvent<HTMLButtonElement>) { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); const next = tab === "manager" ? "seller" : "manager"; setTab(next); (next === "manager" ? first : second).current?.focus(); } }
  return <section className="j-section j-solution" id="solucao"><div className="j-wrap j-solution-grid">
    <div><p className="j-eyebrow">03 / UMA PLATAFORMA, TODA A VENDA</p><h2>Atendimento, CRM e financeiro <em>numa só plataforma.</em></h2><p className="j-lede">A Jungle ERP acompanha a venda do primeiro contato à gestão do que foi vendido.</p><div className="j-tabs" role="tablist" aria-label="Público da Jungle ERP"><button ref={first} type="button" role="tab" aria-selected={tab === "manager"} onKeyDown={onKey} onClick={() => setTab("manager")}><Users size={16}/> Quem decide</button><button ref={second} type="button" role="tab" aria-selected={tab === "seller"} onKeyDown={onKey} onClick={() => setTab("seller")}><Headphones size={16}/> Quem usa</button></div><div className="j-tab-copy" role="tabpanel"><b>{tab === "manager" ? "Gestores" : "Atendentes e vendedores"}</b><p>{tab === "manager" ? "Empresas que vendem produtos, serviços ou planos e precisam acompanhar a operação." : "Conversam com clientes, retomam propostas e registram pedidos."}</p></div><CTA/></div>
    <div className="j-solution-art" key={tab}>{tab === "manager" ? <Funnel/> : <ChatScene/>}</div>
  </div><div className="j-wrap j-modules"><div><MessageCircle/><b>Atendimento e CRM</b><p>Organize conversas, clientes e oportunidades.</p></div><div><ShoppingBag/><b>Vendas e catálogo</b><p>Apresente produtos e serviços e registre pedidos.</p></div><div><ReceiptText/><b>Contratos e financeiro</b><p>Acompanhe contratos, recebimentos e comissões.</p></div></div></section>;
}
function Step({ number, title, description }: {number: number;title:string;description:string}) {
  return <article className="j-step"><div className="j-step-head"><span>{"0" + number}</span><small>{"PASSO " + number}</small></div><div className="j-step-art">{number === 1 ? <div className="j-mini-chat"><span>Você tem o plano para empresas?</span><span>Tenho! Vou preparar a proposta.</span></div> : number === 2 ? <div className="j-mini-funnel"><small>PROPOSTA ENVIADA</small><b>Plano empresarial</b><span><Check size={13}/> VENDA FECHADA</span></div> : <div className="j-mini-order"><div><small>PEDIDO</small><b>Plano empresarial</b></div><div><small>PRÓXIMO PASSO</small><b>Preparar contrato</b></div><div><small>RECEBIMENTO</small><b>✓ Recebido</b></div></div>}</div><h3>{title}</h3><p>{description}</p></article>;
}
function Orbit() {
  return <div className="j-orbit" aria-label="Atendimento, vendas e financeiro integrados"><div className="j-orbit-ring"/><div className="j-orbit-ring j-orbit-ring-inner"/><div className="j-orbit-rotate"><div className="j-orbit-node j-orbit-node-top"><MessageCircle/><b>Atendimento e CRM</b></div><div className="j-orbit-node j-orbit-node-left"><ShoppingBag/><b>Vendas e catálogo</b></div><div className="j-orbit-node j-orbit-node-right"><ReceiptText/><b>Contratos e financeiro</b></div></div><div className="j-orbit-core">J<small>JUNGLE ERP</small></div></div>;
}
function LeadForm() {
  const [role,setRole] = useState("");
  const [products,setProducts] = useState<string[]>([]);
  const [state,setState] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [message,setMessage] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const toggle = (item:string) => setProducts(v => v.includes(item) ? v.filter(x => x !== item) : [...v,item]);
  async function submit(e:FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const endpoint = import.meta.env.VITE_JUNGLE_LEAD_ENDPOINT as string | undefined;
    if (!endpoint) { setState("error");setMessage("O recebimento de leads ainda não está conectado. Configure o endpoint de captação para ativar o formulário.");return; }
    const fields = new FormData(e.currentTarget);
    const payload = { name:fields.get("name"),email:fields.get("email"),phone:fields.get("phone"),company:fields.get("company"),role,offerings:products,source:"jungle-erp-lp" };
    setState("loading");
    try { const res = await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});if (!res.ok) throw new Error("Submission error");setState("success"); }
    catch {setState("error");setMessage("Não foi possível enviar seus dados. Tente novamente ou fale com a equipe por outro canal.");}
  }
  return <div className="j-form-card">{state === "success" ? <div className="j-success" role="status"><CircleCheck size={64}/><small>RECEBIDO</small><h3>Recebemos seus dados!</h3><p>A equipe da Jungle ERP fala com você.</p><button type="button" className="j-cta j-cta-dark" onClick={() => {setState("idle");setRole("");setProducts([]);setTimeout(() => input.current?.focus(),0);}}>Enviar outro contato <ArrowRight size={18}/></button></div> : <form onSubmit={submit}><h3>Veja o funil da Jungle ERP com a nossa equipe.</h3><div className="j-fields">
    <label>Nome completo*<input name="name" ref={input} placeholder="Seu nome" autoComplete="name" required minLength={2}/></label>
    <label>E-mail*<input name="email" type="email" placeholder="seu@email.com" autoComplete="email" required/></label>
    <label>Celular com DDD*<input name="phone" type="tel" placeholder="(00) 00000-0000" autoComplete="tel" required minLength={10} pattern="[0-9()+.\s-]{10,20}" title="Informe um telefone com DDD"/></label>
    <label>Empresa*<input name="company" placeholder="Nome da empresa" autoComplete="organization" required minLength={2}/></label>
    <label>Você atua como*<select value={role} required onChange={e => setRole(e.target.value)}><option value="" disabled>Selecione</option><option>Gestor</option><option>Atendente</option><option>Vendedor</option></select></label>
    <fieldset><legend>O que a empresa vende</legend><div className="j-chips">{["Produtos","Serviços","Planos"].map(item => <button key={item} type="button" className={products.includes(item) ? "selected" : ""} onClick={() => toggle(item)} aria-pressed={products.includes(item)}>{item}</button>)}</div></fieldset>
    </div><button type="submit" className="j-cta j-form-submit" disabled={state === "loading"}>{state === "loading" ? "Enviando..." : "Falar com a equipe"} <ArrowRight size={18}/></button><p className="j-consent">Ao enviar, você autoriza o contato da Jungle ERP pelos dados informados.</p>{state === "error" && <p className="j-form-error" role="alert">{message}</p>}</form>}</div>;
}
function ProductShowcase() {
  return <div className="j-product-showcase j-wrap" data-reveal><div className="j-product-frame"><div className="j-product-bar"><span><i/><i/><i/></span><b>JUNGLE ERP / VISÃO COMERCIAL</b><span className="j-live"><i/> Operação integrada</span></div><div className="j-product-layout"><aside><strong>Jungle<span> ERP</span></strong>{["Atendimento","Oportunidades","Catálogo","Contratos","Financeiro"].map((name,i)=><div className={i===1?"active":""} key={name}><span>{["◉","▥","▤","▧","◎"][i]}</span>{name}</div>)}</aside><div className="j-product-main"><div className="j-product-title"><div><small>GESTÃO COMERCIAL</small><h3>Oportunidades</h3></div><span>＋ Nova negociação</span></div><div className="j-product-status">{["Novo contato","Proposta enviada","Venda fechada"].map((t,i)=><div key={t}><small>{t}</small><strong>0{i+1}</strong><span>Etapa da negociação</span></div>)}</div><Funnel/></div></div></div><div className="j-product-float"><CircleCheck size={24}/><div><b>Venda registrada</b><small>Próximo passo: preparar contrato</small></div></div><p className="j-product-caption">ILUSTRAÇÃO DA PLATAFORMA · DADOS FICTÍCIOS</p></div>;
}
function usePageMotion() {
  useEffect(() => {
    const root=document.querySelector<HTMLElement>(".j-site"); if(!root)return;
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(media.matches)return;
    root.classList.add("j-motion-ready");
    const targets=root.querySelectorAll<HTMLElement>("[data-reveal], .j-section-intro, .j-pain-card, .j-solution-grid > *, .j-modules > div, .j-step, .j-questions > div, .j-benefit-cards > article, .j-orbit, .j-contact-grid > *, .j-benefits-ending");
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("j-in-view");observer.unobserve(entry.target);}}),{threshold:0.08});
    targets.forEach((el,i)=>{el.classList.add("j-reveal");el.style.setProperty("--delay",String((i%4)*85)+"ms");observer.observe(el);});
    let raf=0;
    const update=()=>{raf=0;const rect=root.getBoundingClientRect();const max=Math.max(1,root.scrollHeight-window.innerHeight);root.style.setProperty("--scroll-progress",String(Math.min(1,Math.max(0,-rect.top/max))));const hero=root.querySelector<HTMLElement>(".j-hero-scene");if(hero)hero.style.setProperty("--parallax",String(Math.min(75,Math.max(0,-rect.top*.12)))+"px");};
    const scroll=()=>{if(!raf)raf=requestAnimationFrame(update);};
    const pointer=(e:PointerEvent)=>{if(e.pointerType!=="mouse")return;const el=(e.target as HTMLElement).closest<HTMLElement>(".j-hero-scene,.j-product-frame,.j-step");if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty("--mx",String((e.clientX-r.left)/r.width*100)+"%");el.style.setProperty("--my",String((e.clientY-r.top)/r.height*100)+"%");};
    const focus=(e:MouseEvent)=>{const link=(e.target as HTMLElement).closest('a[href="#contato"]');if(!link)return;window.setTimeout(()=>document.querySelector<HTMLInputElement>("#contato input")?.focus({preventScroll:true}),550);};
    window.addEventListener("scroll",scroll,{passive:true});root.addEventListener("pointermove",pointer);root.addEventListener("click",focus);update();
    return()=>{observer.disconnect();window.removeEventListener("scroll",scroll);root.removeEventListener("pointermove",pointer);root.removeEventListener("click",focus);cancelAnimationFrame(raf);root.classList.remove("j-motion-ready");targets.forEach(el=>el.classList.remove("j-reveal","j-in-view"));};
  },[]);
}
function JungleLanding() {
  const [open,setOpen] = useState(false);
  usePageMotion();
  return <div className="j-site" id="inicio"><a className="j-skip" href="#conteudo">Pular para o conteúdo</a><header className="j-header"><div className="j-wrap j-header-inner"><Logo/><nav className={open ? "j-nav open" : "j-nav"} aria-label="Navegação principal"><a href="#como-funciona" onClick={() => setOpen(false)}>Como funciona</a><a href="#solucao" onClick={() => setOpen(false)}>Para quem</a><a className="j-header-link" href="#contato" onClick={() => setOpen(false)}>Falar com a equipe <ArrowUpRight size={15}/></a></nav><button className="j-menu" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? <X/> : <Menu/>}</button></div></header>
    <main id="conteudo"><div className="j-scroll-progress" aria-hidden="true"/>
    <section className="j-section j-hero"><div className="j-wrap j-hero-grid"><div className="j-hero-copy"><p className="j-eyebrow">JUNGLE ERP · PARA QUEM VENDE PRODUTOS, SERVIÇOS E PLANOS</p><h1><span className="j-headline-line">Da conversa ao</span> <span className="j-headline-line">fechamento,</span> <span className="j-headline-line j-headline-accent">cada negociação</span> <span className="j-headline-line j-headline-accent">à vista.</span></h1><p className="j-lede">Sua equipe atende, acompanha cada proposta e registra a venda. Depois, segue com contratos e financeiro.</p><div className="j-hero-actions"><CTA/><a className="j-secondary" href="#como-funciona">Ver como funciona <ArrowUpRight size={18}/></a></div><div className="j-hero-pills"><span><MessageCircle size={16}/> Atendimento e CRM</span><span><ShoppingBag size={16}/> Vendas e catálogo</span><span><ReceiptText size={16}/> Contratos e financeiro</span></div></div><HeroScene/></div><ProductShowcase/><div className="j-wrap j-hero-footer"><span>TODA VENDA COMEÇA COM UMA CONVERSA.</span><span>01 / 06</span></div></section>
    <div className="j-thread" aria-hidden="true"><div className="j-thread-track">{["Conversa","Proposta","Venda","Contrato","Recebimento"].map((label,i)=><div key={label}><i/><small>{String(i+1).padStart(2,"0")} / {label}</small></div>)}</div></div>
    <section className="j-section j-problem" id="problema"><div className="j-wrap"><div className="j-section-intro j-intro-split"><div><p className="j-eyebrow">02 / O QUE FICA PARA TRÁS</p><h2>Enviou a proposta. <em>Quem retoma a conversa?</em></h2></div><p>Quando cada etapa fica num lugar, a venda se perde no meio. Toque nos cartões para ver a resposta da Jungle ERP.</p></div><div className="j-pain-grid j-bento">{problems.map((p,i) => <PainCard key={p.title} value={p} index={i}/>)}</div><div className="j-section-ending"><span><Check size={17}/> Da conversa à venda, sem perder o contexto.</span><CTA dark/></div></div></section>
    <Solution/>
    <section className="j-section j-how" id="como-funciona"><div className="j-wrap"><div className="j-section-intro j-intro-center"><p className="j-eyebrow">04 / DA CONVERSA À VENDA</p><h2>Da conversa à venda <em>em três passos.</em></h2><p>Um caminho simples para sua equipe acompanhar cada negociação.</p></div><div className="j-steps j-flow-steps"><Step number={1} title="Atenda com contexto" description="A conversa mantém o cliente em contexto, com o histórico à mão."/><Step number={2} title="Acompanhe no funil" description="Veja em que etapa está cada oportunidade e combine o próximo contato."/><Step number={3} title="Registre e siga" description="Registre a venda e dê sequência a contratos e ao financeiro."/></div><div className="j-questions"><div><span>?</span><p><b>Como registro uma venda?</b><small>Na tela de atendimento, a ação principal leva ao registro da venda.</small></p></div><div><span>?</span><p><b>É só um CRM?</b><small>Não. Reúne atendimento, CRM, vendas, catálogo, contratos e financeiro.</small></p></div></div><div className="j-centered-cta j-how-ending"><CTA dark/></div></div></section>
    <section className="j-section j-benefits" id="diferenciais"><div className="j-wrap j-benefits-grid"><div><p className="j-eyebrow">05 / POR QUE A JUNGLE ERP</p><h2>Uma venda acompanhada <em>do primeiro contato ao financeiro.</em></h2><p className="j-lede">Tudo o que a equipe precisa para vender e acompanhar o que foi vendido.</p><div className="j-benefit-cards j-benefits-cards">{benefits.map(x => <article key={x.title}><x.icon size={21}/><h3>{x.title}</h3><p>{x.text}</p></article>)}</div></div><Orbit/></div><div className="j-wrap j-benefits-ending"><div><b>Toda venda começa com uma conversa.</b><p>Para empresas que vendem produtos, serviços e planos.</p></div><CTA/></div></section>
    <section className="j-section j-contact" id="contato"><div className="j-wrap j-contact-grid"><div className="j-contact-copy"><p className="j-eyebrow">06 / FALE COM A EQUIPE</p><h2>Veja o funil da Jungle ERP <em>com a nossa equipe.</em></h2><p className="j-lede">Deixe seus dados e a equipe da Jungle ERP fala com você.</p><div className="j-contact-points"><span><Check size={16}/> Atendimento e CRM</span><span><Check size={16}/> Vendas e catálogo</span><span><Check size={16}/> Contratos e financeiro</span></div></div><LeadForm/></div></section>
    </main><footer className="j-footer"><div className="j-wrap"><Logo/><span>Atendimento, CRM e vendas para empresas de produtos e serviços.</span><small>© 2026 JUNGLE ERP</small></div></footer>
  </div>;
}