"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { labPrinciples, labResearch, labTeam } from "@/data/labs";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Logo } from "@/components/layout/Logo";

function LinkedInMark({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM3.4 9.7H7v10.9H3.4V9.7Zm5.8 0h3.4v1.5h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.3 4.3 5.3v6h-3.6v-5.3c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.4H9.2V9.7Z"/></svg>;
}

function GitHubMark({ size = 16 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.7 2.5 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.2-5.2-5.5 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.1 1.2a10.7 10.7 0 0 1 5.6 0c2.1-1.5 3.1-1.2 3.1-1.2.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.3-2.6 5.2-5.2 5.5.4.3.8 1 .8 2v3.2c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z"/></svg>;
}

function LabsHeroDiagram() {
  const reduceMotion = useReducedMotion();
  return (
    <svg className="labs-hero-diagram" viewBox="0 0 620 490" role="img" aria-label="Animated connected software architecture surrounding an AI core">
      <defs>
        <radialGradient id="labs-core-glow"><stop stopColor="#76ff9c" stopOpacity=".3"/><stop offset="1" stopColor="#4ade80" stopOpacity="0"/></radialGradient>
        <linearGradient id="labs-link" x1="0" x2="1"><stop stopColor="#4ade80" stopOpacity=".14"/><stop offset=".5" stopColor="#76ff9c" stopOpacity=".8"/><stop offset="1" stopColor="#4ade80" stopOpacity=".14"/></linearGradient>
        <pattern id="labs-hero-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="rgba(130,255,170,.055)"/></pattern>
      </defs>
      <rect x="15" y="15" width="590" height="460" rx="28" fill="url(#labs-hero-grid)" />
      <ellipse className="labs-core-halo" cx="310" cy="244" rx="172" ry="156" fill="url(#labs-core-glow)" />
      <g className="labs-orbit labs-orbit-one"><ellipse cx="310" cy="244" rx="205" ry="118"/></g>
      <g className="labs-orbit labs-orbit-two"><ellipse cx="310" cy="244" rx="138" ry="196"/></g>
      <g className="labs-hero-links">
        <path d="M310 244 112 118M310 244 508 118M310 244 100 360M310 244 520 360M310 244 310 66M310 244 310 420"/>
        <path className="labs-hero-link-flow" d="M112 118 310 244 508 118M100 360 310 244 520 360M310 66V420"/>
      </g>
      {!reduceMotion&&<><circle className="labs-hero-packet packet-a" r="4"><animateMotion dur="5s" repeatCount="indefinite" path="M112 118 310 244 508 118"/></circle><circle className="labs-hero-packet packet-b" r="3"><animateMotion dur="6s" repeatCount="indefinite" path="M100 360 310 244 520 360"/></circle></>}
      <g className="labs-core" transform="translate(310 244)"><circle r="61"/><circle className="labs-core-ring" r="46"/><path d="M-18 1 0-18 18 1 0 20Z"/><circle className="labs-core-dot" r="5"/></g>
      {[
        {x:112,y:118,label:"PRODUCT"},{x:508,y:118,label:"AI SYSTEMS"},{x:100,y:360,label:"CLOUD"},
        {x:520,y:360,label:"DATA"},{x:310,y:66,label:"RESEARCH"},{x:310,y:420,label:"ENGINEERING"},
      ].map((node)=><g className="labs-hero-node" key={node.label} transform={`translate(${node.x} ${node.y})`}><circle r="10"/><circle className="labs-node-pulse" r="19"/><text y="31" textAnchor="middle">{node.label}</text></g>)}
      <text x="310" y="250" textAnchor="middle" className="labs-core-label">Q / AI</text>
    </svg>
  );
}

function PrincipleDiagram({ active }: { active: number }) {
  const reduceMotion = useReducedMotion();
  const nodes = [{x:110,y:105},{x:310,y:82},{x:485,y:158},{x:425,y:322},{x:220,y:355},{x:88,y:260}];
  const paths = ["M110 105 310 190", "M310 82 310 190", "M485 158 310 190", "M425 322 310 190", "M220 355 310 190", "M88 260 310 190"];
  return (
    <svg className="labs-principle-diagram" viewBox="0 0 600 440" role="img" aria-label={`Interactive research network, principle ${labPrinciples[active].number}: ${labPrinciples[active].title}`}>
      <defs><pattern id="labs-principle-grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,.045)"/></pattern><radialGradient id="labs-principle-glow"><stop stopColor="#4ade80" stopOpacity=".23"/><stop offset="1" stopColor="#4ade80" stopOpacity="0"/></radialGradient></defs>
      <rect width="600" height="440" fill="url(#labs-principle-grid)"/>
      <circle className="labs-principle-halo" cx="310" cy="190" r={active === 0 ? 125 : active === 1 ? 155 : 105} fill="url(#labs-principle-glow)"/>
      {paths.map((path,index)=><g key={path}><path d={path} className="labs-principle-link"/><path d={path} className={`labs-principle-link-flow ${index % 3 === active ? "is-lit" : ""}`} style={{animationDelay:`${index * .2}s`}}/></g>)}
      {nodes.map((node,index)=><g key={`${node.x}-${node.y}`} className={`labs-principle-node ${index % 3 === active ? "is-lit" : ""}`} transform={`translate(${node.x} ${node.y})`}><circle r={index % 3 === active ? 10 : 7}/><circle className="labs-principle-pulse" r="16"/><text y="31" textAnchor="middle">{["INPUT","CONTEXT","MODEL","OUTPUT","LEARN","SYSTEM"][index]}</text></g>)}
      <g className="labs-principle-center" transform="translate(310 190)"><circle r="54"/><circle className="labs-principle-center-ring" r="39"/><path d="M-15 0 0-15 15 0 0 15Z"/><text y="77" textAnchor="middle">{labPrinciples[active].signal}</text></g>
      {!reduceMotion&&<circle className="labs-principle-packet" r="3"><animateMotion dur="4.8s" repeatCount="indefinite" path={paths[active * 2]}/></circle>}
    </svg>
  );
}

function ResearchDiagram({ kind }: { kind: string }) {
  const reduceMotion = useReducedMotion();
  if (kind === "ai") return <svg viewBox="0 0 420 190" className="labs-research-svg" aria-hidden="true"><path className="labs-research-path" d="M55 95H365M100 48 210 95 320 48M100 142 210 95 320 142"/><circle className="labs-research-orbit" cx="210" cy="95" r="52"/><circle className="labs-research-center" cx="210" cy="95" r="25"/><text x="210" y="99" textAnchor="middle">AI</text>{[[55,95],[100,48],[320,48],[365,95],[320,142],[100,142]].map(([x,y],i)=><circle className="labs-research-node" key={i} cx={x} cy={y} r="7"/>)}{!reduceMotion&&<circle className="labs-research-particle" r="3"><animateMotion dur="4s" repeatCount="indefinite" path="M55 95H365"/></circle>}</svg>;
  if (kind === "engineering") return <svg viewBox="0 0 420 190" className="labs-research-svg" aria-hidden="true"><path className="labs-research-path" d="M98 95H180M240 95H322M210 65V34M210 125V156"/><path className="labs-research-flow" d="M98 95H322M210 34V156"/><rect className="labs-research-box" x="48" y="73" width="50" height="44" rx="9"/><rect className="labs-research-box active" x="180" y="65" width="60" height="60" rx="13"/><rect className="labs-research-box" x="322" y="73" width="50" height="44" rx="9"/><text x="73" y="100" textAnchor="middle">WEB</text><text x="210" y="100" textAnchor="middle">API</text><text x="347" y="100" textAnchor="middle">DATA</text>{!reduceMotion&&<circle className="labs-research-particle" r="3"><animateMotion dur="4.6s" repeatCount="indefinite" path="M98 95H322"/></circle>}</svg>;
  return <svg viewBox="0 0 420 190" className="labs-research-svg" aria-hidden="true"><path className="labs-research-path" d="M65 95H355"/><path className="labs-research-flow" d="M65 95H355"/>{[[65,"CODE"],[160,"BUILD"],[255,"TEST"],[355,"CLOUD"]].map(([x,label],i)=><g key={i} className="labs-research-cloud-node"><rect x={Number(x)-31} y="72" width="62" height="46" rx="9"/><text x={Number(x)} y="100" textAnchor="middle">{label}</text><circle className="labs-research-node" cx={Number(x)+23} cy="78" r="3"/></g>)}{!reduceMotion&&<circle className="labs-research-particle" r="3"><animateMotion dur="4.2s" repeatCount="indefinite" path="M65 95H355"/></circle>}</svg>;
}

function PortraitPlaceholder({ id }: { id: string }) {
  return <svg viewBox="0 0 320 360" className="labs-portrait-art" aria-hidden="true"><defs><linearGradient id={`portrait-bg-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#18302b"/><stop offset="1" stopColor="#071114"/></linearGradient><linearGradient id={`portrait-person-${id}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#91adbf" stopOpacity=".42"/><stop offset="1" stopColor="#4ade80" stopOpacity=".17"/></linearGradient></defs><rect width="320" height="360" fill={`url(#portrait-bg-${id})`}/><circle cx="160" cy="140" r="60" fill={`url(#portrait-person-${id})`}/><path d="M48 360c9-83 50-127 112-127s103 44 112 127" fill={`url(#portrait-person-${id})`}/><path d="M30 80h54M30 91h34M236 285h54M256 296h34" stroke="rgba(145,173,191,.32)" strokeWidth="2"/><circle cx="265" cy="68" r="18" fill="none" stroke="rgba(74,222,128,.35)"/><path d="M265 58v20M255 68h20" stroke="rgba(74,222,128,.55)"/></svg>;
}

function NewsletterForm() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [errors,setErrors] = useState<{name?:string;email?:string}>({});
  const [message,setMessage] = useState("");
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: {name?:string;email?:string} = {};
    if (name.trim().length < 2) next.name = "Enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = "Enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length) { setMessage(""); return; }
    setMessage("Newsletter signup is not configured yet. No information was sent.");
  };
  return <form className="labs-newsletter-form" onSubmit={submit} noValidate>
    <div className="labs-form-fields">
      <div className="labs-form-field"><label htmlFor="labs-name">Name</label><input id="labs-name" name="name" autoComplete="name" required minLength={2} maxLength={100} value={name} onChange={e=>{setName(e.target.value);setErrors(current=>({...current,name:undefined}));setMessage("")}} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name?"labs-name-error":undefined} placeholder="Your name"/><span id="labs-name-error" className="labs-field-error" role={errors.name?"alert":undefined}>{errors.name}</span></div>
      <div className="labs-form-field"><label htmlFor="labs-email">Email</label><input id="labs-email" name="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={e=>{setEmail(e.target.value);setErrors(current=>({...current,email:undefined}));setMessage("")}} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email?"labs-email-error":undefined} placeholder="you@example.com"/><span id="labs-email-error" className="labs-field-error" role={errors.email?"alert":undefined}>{errors.email}</span></div>
      <button type="submit" className="labs-subscribe-button">SUBSCRIBE <ArrowRight size={15} aria-hidden/></button>
    </div>
    <p className="labs-form-note" role="status" aria-live="polite">{message || "Signup delivery needs to be configured before subscriptions can be collected."}</p>
  </form>;
}

const pixelLetters = [
  ["1000000","1000000","1000000","1000000","1000000","1000000","1000000","1000000","1111111"],
  ["0011100","0110110","1100011","1100011","1111111","1100011","1100011","1100011","1100011"],
  ["1111110","1100011","1100011","1111110","1100011","1100011","1100011","1100011","1111110"],
  ["0111110","1100011","1100000","0111110","0000011","0000011","1100011","1100011","0111110"],
];

function PixelLabsFooter() {
  const ref = useRef<HTMLElement>(null);
  const [running,setRunning] = useState(false);
  useEffect(()=>{
    const root=ref.current;
    if(!root)return;
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches){setRunning(true);return;}
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){setRunning(true);observer.disconnect();}
    },{threshold:.18});
    observer.observe(root);
    return()=>observer.disconnect();
  },[]);
  const pixels=pixelLetters.flatMap((letter,letterIndex)=>letter.flatMap((row,rowIndex)=>row.split("").flatMap((bit,columnIndex)=>bit==="1"?[{x:letterIndex*156+12+columnIndex*20,y:7+rowIndex*20,delay:(rowIndex*34+columnIndex*15+letterIndex*35)}]:[])));
  return <section ref={ref} className={`labs-pixel-footer ${running?"is-running":""}`} aria-label="QUB AI Labs footer">
    <div className="labs-pixel-footer-inner">
      <div className="labs-wordmark-wrap">
        <p className="labs-pixel-kicker">QUB AI / EXPERIMENTS IN PROGRESS</p>
        <svg className="labs-pixel-wordmark" viewBox="0 0 640 190" role="img" aria-label="LABS">
          <title>LABS</title>
          {pixels.map((pixel,index)=><rect key={index} className="labs-pixel" x={pixel.x} y={pixel.y} width="16" height="16" rx="2" style={{"--pixel-delay":`${pixel.delay}ms`} as React.CSSProperties}/>)}
        </svg>
      </div>
      <div className="labs-pixel-social" aria-label="Social profile link placeholders">
        <span className="labs-social-placeholder" role="img" aria-label="LinkedIn link placeholder"><LinkedInMark size={17}/></span>
        <span className="labs-social-placeholder" role="img" aria-label="GitHub link placeholder"><GitHubMark size={17}/></span>
        <span className="labs-social-label">PROFILE LINKS TO BE ADDED</span>
      </div>
    </div>
    <div className="labs-pixel-footer-bottom"><Link href="/" aria-label="QUB AI home" className="inline-flex items-center"><Logo className="h-8 w-auto max-w-[96px]" /></Link><span>IDEAS IN MOTION · PRODUCTS IN PROGRESS</span><Link href="/#contact" aria-label="Contact QUB AI">CONTACT <ArrowUpRight size={13}/></Link></div>
  </section>;
}

export function LabsPage() {
  const [activePrinciple,setActivePrinciple] = useState(0);
  return <div className="labs-page">
    <section id="labs" className="labs-hero" aria-labelledby="labs-heading">
      <div className="labs-hero-grid" aria-hidden="true"/>
      <div className="container-x labs-hero-inner">
        <div className="labs-hero-copy">
          <p className="labs-brand-label"><span className="labs-live-dot"/> QUB AI LABS</p>
          <h1 id="labs-heading">EXPERIMENT.<br/><span>ENGINEER.</span><br/>EVOLVE.</h1>
          <p className="labs-hero-description">Exploring new technologies, building intelligent systems and turning experimental ideas into practical digital products.</p>
          <a className="labs-scroll-link" href="#labs-principles">EXPLORE THE LABS <ArrowDown size={14} aria-hidden/></a>
        </div>
        <div className="labs-hero-visual"><div className="labs-hero-visual-label"><span>Q / NETWORK MAP</span><span>LIVE SYSTEMS</span></div><LabsHeroDiagram/><div className="labs-hero-visual-footer"><span>PRODUCT · AI · CLOUD</span><span className="labs-visual-state"><span/> SIGNALS CONNECTED</span></div></div>
      </div>
      <span aria-hidden="true" className="labs-hero-edge-label">RESEARCH / 001</span>
    </section>

    <section id="labs-principles" className="labs-principles section-y" aria-labelledby="labs-principles-heading">
      <div className="container-x">
        <div className="labs-section-head"><p className="labs-kicker">OUR RESEARCH PRINCIPLES</p><h2 id="labs-principles-heading">Curiosity, with an engineering point of view.</h2></div>
        <div className="labs-principle-layout">
          <div className="labs-principle-visual" data-principle={activePrinciple}><div className="labs-principle-visual-top"><span>QUB / LAB NOTE</span><span>{labPrinciples[activePrinciple].number} — {labPrinciples[activePrinciple].signal}</span></div><PrincipleDiagram active={activePrinciple}/><div className="labs-principle-visual-bottom"><Sparkles size={14}/><span>EXPERIMENTAL SYSTEM MODEL</span><span>ACTIVE</span></div></div>
          <div className="labs-principle-list" aria-labelledby="labs-principles-heading">{labPrinciples.map((principle,index)=><button key={principle.number} type="button" className={`labs-principle-item ${activePrinciple===index?"is-active":""}`} aria-pressed={activePrinciple===index} onClick={()=>setActivePrinciple(index)}><span className="labs-principle-index">{principle.number}</span><span className="labs-principle-copy"><span className="labs-principle-title">{principle.title}</span><span className="labs-principle-description">{principle.description}</span></span><ArrowUpRight className="labs-principle-arrow" size={16} aria-hidden/></button>)}</div>
        </div>
      </div>
    </section>

    <section id="research-feed" className="labs-research section-y" aria-labelledby="labs-research-heading">
      <div className="container-x">
        <div className="labs-section-head labs-research-heading"><div><p className="labs-kicker">NOTES FROM THE ENGINEERING FLOOR</p><h2 id="labs-research-heading">THE QUB AI<br className="sm:hidden"/> RESEARCH FEED</h2></div><p>Ideas, prototypes and practical engineering explorations from across the studio.</p></div>
        <div className="labs-research-grid">{labResearch.map(item=><article className="labs-research-card" key={item.number}>
          <div className="labs-research-art"><ResearchDiagram kind={item.visual}/><span className="labs-research-art-index">LAB / {item.number}</span></div>
          <div className="labs-research-copy"><div className="labs-research-meta"><span>{item.category}</span><span>{item.number}</span></div><h3>{item.title}</h3><p>{item.description}</p><Link className="labs-read-more" href={item.href}>READ MORE <ArrowUpRight size={14} aria-hidden/></Link></div>
        </article>)}</div>
      </div>
    </section>

    <section id="team" className="labs-team section-y" aria-labelledby="labs-team-heading">
      <div className="container-x">
        <div className="labs-section-head labs-team-heading"><div><p className="labs-kicker">THE HUMAN CORE</p><h2 id="labs-team-heading">THE MINDS BEHIND QUB AI</h2></div><p>Engineers, designers and problem-solvers building what comes next.</p></div>
        <p className="labs-profile-notice">Profile cards are placeholders. Replace them with verified team details before publication.</p>
        <div className="labs-team-grid">{labTeam.map(member=><article key={member.id} className="labs-team-card">
          <div className="labs-portrait"><PortraitPlaceholder id={member.id}/><span className="labs-portrait-label">PORTRAIT PLACEHOLDER</span></div>
          <div className="labs-team-card-content"><p className="labs-team-role">{member.role}</p><h3>{member.name}</h3><p className="labs-team-bio">{member.bio}</p><div className="labs-team-skills" aria-label="Technical skills placeholder">{member.skills.map((skill,index)=><span key={`${member.id}-${index}`}>{skill}</span>)}</div><div className="labs-team-social"><span role="img" aria-label="LinkedIn profile link placeholder" title="Add verified LinkedIn URL"><LinkedInMark size={15}/></span>{member.github&&<span role="img" aria-label="GitHub profile link placeholder" title="Add verified GitHub URL"><GitHubMark size={15}/></span>}<span className="labs-social-edit-note">LINKS TO ADD</span></div></div>
        </article>)}</div>
        <div className="labs-join-cta"><div><p className="labs-kicker">WORK WITH US</p><h3>THINK YOU CAN BUILD THE FUTURE?</h3><p>We are interested in connecting with talented engineers, designers and problem-solvers who enjoy building meaningful technology.</p></div><Link href="/#contact" className="labs-connect-button">LET’S CONNECT <ArrowUpRight size={15} aria-hidden/></Link></div>
      </div>
    </section>

    <section className="labs-newsletter section-y" aria-labelledby="labs-newsletter-heading"><div className="container-x"><div className="labs-newsletter-panel"><div className="labs-newsletter-copy"><p className="labs-kicker">SIGNAL / QUB AI LABS</p><h2 id="labs-newsletter-heading">GET QUB AI<br/>LABS UPDATES</h2><p>Get occasional updates about our engineering experiments, AI research, technical articles and product development insights.</p></div><NewsletterForm/></div></div></section>
    <PixelLabsFooter/>
  </div>;
}
