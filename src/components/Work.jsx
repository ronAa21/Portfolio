import { projects } from "../data/content";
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
            <span className="placeholder-text">Screenshot coming soon</span>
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
              Live site <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}

          {code ? (
            <a className="project-link" href={code} {...EXTERNAL}>
              Code <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}

          {demo ? (
            <a className="project-link" href={demo} {...EXTERNAL}>
              Watch demo <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}

          {!hasLinks ? <span className="project-note">Links coming soon</span> : null}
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
          label="Portfolio"
          title="Selected work"
          lead="Web apps from my internship, academic and personal projects."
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
