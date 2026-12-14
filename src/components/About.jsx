import { about, sections } from "../data/content";
import "./About.css";

export default function About() {
  return (
    <section className="section section--white" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about-top">
          <div>
            <p className="kicker">{sections.about.kicker}</p>
            <h2 className="h2" id="about-title">
              {sections.about.title}
            </h2>
          </div>
          <div className="about-copy">
            {about.summary.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="about-grid">
          <div className="about-block about-block--exp">
            <h3 className="about-label">{sections.about.experience}</h3>
            <ol className="exp-list">
              {about.experience.map((job) => (
                <li className="exp-item" key={`${job.role}-${job.org}`}>
                  <span className="exp-when">{job.when}</span>
                  <span className="exp-role">{job.role}</span>
                  <span className="exp-org">{job.org}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="about-block">
            <h3 className="about-label">{sections.about.education}</h3>
            <p className="edu-program">{about.education.program}</p>
            <p className="edu-school">{about.education.school}</p>
            <p className="edu-when">{about.education.when}</p>
          </div>

          <div className="about-block">
            <h3 className="about-label">{sections.about.skills}</h3>
            {about.skills.map((group) => (
              <div className="skill-group" key={group.group}>
                <h4>{group.group}</h4>
                <ul className="skill-list">
                  {group.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
