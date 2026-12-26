"use client";

import { useState } from "react";

type Project = {
  name: string;
  kind: "Application" | "Website";
  description: string;
  stack: string[];
  theme: "hisab" | "trade" | "queue";
  url?: string;
};

const projects: Project[] = [
  {
    name: "Maro Hisab",
    kind: "Application",
    description: "A personal finance and expense management project designed around everyday expenses, budgets and money lent or borrowed.",
    stack: ["React", "Node.js", "SQL"],
    theme: "hisab",
    url: "https://github.com/dipakvidani/maro-hisab",
  },
  {
    name: "Trivansh",
    kind: "Website",
    description: "A cinematic B2B export website concept with a product catalog, horizontal storytelling and an enquiry journey.",
    stack: ["Next.js", "TypeScript", "GSAP"],
    theme: "trade",
  },
  {
    name: "Service queue manager",
    kind: "Application",
    description: "A microservices demo concept exploring authentication, service management and real-time queue updates.",
    stack: ["React", "Node.js", "Drizzle ORM"],
    theme: "queue",
  },
];

const filters = ["All", "Application", "Website"] as const;
type Filter = typeof filters[number];

function ProjectArtwork({ theme }: { theme: Project["theme"] }) {
  return (
    <div className={`artwork artwork--${theme}`} aria-hidden="true">
      {theme === "hisab" && <div className="mini-ledger"><div className="mini-top"><span>m.</span><span>Overview</span></div><div className="mini-balance"><small>Monthly overview</small><strong>Spend with clarity.</strong></div><div className="mini-chart">{[34, 62, 45, 78, 55, 92, 65].map((height, i) => <i key={i} className={`bar bar-${height}`} />)}</div><div className="mini-line" /><div className="mini-line short" /></div>}
      {theme === "trade" && <div className="trade-mark"><span>TRIVANSH</span><div className="trade-orbit"><i/><i/><i/></div><small>GLOBAL TRADE · GROWING TOGETHER</small></div>}
      {theme === "queue" && <div className="mini-queue"><div className="queue-header"><span>Live queue</span><span className="queue-dot"/></div>{["Now serving", "Up next", "Waiting"].map((label, i) => <div className="queue-row" key={label}><span className="queue-no">0{i+1}</span><span>{label}</span><span className="queue-status"/></div>)}</div>}
      <span className="art-label">Concept visual</span>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = projects.filter((project) => filter === "All" || project.kind === filter);

  return <section id="work" className="section work-section">
    <div className="section-top">
      <div><p className="eyebrow"><span/>Selected work</p><h2>Ideas into<br/>interfaces<span className="dot">.</span></h2></div>
      <div className="filters" role="group" aria-label="Filter projects">{filters.map((item) => <button className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>{item === "All" ? "All work" : item + "s"}</button>)}</div>
    </div>
    <div className="project-grid">
      {visible.map((project) => <article className="project-card" key={project.name}>
        <ProjectArtwork theme={project.theme}/>
        <div className="project-content">
          <div className="project-title"><h3>{project.name}</h3>{project.url && <a className="round-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}>↗</a>}</div>
          <p>{project.description}</p>
          <div className="tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        </div>
      </article>)}
    </div>
  </section>;
}
