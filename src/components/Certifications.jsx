import { certifications, sections } from "../data/content";
import SectionHead from "./SectionHead";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section
      className="section section--mist"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <SectionHead
          id="certifications-title"
          label={sections.certifications.kicker}
          title={sections.certifications.title}
          lead={sections.certifications.lead}
        />

        <ul className="cert-grid">
          {certifications.map((item) => (
            <li className="cert" key={item.id}>
              <div className="cert-media">
                <img
                  src={item.image}
                  alt={`${item.name} certificate`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <h3 className="cert-name">{item.name}</h3>
              <p className="cert-meta">
                {item.issuer} · {item.year}
              </p>
              <p className="cert-note">{item.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
