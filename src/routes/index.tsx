import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight, FileText, Headphones, Layers, Menu, MessageCircle, Package, Receipt, Send, ShoppingBag, Users, Wallet, X } from "lucide-react";
import "../jungle.css";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Jungle ERP — Da conversa ao fechamento" }, { name: "description", content: "Atendimento, CRM e financeiro numa só plataforma. Veja o funil da Jungle ERP com nossa equipe." }, { property: "og:title", content: "Jungle ERP — Da conversa ao fechamento" }] }),
  component: Landing,
});

const modules = [
  { title: "Atendimento e CRM", text: "Organize conversas, clientes e oportunidades.", Icon: MessageCircle },
  { title: "Vendas e catálogo", text: "Apresente produtos e serviços e registre pedidos.", Icon: ShoppingBag },
  { title: "Contratos e financeiro", text: "Acompanhe contratos, recebimentos e comissões.", Icon: Receipt },
];
const pains = [
  { title: "Proposta sem retorno", text: "Você enviou, o cliente sumiu e ninguém lembrou de retomar.", answer: "Próximo passo à vista", detail: "Cada negociação mostra a etapa e o próximo contato.", Icon: Send },
  { title: "Histórico espalhado", text: "Quem atende pergunta de novo o que o cliente já contou.", answer: "Conversa com contexto", detail: "Retome a conversa com o histórico do cliente em mãos.", Icon: MessageCircle },
  { title: "Pedido sem registro", text: "A venda combinada na conversa depende de alguém anotar depois.", answer: "Venda registrada", detail: "Registre o pedido com o cliente e os itens da negociação.", Icon: Package },
  { title: "Contrato e caixa soltos", text: "Fechou a venda e o resto fica para outra ferramenta.", answer: "Gestão do vendido", detail: "Acompanhe contratos, recebimentos e comissões a pagar.", Icon: FileText },
];
const benefits = [
  { title: "Um nome, toda a venda", text: "Atendimento, CRM, vendas, contratos e financeiro numa só plataforma.", Icon: Layers },
  { title: "Funil por oportunidade", text: "Cada negociação com etapa e próximo passo definido.", Icon: MessageCircle },
  { title: "Catálogo e pedidos", text: "Apresente produtos e serviços e registre pedidos.", Icon: ShoppingBag },
  { title: "Contratos e comissões", text: "Acompanhe contratos, recebimentos e comissões.", Icon: Wallet },
];
function Mark({ className = "" }: { className?: string }) {
  const gradient = useId();
  return <svg className={className} viewBox="0 0 180 210" fill="none" aria-hidden="true"><defs><linearGradient id={gradient} x1="0" y1="0" x2="180" y2="210" gradientUnits="userSpaceOnUse"><stop stopColor="#F1EBFF"/><stop offset=".32" stopColor="#C3B8FF"/><stop offset=".7" stopColor="#7665E9"/><stop offset="1" stopColor="#5145D8"/></linearGradient></defs><path d="M106 18 159 0v128c0 49-31 82-78 82-38 0-67-22-81-55l47-24c6 16 15 25 31 25 18 0 28-14 28-36V18Z" fill="#35298F" transform="translate(8 -1)"/><path d="M106 18 159 0v128c0 49-31 82-78 82-38 0-67-22-81-55l47-24c6 16 15 25 31 25 18 0 28-14 28-36V18Z" fill={"url(#" + gradient + ")"}/><path d="M106 18 159 0v12l-53 18V18Z" fill="#E6DFFF" opacity=".85"/></svg>;
}
function Brand() { return <a className="brand" href="#inicio" aria-label="Jungle ERP — início"><Mark className="brand-mark"/><span>jungle<span className="brand-erp">ERP</span></span></a>; }
function CTA({ light = false, text = "Ver o funil funcionando" }: { light?: boolean; text?: string }) {
  return <a href="#contato" className={"cta" + (light ? " cta-indigo" : "")} onClick={() => window.setTimeout(() => document.querySelector<HTMLInputElement>("#lead-name")?.focus({ preventScroll: true }), 650)}>{text}<ArrowRight size={19}/></a>;
}
function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
function Chat({ compact = false }: { compact?: boolean }) {
  return <div className={"chat-panel" + (compact ? " compact" : "")}><div className="chat-head"><span className="avatar">C</span><div><strong>Clara Lima</strong><small>ATENDIMENTO</small></div><span className="chat-status"/></div><p className="bubble">Você tem o plano para empresas?</p><p className="bubble outgoing">Tenho! Vou preparar a proposta.</p><div className="chat-bottom"><span>···</span><span className="mini-action">Criar venda <ArrowUpRight size={12}/></span></div></div>;
}
function Deal() { return <div className="deal-panel"><small>OPORTUNIDADE</small><strong>Plano empresarial</strong><span className="status-chip">Proposta enviada</span><hr/><small>PRÓXIMO PASSO</small><p>Retomar a conversa <ChevronRight size={15}/></p></div>; }
function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  return <section className="section hero" id="inicio"><div className="container hero-grid"><div className="hero-copy"><Eyebrow>JUNGLE ERP · PARA QUEM VENDE PRODUTOS, SERVIÇOS E PLANOS</Eyebrow><h1>Da conversa ao fechamento, <em>cada negociação à vista.</em></h1><p className="lead">Sua equipe atende, acompanha cada proposta e registra a venda. Depois, segue com contratos e financeiro.</p><div className="hero-buttons"><CTA/><a className="secondary" href="#como-funciona">Ver como funciona <ArrowUpRight size={17}/></a></div><div className="hero-seals">{modules.map(({title,Icon})=><span key={title}><Icon size={17}/>{title}</span>)}</div></div><div className="hero-art" ref={stage} onPointerMove={e=>{if(e.pointerType!=="mouse"||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect();stage.current?.style.setProperty("--rx",((e.clientY-r.top)/r.height-.5)*-16+"deg");stage.current?.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*16+"deg");}} onPointerLeave={()=>{stage.current?.style.setProperty("--rx","0deg");stage.current?.style.setProperty("--ry","0deg");}}><div className="hero-halo"/><div className="diagonals"/><div className="sculpture"><Mark className="hero-mark"/></div><div className="hero-chat"><Chat/></div><div className="hero-deal"><Deal/></div><span className="caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span></div></div><div className="container hero-foot"><span>TODA VENDA COMEÇA COM UMA CONVERSA.</span><span>01 — 06</span></div></section>;
}
function ProblemCard({item,index}:{item:typeof pains[number];index:number}) {
  const [flipped,setFlipped]=useState(false);
  return <button type="button" className={"pain-card reveal" + (flipped?" flipped":"")} aria-pressed={flipped} onClick={()=>setFlipped(v=>!v)} style={{"--delay":index*90+"ms"} as CSSProperties}><span className="pain-inner"><span className="face front"><span className="card-top"><small>0{index+1}</small><item.Icon size={26}/></span><strong>{item.title}</strong><span>{item.text}</span><small className="flip-label">Ver a resposta <ArrowUpRight size={14}/></small></span><span className="face back"><span className="card-top"><small>JUNGLE ERP</small><CheckCircle2 size={26}/></span><strong>{item.answer}</strong><span>{item.detail}</span><small className="flip-label">Voltar <ArrowUpRight size={14}/></small></span></span></button>;
}
function Problem() {
  return <section className="section paper" id="problema"><div className="container"><div className="problem-intro reveal"><div><Eyebrow>O QUE FICA PARA TRÁS</Eyebrow><h2>Enviou a proposta. <em>Quem retoma a conversa?</em></h2></div><div className="assembly" aria-label="Conversa, proposta, pedido e contrato reunidos na plataforma"><div className="loose-cards">{["Conversa","Proposta","Pedido","Contrato"].map((v,i)=><span style={{"--delay":i*120+"ms"} as CSSProperties} key={v}><FileText size={16}/>{v}</span>)}</div><ArrowRight className="assembly-arrow"/><div className="assembly-target">{["Atendimento","CRM de vendas","Contratos","Financeiro"].map(v=><span key={v}><Check size={15}/>{v}</span>)}</div></div></div><div className="pain-grid">{pains.map((item,index)=><ProblemCard key={item.title} item={item} index={index}/>)}</div><div className="section-action"><CTA light/></div></div></section>;
}
function Funnel() {
  return <div className="funnel"><div className="funnel-head"><span>● ● ●</span><small>OPORTUNIDADES</small></div><div className="funnel-columns">{[{title:"NOVO CONTATO",items:["Luminária Arco","Plano familiar"]},{title:"PROPOSTA ENVIADA",items:["Plano empresarial"]},{title:"VENDA FECHADA",items:["Plano familiar"]}].map(col=><div className="funnel-col" key={col.title}><small>{col.title}</small>{col.items.map(item=><article key={item}><small>{item==="Luminária Arco"?"PRODUTO":"SERVIÇO"}</small><strong>{item}</strong><span>Próximo passo definido</span></article>)}</div>)}</div><div className="funnel-foot">ILUSTRAÇÃO · DADOS FICTÍCIOS</div></div>;
}
function Solution() {
  const [tab,setTab]=useState(0);
  const refs=useRef<(HTMLButtonElement|null)[]>([]);
  return <section className="section night" id="solucao"><div className="container solution-grid"><div className="reveal"><Eyebrow>UMA PLATAFORMA, TODA A VENDA</Eyebrow><h2>Atendimento, CRM e financeiro <em>numa só plataforma.</em></h2><p className="lead">A Jungle ERP acompanha a venda do primeiro contato à gestão do que foi vendido.</p><div className="tabs" role="tablist" aria-label="Público">{["Quem decide","Quem usa"].map((t,i)=><button key={t} ref={el=>{refs.current[i]=el;}} role="tab" id={"audience-"+i} aria-controls="audience-panel" aria-selected={tab===i} tabIndex={tab===i?0:-1} onClick={()=>setTab(i)} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();setTab(1-i);refs.current[1-i]?.focus();}}}>{i===0?<Users size={17}/>:<Headphones size={17}/>} {t}</button>)}</div><div className="audience" role="tabpanel" id="audience-panel" aria-labelledby={"audience-"+tab}><strong>{tab===0?"Gestores":"Atendentes e vendedores"}</strong><p>{tab===0?"Empresas que vendem produtos, serviços ou planos e precisam acompanhar a operação.":"Conversam com clientes, retomam propostas e registram pedidos."}</p></div><div className="module-list">{modules.map(({title,text,Icon})=><div key={title}><Icon size={21}/><span><b>{title}</b><small>{text}</small></span></div>)}</div><CTA/></div><div className="solution-visual reveal"><div className="visual-surface" key={tab}>{tab===0?<Funnel/>:<div className="seller-scene"><Chat/><Deal/><span className="caption">ILUSTRAÇÃO · DADOS FICTÍCIOS</span></div>}</div></div></div></section>;
}
function How() {
  const steps=[{title:"Atenda com contexto",text:"A conversa mantém o cliente em contexto, com o histórico à mão.",label:"ATENDIMENTO"},{title:"Acompanhe no funil",text:"Veja em que etapa está cada oportunidade e combine o próximo contato.",label:"FUNIL"},{title:"Registre e siga",text:"Registre a venda e dê sequência a contratos e ao financeiro.",label:"PEDIDO"}];
  return <section className="section paper" id="como-funciona"><div className="container"><div className="center-title reveal"><Eyebrow>DA CONVERSA À VENDA</Eyebrow><h2>Da conversa à venda <em>em três passos.</em></h2></div><div className="steps">{steps.map((step,i)=><article className="step reveal" key={step.title} style={{"--delay":i*120+"ms"} as CSSProperties}><div className="step-top"><span>{i+1}</span><small>{step.label}</small></div><div className="step-art">{i===0?<div className="small-chat"><p>Você tem o plano para empresas?</p><p>Tenho! Vou preparar a proposta.</p></div>:i===1?<div className="mini-flow"><small>PROPOSTA ENVIADA</small><strong>Plano empresarial</strong><span><Check size={14}/> VENDA FECHADA</span></div>:<div className="order"><span><small>PEDIDO</small><b>Plano empresarial</b></span><span><small>PRÓXIMO PASSO</small><b>Preparar contrato</b></span><span><small>RECEBIMENTO</small><b><Check size={14}/> Recebido</b></span></div>}</div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><p className="illustration-note">ILUSTRAÇÕES · DADOS FICTÍCIOS</p><div className="faq-pair reveal"><div><span>?</span><div><b>Como registro uma venda?</b><p>Na tela de atendimento, a ação principal leva ao registro da venda.</p></div></div><div><span>?</span><div><b>É só um CRM?</b><p>Não. Reúne atendimento, CRM, vendas, catálogo, contratos e financeiro.</p></div></div></div><div className="section-action"><CTA light/></div></div></section>;
}
function Differences() {
  const [active,setActive]=useState<number|null>(null);
  return <section className="section indigo" id="diferenciais"><div className="container"><div className="difference-grid"><div className="reveal"><Eyebrow>POR QUE A JUNGLE ERP</Eyebrow><h2>Uma venda acompanhada do primeiro contato ao financeiro.</h2><p className="lead">Tudo o que a equipe precisa para vender e acompanhar o que foi vendido.</p><div className="benefit-grid">{benefits.map(({title,text,Icon},i)=><article className={active===i?"highlight":""} key={title} onMouseEnter={()=>setActive(i)} onMouseLeave={()=>setActive(null)}><Icon size={23}/><h3>{title}</h3><p>{text}</p></article>)}</div></div><div className="orbit reveal"><div className="orbit-line"/><div className="orbit-line inner"/><div className="orbit-center"><Mark className="orbit-mark"/><small>JUNGLE ERP</small></div><div className="orbit-spin">{modules.map(({title,Icon},i)=><button type="button" className={"orbit-node node-"+i} key={title} onMouseEnter={()=>setActive(i===0?1:i+1)} onMouseLeave={()=>setActive(null)} onFocus={()=>setActive(i===0?1:i+1)} onBlur={()=>setActive(null)}><Icon size={25}/><b>{title}</b></button>)}</div></div></div><div className="closing reveal"><div><h3>Toda venda começa com uma conversa.</h3><p>Para empresas que vendem produtos, serviços e planos.</p></div><CTA/></div></div></section>;
}
function LeadForm() {
  const [offerings,setOfferings]=useState<string[]>([]);
  const [status,setStatus]=useState<"idle"|"sending"|"error"|"success">("idle");
  const [error,setError]=useState("");
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const form=e.currentTarget;
    const data=new FormData(form);
    const phone=String(data.get("phone")||"").replace(/\D/g,"");
    if(phone.length<10||phone.length>11){setStatus("error");setError("Informe um celular válido com DDD.");form.querySelector<HTMLInputElement>('[name="phone"]')?.focus();return;}
    const endpoint=import.meta.env.VITE_JUNGLE_LEAD_ENDPOINT;
    if(!endpoint){setStatus("error");setError("O envio de contatos ainda não está configurado.");return;}
    setStatus("sending");
    try{const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:data.get("name"),email:data.get("email"),phone,company:data.get("company"),role:data.get("role"),offerings,source:"jungle-erp-lp"})});if(!response.ok)throw new Error("Falha");setStatus("success");}catch{setStatus("error");setError("Não foi possível enviar. Tente novamente.");}
  }
  return <div className="form-card reveal">{status==="success"?<div className="form-success" role="status"><CheckCircle2 size={56}/><small>RECEBIDO</small><h3>Recebemos seus dados!</h3><p>A equipe da Jungle ERP fala com você.</p></div>:<form onSubmit={submit}><div className="fields"><label>Nome completo*<input id="lead-name" name="name" autoComplete="name" required minLength={2} placeholder="Seu nome"/></label><label>E-mail*<input name="email" type="email" autoComplete="email" required placeholder="voce@empresa.com"/></label><label>Celular com DDD*<input name="phone" type="tel" autoComplete="tel" required placeholder="(00) 00000-0000"/></label><label>Empresa*<input name="company" autoComplete="organization" required placeholder="Nome da empresa"/></label><label>Você atua como*<select name="role" required defaultValue=""><option value="" disabled>Selecione</option><option>Gestor</option><option>Atendente</option><option>Vendedor</option></select></label><fieldset><legend>O que a empresa vende</legend><div className="chips">{["Produtos","Serviços","Planos"].map(item=><button key={item} type="button" aria-pressed={offerings.includes(item)} onClick={()=>setOfferings(v=>v.includes(item)?v.filter(x=>x!==item):[...v,item])}>{item}</button>)}</div></fieldset></div><button className="cta submit" disabled={status==="sending"} type="submit">{status==="sending"?"Enviando…":"Falar com a equipe"}<ArrowRight size={19}/></button><p className="consent">Ao enviar, você autoriza o contato da Jungle ERP pelos dados informados.</p>{status==="error"&&<p className="form-error" role="alert">{error}</p>}</form>}</div>;
}
function Contact(){return <section className="section contact" id="contato"><div className="container"><div className="center-title reveal"><Eyebrow>FALE COM A EQUIPE</Eyebrow><h2>Veja o funil da Jungle ERP <em>com a nossa equipe.</em></h2><p className="lead">Deixe seus dados e a equipe da Jungle ERP fala com você.</p></div><LeadForm/><div className="contact-seals">{modules.map(({title})=><span key={title}><Check size={17}/>{title}</span>)}</div></div></section>;}
function Landing() {
  const [menu,setMenu]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const el=root.current;if(!el)return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced||!("IntersectionObserver" in window))return;
    el.classList.add("motion");
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.08});
    el.querySelectorAll(".reveal").forEach(node=>observer.observe(node));
    let frame=0;const update=()=>{frame=0;const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);el.style.setProperty("--progress",String(Math.min(1,Math.max(0,window.scrollY/max))));};const scroll=()=>{if(!frame)frame=requestAnimationFrame(update);};window.addEventListener("scroll",scroll,{passive:true});update();
    return()=>{observer.disconnect();window.removeEventListener("scroll",scroll);cancelAnimationFrame(frame);el.classList.remove("motion");};
  },[]);
  return <div className="jungle" ref={root}><a className="skip-link" href="#main">Pular para o conteúdo</a><header className="header"><div className="container header-content"><Brand/><nav className={menu?"open":""} aria-label="Menu principal"><a onClick={()=>setMenu(false)} href="#como-funciona">Como funciona</a><a onClick={()=>setMenu(false)} href="#solucao">Para quem</a><a onClick={()=>setMenu(false)} className="nav-cta" href="#contato">Falar com a equipe <ArrowUpRight size={15}/></a></nav><button className="menu-button" aria-expanded={menu} aria-label={menu?"Fechar menu":"Abrir menu"} onClick={()=>setMenu(v=>!v)}>{menu?<X/>:<Menu/>}</button></div><div className="scroll-progress"/></header><main id="main"><Hero/><div className="thread" aria-hidden="true"><div className="thread-track">{["Conversa","Proposta","Venda","Contrato","Recebimento"].map(t=><span key={t}><i/>{t}</span>)}</div></div><Problem/><Solution/><How/><Differences/><Contact/></main><footer className="footer"><div className="container"><Brand/><p>Atendimento, CRM e vendas para empresas de produtos e serviços.</p><small>© 2026 Jungle ERP</small></div></footer></div>;
}
