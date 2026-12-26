import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import { profile, skillGroups } from "@/lib/profile";

export default function Home() {
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Dipak Vidani, home"><span className="brand-mark">D<span>.</span></span><span>Dipak<br/><b>Vidani</b></span></a>
      <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#skills">Skills</a></nav>
      <a className="header-contact" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
    </header>
    <main id="main">
      <section className="hero" id="top">
        <div className="hero-inner">
          <p className="eyebrow"><span/>Software developer at DEV IT · Ahmedabad</p>
          <h1>Building for<br/>a <em>better</em> web<span className="dot">.</span></h1>
          <div className="hero-bottom"><p>I'm Dipak Vidani, a software developer building full-stack web applications with React, Next.js, Node.js and modern databases.</p><div className="hero-actions"><a className="button primary" href="#work">Explore my work <span aria-hidden="true">↘</span></a><a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-grid"/>
          <div className="orb"><div className="orb-ring ring-a"/><div className="orb-ring ring-b"/><div className="orb-ring ring-c"/><div className="orb-core">D<span>.</span></div></div>
          <div className="visual-caption"><span>DESIGN</span><span>ENGINEERING</span></div>
        </div>
      </section>
      <div className="tech-strip"><span>Working with</span><div>{["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "MongoDB"].map((tech) => <b key={tech}>{tech}</b>)}</div></div>
      <Projects/>
      <Experience/>
      <section id="about" className="section about-section">
        <div><p className="eyebrow"><span/>About me</p><h2>Curious by<br/>nature<span className="dot">.</span></h2></div>
        <div className="about-copy"><p className="lead">I'm a B.E. Information Technology graduate and software developer at DEV IT, based in Ahmedabad, Gujarat.</p><p>My journey began with MERN stack development and has expanded into Next.js, TypeScript, SQL databases, microservice architecture and mobile development projects. I enjoy designing responsive interfaces, integrating APIs, implementing authentication and modelling data for practical applications.</p><p>Outside work, I build personal projects to explore new technologies and solve everyday problems, while continuing to grow as a full-stack developer.</p></div>
      </section>
      <section id="skills" className="section skills-section">
        <p className="eyebrow"><span/>Toolkit</p><h2>What I work with<span className="dot">.</span></h2>
        <div className="skill-grid skill-grid-expanded">{skillGroups.map(({title, items}) => <article className="skill-card" key={title}><h3>{title}</h3><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>
      <section id="contact" className="contact-section"><div><p className="eyebrow"><span/>Connect</p><h2>Let's build<br/>something<span>.</span></h2><p>Interested in collaborating, talking about development, or exploring my work? Connect with me on LinkedIn or GitHub.</p></div><div className="contact-actions"><a href={profile.linkedin} target="_blank" rel="noreferrer" className="button contact-button">Connect on LinkedIn <span aria-hidden="true">↗</span></a><a href={profile.github} target="_blank" rel="noreferrer" className="button contact-secondary">Explore GitHub <span aria-hidden="true">↗</span></a></div></section>
    </main>
    <footer><span>© {new Date().getFullYear()} Dipak Vidani</span><a href="#top">Back to top ↑</a></footer>
  </>;
}
