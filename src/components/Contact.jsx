import { useState } from "react";
import { contact, profile, sections, ui } from "../data/content";
import ContactDialog from "./ContactDialog";
import "./Contact.css";

const items = [contact.email, contact.phone, contact.github, contact.linkedin];

export default function Contact() {
  const [open, setOpen] = useState(false);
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

        <button
          type="button"
          className="btn contact-cta"
          onClick={(event) => {
            // keep focus on the trigger so the dialog can hand it back on close
            event.currentTarget.focus();
            setOpen(true);
          }}
        >
          {ui.emailMe} <span aria-hidden="true">→</span>
        </button>

        <div className="contact-foot">
          <span>
            © {year} {profile.name}
          </span>
          <a href="#top">{ui.backToTop} ↑</a>
        </div>
      </div>

      <ContactDialog open={open} onClose={() => setOpen(false)} />
    </footer>
  );
}
