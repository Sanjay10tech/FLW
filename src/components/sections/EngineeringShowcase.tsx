"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Code2, Database, GitBranch, Layers3, Network, Sparkles } from "lucide-react";

const workflow = [
  { number: "01", title: "Discover", description: "Understand business requirements.", detail: "Goals, users and constraints become a clear product brief." },
  { number: "02", title: "Architect", description: "Design scalable system architecture.", detail: "Map the system boundaries, data and integrations before building." },
  { number: "03", title: "Engineer", description: "Develop web, mobile and AI products.", detail: "Build the product in small, reviewable increments." },
  { number: "04", title: "Validate", description: "Test quality, performance and reliability.", detail: "Verify behavior across automated checks and real workflows." },
  { number: "05", title: "Deploy", description: "Launch, monitor and improve production systems.", detail: "Ship through a measured release and keep learning in production." },
];

function ProductDiagram() {
  return (
    <svg viewBox="0 0 360 156" className="showcase-diagram" role="img" aria-label="Frontend, API, services and database connected in a product architecture">
      <defs><pattern id="product-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,.045)" /></pattern></defs>
      <rect width="360" height="156" fill="url(#product-grid)" />
      <path className="showcase-path" d="M64 78H146M214 78H296" />
      <path className="showcase-path-flow" d="M64 78H146M214 78H296" />
      <g className="showcase-node" transform="translate(64 78)"><rect x="-34" y="-25" width="68" height="50" rx="10" /><foreignObject x="-25" y="-16" width="50" height="34"><div className="showcase-node-content"><Code2 size={15}/><span>FRONTEND</span></div></foreignObject></g>
      <g className="showcase-node showcase-node-active" transform="translate(180 78)"><rect x="-34" y="-25" width="68" height="50" rx="10" /><foreignObject x="-28" y="-16" width="56" height="34"><div className="showcase-node-content"><Network size={15}/><span>BACKEND API</span></div></foreignObject></g>
      <g className="showcase-node" transform="translate(296 78)"><rect x="-34" y="-25" width="68" height="50" rx="10" /><foreignObject x="-25" y="-16" width="50" height="34"><div className="showcase-node-content"><Database size={15}/><span>DATABASE</span></div></foreignObject></g>
      <text x="180" y="137" textAnchor="middle" className="showcase-svg-label">CONNECTED PRODUCT SYSTEMS</text>
      <circle className="showcase-particle product-particle" cx="64" cy="78" r="3" />
    </svg>
  );
}

function AiDiagram() {
  const nodes = [
    { x: 42, label: "INPUT", icon: <Layers3 size={14}/> },
    { x: 132, label: "CONTEXT", icon: <Network size={14}/> },
    { x: 222, label: "MODEL + API", icon: <Sparkles size={14}/> },
    { x: 312, label: "OUTPUT", icon: <Check size={14}/> },
  ];
  return (
    <svg viewBox="0 0 360 156" className="showcase-diagram" role="img" aria-label="Input data flows through context and an AI model to a generated output">
      <defs><pattern id="ai-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,.045)" /></pattern></defs>
      <rect width="360" height="156" fill="url(#ai-grid)" />
      <path className="showcase-path" d="M42 76H312" />
      <path className="showcase-path-flow ai-flow" d="M42 76H312" />
      {nodes.map((node, index) => <g key={node.label} className={`showcase-node ${index === 2 ? "showcase-node-active" : ""}`} transform={`translate(${node.x} 76)`}>
        <circle r="24" />
        <foreignObject x="-18" y="-18" width="36" height="36"><div className="showcase-ai-icon">{node.icon}</div></foreignObject>
        <text x="0" y="45" textAnchor="middle" className="showcase-svg-label">{node.label}</text>
      </g>)}
      <circle className="showcase-particle ai-particle" cx="42" cy="76" r="3" />
    </svg>
  );
}

function DevopsDiagram() {
  const stages = ["SOURCE", "BUILD", "TEST", "DEPLOY"];
  return (
    <svg viewBox="0 0 360 156" className="showcase-diagram" role="img" aria-label="Source code moves through build, test and deployment stages to cloud infrastructure">
      <defs><pattern id="cloud-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="rgba(255,255,255,.045)" /></pattern></defs>
      <rect width="360" height="156" fill="url(#cloud-grid)" />
      <path className="showcase-path" d="M46 69H314" />
      <path className="showcase-path-flow deploy-flow" d="M46 69H314" />
      {stages.map((stage, i) => <g key={stage} className={`showcase-pipeline-step ${i === 3 ? "showcase-node-active" : ""}`} transform={`translate(${46 + i * 89} 69)`}>
        <rect x="-29" y="-19" width="58" height="38" rx="9" />
        <text textAnchor="middle" y="4" className="showcase-svg-label">{stage}</text>
        <circle className="pipeline-status" cx="21" cy="-13" r="3" />
      </g>)}
      <circle className="showcase-particle deploy-particle" cx="46" cy="69" r="3" />
      <text x="180" y="127" textAnchor="middle" className="showcase-svg-label">CONTAINER · CLOUD · MONITORING</text>
    </svg>
  );
}

function DashboardCard({ number, title, subtitle, type, children }: {
  number: string; title: string; subtitle: string; type: string; children: React.ReactNode;
}) {
  return (
    <article className="showcase-card group">
      <div className="showcase-card-topline">
        <span className="showcase-card-number">{number}</span>
        <span className="showcase-card-status"><span className="showcase-status-dot" /> LIVE SYSTEM VIEW</span>
      </div>
      <h3 className="showcase-card-title">{title}</h3>
      <p className="showcase-card-subtitle">{subtitle}</p>
      <div className={`showcase-visual showcase-visual-${type}`}>{children}</div>
      <div className="showcase-card-footer">
        <span className="showcase-footer-label">{type === "product" ? "BUILD PIPELINE" : type === "ai" ? "AUTOMATION FLOW" : "DELIVERY PIPELINE"}</span>
        <span className="showcase-footer-value">{type === "product" ? "BUILDING" : type === "ai" ? "PROCESSING" : "HEALTHY"}<ArrowUpRight size={13} aria-hidden /></span>
      </div>
    </article>
  );
}

export function EngineeringShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    section.dataset.motionReady = "true";
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) section.dataset.revealed = "true";
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % workflow.length), 3600);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  return (
    <section ref={sectionRef} id="engineering-showcase" aria-labelledby="engineering-showcase-heading" className="engineering-showcase" data-workflow-active={active}>
      <div className="container-x relative z-10">
        <div className="showcase-heading" data-showcase-reveal>
          <p className="showcase-eyebrow"><span className="showcase-eyebrow-line" /> ENGINEERING IN MOTION</p>
          <div className="showcase-heading-row">
            <div>
              <h2 id="engineering-showcase-heading">From First Idea to<br className="hidden md:block" /> Production-Ready Product.</h2>
              <p className="showcase-intro">See how QUB AI transforms business challenges into scalable software, intelligent AI solutions and reliable digital products.</p>
            </div>
            <span className="showcase-heading-mark" aria-hidden="true"><GitBranch size={19}/><span>QUB / SYSTEMS</span></span>
          </div>
        </div>

        <div className="showcase-cards" data-showcase-reveal>
          <DashboardCard number="01" title="Product Engineering" subtitle="A connected product, from interface to data layer." type="product"><ProductDiagram /><div className="showcase-build-bar" aria-label="Build progress"><span /></div></DashboardCard>
          <DashboardCard number="02" title="AI & Intelligent Automation" subtitle="Structured context in. Useful work out." type="ai"><AiDiagram /></DashboardCard>
          <DashboardCard number="03" title="Cloud & DevOps" subtitle="A clear path from source code to production." type="devops"><DevopsDiagram /></DashboardCard>
        </div>

        <div className="showcase-workflow-wrap" data-showcase-reveal onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="showcase-workflow-heading">
            <div><p className="showcase-eyebrow"><span className="showcase-eyebrow-line" /> HOW WE BUILD</p><h3>One clear path forward.</h3></div>
            <p className="showcase-workflow-hint">SELECT A STAGE TO EXPLORE</p>
          </div>
          <div className="showcase-workflow" style={{ "--workflow-active": active, "--workflow-progress": `${active * 25}%` } as React.CSSProperties}>
            <div className="showcase-workflow-track" aria-hidden="true"><span className="showcase-track-base"/><span className="showcase-track-progress"/><span className="showcase-track-particle"/></div>
            {workflow.map((step, index) => <button
              key={step.number}
              type="button"
              className={`showcase-stage ${active === index ? "is-active" : ""} ${index < active ? "is-complete" : ""}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span className="showcase-stage-node"><span className="showcase-stage-dot" />{step.number}</span>
              <span className="showcase-stage-title">{step.title}</span>
              <span className="showcase-stage-description">{step.description}</span>
            </button>)}
          </div>
          <p className="showcase-stage-detail" aria-live="polite"><span className="showcase-stage-detail-mark" />{workflow[active].detail}</p>
        </div>
      </div>
      <div aria-hidden="true" className="showcase-ambient" />
    </section>
  );
}
