import { useEffect, useState } from "react";
import { navItems, profile } from "../data/content";
import "./Nav.css";

const DESKTOP_QUERY = "(min-width: 901px)";

export default function Nav() {
  const [open, setOpen] = useState(false);

  // Escape closes the menu, and so does growing past the mobile breakpoint.
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event) => {
      if (event.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    query.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      query.removeEventListener("change", onChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className="nav" aria-label="Primary">
      <div className="nav-inner">
        <a className="nav-brand" href="#top" onClick={close}>
          {profile.brand}
          <span aria-hidden="true">.</span>
        </a>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a className="nav-link" href={`#${item.id}`}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="nav-cta" href="#contact">
          Get in touch
        </a>

        <button
          type="button"
          className={`burger${open ? " is-open" : ""}`}
          aria-expanded={open}
          aria-controls="nav-panel"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="burger-box" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      <div id="nav-panel" className={`nav-panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <ul className="nav-panel-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={close}>
                {item.label}
                <span aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="nav-panel-cta" href="#contact" onClick={close}>
          Get in touch
        </a>
      </div>
    </nav>
  );
}
