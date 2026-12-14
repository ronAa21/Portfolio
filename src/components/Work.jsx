import { projects, sections, ui } from "../data/content";
import SectionHead from "./SectionHead";
import "./Work.css";

const EXTERNAL = { target: "_blank", rel: "noreferrer" };

function ProjectCard({ project }) {
  const { name, mark, blurb, tech, image, imageAlt, live, code, demo } = project;
  const hasLinks = Boolean(live || code || demo);

  return (
    <article className="project">
      {image ? (
        <div className="project-media">
          <img src={image} alt={imageAlt} loading="lazy" decoding="async" />
        </div>
      ) : (
        <div
          className="project-media project-media--empty"
          role="img"
          aria-label={`${name} preview coming soon`}
        >
          <div className="placeholder">
            <span className="placeholder-mark" aria-hidden="true">
              {mark}
            </span>
            <span className="placeholder-text">{ui.screenshotSoon}</span>
          </div>
        </div>
      )}

      <div className="project-body">
        <h3 className="project-name">{name}</h3>
        <p className="project-blurb">{blurb}</p>

        <ul className="project-tech" aria-label={`${name} tech stack`}>
          {tech.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-links">
          {live ? (
            <a className="project-link" href={live} {...EXTERNAL}>
              {ui.live} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          ) : null}

          {code ? (
            <a className="project-link" href={code} {...EXTERNAL}>
              {ui.code} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          ) : null}

          {demo ? (
            <a className="project-link" href={demo} {...EXTERNAL}>
              {ui.demo} <span aria-hidden="true">↗</span>
              <span className="sr-only"> {ui.newTab}</span>
            </a>
          ) : null}

          {!hasLinks ? <span className="project-note">{ui.linksSoon}</span> : null}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section className="section section--white" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHead
          id="work-title"
          label={sections.work.kicker}
          title={sections.work.title}
          lead={sections.work.lead}
        />
        <div className="work-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
