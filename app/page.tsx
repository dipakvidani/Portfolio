import Projects from "@/components/Projects";

const skills = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML & CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "REST APIs", "Authentication"] },
  { title: "Data & tooling", items: ["PostgreSQL", "MySQL", "Drizzle ORM", "Git & GitHub"] },
];

export default function Home() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Dipak Vidani, home"><span className="brand-mark">D<span>.</span></span><span>Dipak<br/><b>Vidani</b></span></a>
      <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#skills">Skills</a></nav>
      <a className="header-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-inner">
          <p className="eyebrow"><span/>Software developer · Ahmedabad, India</p>
          <h1>Building for<br/>a <em>better</em> web<span className="dot">.</span></h1>
          <div className="hero-bottom"><p>Hi, I'm Dipak — a software developer who enjoys turning complex problems into useful, intuitive digital experiences.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="button secondary" href="https://github.com/dipakvidani" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></div></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-grid"/>
          <div className="orb"><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/><div className="orb-ring ring-c"/><div className="orb-core">D<span>.</span></div></div>
          <div className="visual-caption"><span>DESIGN</span><span>ENGINEERING</span></div>
        </div>
      </section>
      <div className="tech-strip"><span>Working with</span><div>{["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL"].map((tech) => <b key={tech}>{tech}</b>)}</div></div>
      <Projects/>
      <section id="about" className="section about-section">
        <div><p className="eyebrow"><span/>About me</p><h2>Curious by<br/>nature<span className="dot">.</span></h2></div>
        <div className="about-copy"><p className="lead">I'm Dipak Vidani, an IT engineering graduate and software developer based in Ahmedabad, Gujarat.</p><p>My focus is full-stack web development: creating responsive interfaces, reliable backend services and well-structured databases. I enjoy learning new technologies and collaborating to build software that solves real problems.</p><div className="experience"><div><small>EXPERIENCE</small><strong>Software Developer</strong><span>DEV IT</span></div><div><small>EDUCATION</small><strong>B.E. Information Technology</strong><span>Engineering graduate</span></div></div></div>
      </section>
      <section id="skills" className="section skills-section">
        <p className="eyebrow"><span/>Toolkit</p><h2>What I work with<span className="dot">.</span></h2>
        <div className="skill-grid">{skills.map(({title, items}) => <article className="skill-card" key={title}><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>
      <section id="contact" className="contact-section"><div><p className="eyebrow"><span/>Connect</p><h2>Let's build<br/>something<span>.</span></h2><p>Interested in collaborating or talking about web development? Find me on GitHub.</p></div><a href="https://github.com/dipakvidani" target="_blank" rel="noreferrer" className="button contact-button">Visit my GitHub <span aria-hidden="true">↗</span></a></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Dipak Vidani</span><a href="#top">Back to top ↑</a></footer>
  </>;
}
