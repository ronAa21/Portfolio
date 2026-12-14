import { projects, sections, ui } from "../data/content";
import MediaImage from "./MediaImage";
import SectionHead from "./SectionHead";
import "./Work.css";

const EXTERNAL = { target: "_blank", rel: "noreferrer" };

function ProjectTile({ project, index }) {
  const { name, mark, blurb, tech, image, imageAlt, live, code, demo, span, tint, focus } =
    project;

  const links = [
    live ? { label: ui.live, href: live } : null,
    code ? { label: ui.code, href: code } : null,
    demo ? { label: ui.demo, href: demo } : null,
  ].filter(Boolean);

  return (
    <article
      className={`tile tile--${span}${image ? "" : " tile--empty"}`}
      style={{ "--tint": tint }}
    >
      {image ? (
        <MediaImage
          className="tile-media"
          src={image}
          alt={imageAlt}
          style={focus ? { objectPosition: focus } : undefined}
        />
      ) : (
        <span className="tile-mark" aria-hidden="true">
          {mark}
        </span>
      )}

      <div className="tile-top">
        <span className="tile-stack">{tech.join(" · ")}</span>
        <span className="tile-index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="tile-info">
        <h3 className="tile-name">{name}</h3>
        <p className="tile-text">{blurb}</p>

        <div className="tile-links">
          {links.map((link, position) => (
            <a
              key={link.label}
              className={`tile-link${position === 0 ? " tile-link--primary" : ""}`}
              href={link.href}
              aria-label={`${link.label} — ${name} ${ui.newTab}`}
              {...EXTERNAL}
            >
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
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

        <div className="gallery">
          {projects.map((project, index) => (
            <ProjectTile key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
