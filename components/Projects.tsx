"use client";

import { useState } from "react";
import { profile } from "@/lib/profile";

type Kind = "Mobile" | "Website" | "Full-stack" | "Frontend";
type Theme = "hisab" | "trade" | "society" | "vault" | "recipe" | "weather" | "textile";

type Project = {
  name: string;
  kind: Kind;
  description: string;
  stack: string[];
  theme: Theme;
  context: string;
  url?: string;
};

const projects: Project[] = [
  {
    name: "Maro Hisab",
    kind: "Mobile",
    context: "Personal · In development",
    description: "A personal finance and udhaar tracker designed for everyday expenses, budgets and money owed, with a local-first Flutter app architecture.",
    stack: ["Flutter", "Dart", "Riverpod", "Isar"],
    theme: "hisab",
    url: profile.github + "/maro-hisab",
  },
  {
    name: "Trivansh Import & Export",
    kind: "Website",
    context: "Web project · In development",
    description: "A cinematic B2B export website with product storytelling, a planned horizontal scroll journey and an enquiry experience. Development is ongoing; the public repository includes project planning.",
    stack: ["Next.js", "TypeScript", "GSAP"],
    theme: "trade",
    url: profile.github + "/Trivansh-Import",
  },
  {
    name: "Society Complaint Tracker",
    kind: "Full-stack",
    context: "Microservices project",
    description: "A resident complaint management application with frontend and backend services, real-time updates and a focus on modular architecture.",
    stack: ["React", "TypeScript", "Material UI", "Node.js", "Socket.IO"],
    theme: "society",
    url: profile.github + "/socity_complaint",
  },
  {
    name: "CodeVault",
    kind: "Full-stack",
    context: "Authentication project",
    description: "An authentication system exploring JWT login, email-based password reset, verification and secure cookie and session handling.",
    stack: ["Node.js", "Express.js", "JWT"],
    theme: "vault",
    url: profile.github + "/CodeVault-Backend",
  },
  {
    name: "DelightfulEats",
    kind: "Full-stack",
    context: "Recipe explorer",
    description: "A responsive recipe discovery platform with dynamic search, TheMealDB API integration, favorites and a feedback form.",
    stack: ["React", "REST APIs", "JavaScript"],
    theme: "recipe",
    url: profile.github + "/DelightfulEats",
  },
  {
    name: "Breeze Finder",
    kind: "Frontend",
    context: "Weather application",
    description: "A location-based weather app that integrates the OpenWeatherMap API with a clean, responsive React interface.",
    stack: ["React", "OpenWeatherMap", "REST APIs"],
    theme: "weather",
    url: profile.github + "/Breeze-Finder",
  },
  {
    name: "Textile Processing Portal",
    kind: "Full-stack",
    context: "Internship project",
    description: "A web portal for managing textile processing inquiries, including CRUD workflows, role-based access and database integration.",
    stack: ["MERN", "MongoDB", "CRUD", "Role-based access"],
    theme: "textile",
  },
];

const filters = ["All", "Full-stack", "Frontend", "Mobile", "Website"] as const;
type Filter = typeof filters[number];
const symbols: Partial<Record<Theme, string>> = { vault: "{ }", recipe: "✳", weather: "☀", textile: "≋" };

function ProjectArtwork({ theme }: { theme: Theme }) {
  return (
    <div className={`artwork artwork--${theme}`} aria-hidden="true">
      {theme === "hisab" && <div className="mini-ledger"><div className="mini-top"><span>m.</span><span>Overview</span></div><div className="mini-balance"><small>Monthly overview</small><strong>Spend with clarity.</strong></div><div className="mini-chart">{[34, 62, 45, 78, 55, 92, 65].map((height, i) => <i key={i} className={`bar bar-${height}`} />)}</div><div className="mini-line" /><div className="mini-line short" /></div>}
      {theme === "trade" && <div className="trade-mark"><span>TRIVANSH</span><div className="trade-orbit"><i/><i/><i/></div><small>GLOBAL TRADE · GROWING TOGETHER</small></div>}
      {theme === "society" && <div className="mini-queue"><div className="queue-header"><span>Complaints</span><span className="queue-dot"/></div>{["New request", "In progress", "Resolved"].map((label, i) => <div className="queue-row" key={label}><span className="queue-no">0{i+1}</span><span>{label}</span><span className="queue-status"/></div>)}</div>}
      {symbols[theme] && <div className="project-symbol">{symbols[theme]}</div>}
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
      <div className="filters" role="group" aria-label="Filter projects">{filters.map((item) => <button className={filter === item ? "filter active" : "filter"} aria-pressed={filter === item} key={item} onClick={() => setFilter(item)}>{item === "All" ? "All work" : item}</button>)}</div>
    </div>
    <div className="project-grid">
      {visible.map((project) => <article className="project-card" key={project.name}>
        <ProjectArtwork theme={project.theme}/>
        <div className="project-content">
          <p className="project-context">{project.context}</p>
          <div className="project-title"><h3>{project.name}</h3>{project.url && <a className="round-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} on GitHub`}>↗</a>}</div>
          <p>{project.description}</p>
          <div className="tags">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        </div>
      </article>)}
    </div>
    <a className="more-work" href={profile.github} target="_blank" rel="noreferrer">More projects on GitHub <span aria-hidden="true">↗</span></a>
  </section>;
}
