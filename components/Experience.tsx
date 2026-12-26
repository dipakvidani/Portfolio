import { education, experience } from "@/lib/profile";

export default function Experience() {
  return (
    <section id="experience" className="section career-section">
      <div className="career-intro">
        <p className="eyebrow"><span/>Career journey</p>
        <h2>Growing through<br/>experience<span className="dot">.</span></h2>
        <p>From early React training and internships to software development at DEV IT.</p>
      </div>
      <div className="career-main">
        <ol className="career-timeline" aria-label="Professional experience">
          {experience.map((entry) => (
            <li className="career-entry" key={entry.role}>
              <div className="career-period"><span>{entry.period}</span>{entry.current && <span className="current-role">Current role</span>}</div>
              <h3>{entry.role}</h3>
              <p className="career-company">{entry.company}</p>
              <p className="career-description">{entry.description}</p>
              {entry.skills.length > 0 && <div className="tags">{entry.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}
            </li>
          ))}
        </ol>
        <article className="education-card">
          <p className="eyebrow"><span/>Education</p>
          <h3>{education.degree}</h3>
          <p>{education.college}</p>
          <p>{education.university}</p>
          <span className="education-period">{education.period}</span>
        </article>
      </div>
    </section>
  );
}
