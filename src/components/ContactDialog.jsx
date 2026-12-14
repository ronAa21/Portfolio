import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import emailjs from "@emailjs/browser";
import { contact, emailjs as emailConfig, sections } from "../data/content";
import { pauseScroll, resumeScroll } from "../lib/smoothScroll";
import "./ContactDialog.css";

const EMPTY = { name: "", email: "", message: "" };

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ContactDialog({ open, onClose }) {
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState("idle");
  const panelRef = useRef(null);
  const firstFieldRef = useRef(null);
  const actionRef = useRef(null);
  const triggerRef = useRef(null);

  // Lock the page, move focus in, and hand focus back to the trigger on close.
  useEffect(() => {
    if (!open) return undefined;

    triggerRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    pauseScroll();

    const timer = window.setTimeout(() => firstFieldRef.current?.focus(), 50);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      resumeScroll();
      if (triggerRef.current instanceof HTMLElement) triggerRef.current.focus();
    };
  }, [open]);

  // Escape closes, Tab cycles inside the panel.
  useEffect(() => {
    if (!open) return undefined;

    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const nodes = [...(panelRef.current?.querySelectorAll(FOCUSABLE) ?? [])];
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Move focus to the outcome so it is announced and reachable.
  useEffect(() => {
    if (status === "success" || status === "error") actionRef.current?.focus();
  }, [status]);

  if (!open) return null;

  const copy = contact.form;

  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (status === "sending") return;

    setStatus("sending");

    try {
      await emailjs.send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          user_name: values.name.trim(),
          user_email: values.email.trim(),
          message: values.message.trim(),
        },
        { publicKey: emailConfig.publicKey }
      );
      setStatus("success");
      setValues(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return createPortal(
    <div
      className="dialog"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="dialog-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-dialog-title"
        ref={panelRef}
      >
        <button type="button" className="dialog-close" onClick={onClose} aria-label={copy.close}>
          <span aria-hidden="true">×</span>
        </button>

        <p className="kicker">{sections.contact.kicker}</p>
        <h2 className="dialog-title" id="contact-dialog-title">
          {copy.title}
        </h2>
        <p className="dialog-intro">{copy.intro}</p>

        <p className="sr-only" role="status" aria-live="polite">
          {status === "sending" ? copy.sending : ""}
          {status === "success" ? copy.successTitle : ""}
          {status === "error" ? copy.errorTitle : ""}
        </p>

        {status === "success" ? (
          <div className="dialog-state">
            <span className="dialog-badge dialog-badge--ok" aria-hidden="true">
              ✓
            </span>
            <h3>{copy.successTitle}</h3>
            <p>{copy.successBody}</p>
            <div className="dialog-actions">
              <button
                type="button"
                className="btn"
                ref={actionRef}
                onClick={() => setStatus("idle")}
              >
                {copy.successAction}
              </button>
              <button type="button" className="dialog-text" onClick={onClose}>
                {copy.closeAction}
              </button>
            </div>
          </div>
        ) : status === "error" ? (
          <div className="dialog-state">
            <span className="dialog-badge dialog-badge--bad" aria-hidden="true">
              !
            </span>
            <h3>{copy.errorTitle}</h3>
            <p>
              {copy.errorBody}{" "}
              <a href={contact.email.href}>{contact.email.value}</a>.
            </p>
            <div className="dialog-actions">
              <button
                type="button"
                className="btn"
                ref={actionRef}
                onClick={() => setStatus("idle")}
              >
                {copy.errorAction}
              </button>
              <button type="button" className="dialog-text" onClick={onClose}>
                {copy.closeAction}
              </button>
            </div>
          </div>
        ) : (
          <form className="dialog-form" onSubmit={submit}>
            <div className="dialog-row">
              <div className="field">
                <label htmlFor="cf-name">{copy.name}</label>
                <input
                  id="cf-name"
                  name="user_name"
                  type="text"
                  autoComplete="name"
                  placeholder={copy.namePlaceholder}
                  value={values.name}
                  onChange={update("name")}
                  ref={firstFieldRef}
                  required
                />
              </div>

              <div className="field">
                <label htmlFor="cf-email">{copy.email}</label>
                <input
                  id="cf-email"
                  name="user_email"
                  type="email"
                  autoComplete="email"
                  placeholder={copy.emailPlaceholder}
                  value={values.email}
                  onChange={update("email")}
                  required
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="cf-message">{copy.message}</label>
              <textarea
                id="cf-message"
                name="message"
                rows={4}
                placeholder={copy.messagePlaceholder}
                value={values.message}
                onChange={update("message")}
                required
              />
            </div>

            <div className="dialog-actions">
              <button
                type="submit"
                className="btn"
                disabled={status === "sending"}
                aria-busy={status === "sending"}
              >
                {status === "sending" ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    {copy.sending}
                  </>
                ) : (
                  <>
                    {copy.submit} <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </div>

            <p className="dialog-direct">
              {copy.direct} <a href={contact.email.href}>{contact.email.value}</a>
            </p>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
