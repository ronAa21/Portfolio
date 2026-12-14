import { contact, profile, sections, ui } from "../data/content";
import "./Contact.css";

const items = [contact.email, contact.phone, contact.github, contact.linkedin];

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
        <p className="kicker contact-kicker">{sections.contact.kicker}</p>
        <h2 className="contact-title" id="contact-title">
          {sections.contact.title}
        </h2>
        <p className="contact-lead">{sections.contact.lead}</p>

        <ul className="contact-list">
          {items.map((item) => (
            <li key={item.label}>
              <p className="contact-label">{item.label}</p>
              <a
                className="contact-value"
                href={item.href}
                {...(item.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {item.value}
              </a>
            </li>
          ))}
        </ul>

        <a className="btn contact-cta" href={contact.email.href}>
          {ui.emailMe} <span aria-hidden="true">→</span>
        </a>

        <div className="contact-foot">
          <span>
            © {year} {profile.name}
          </span>
          <a href="#top">{ui.backToTop} ↑</a>
        </div>
      </div>
    </footer>
  );
}
