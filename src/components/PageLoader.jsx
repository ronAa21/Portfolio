import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
import "./PageLoader.css";

/* Short curtain that covers the first paint, then lifts.
   It never waits longer than MAX_MS, so a slow asset cannot trap the page. */
const MIN_MS = 780;
const MAX_MS = 1800;
const EXIT_MS = 420;

export default function PageLoader({ onFinish }) {
  const [reduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(reduced);
  const closed = useRef(reduced);

  useEffect(() => {
    if (reduced) {
      onFinish();
      return undefined;
    }

    let exitTimer;

    const close = () => {
      if (closed.current) return;
      closed.current = true;
      setLeaving(true);
      exitTimer = window.setTimeout(() => {
        setDone(true);
        onFinish();
      }, EXIT_MS);
    };

    const minTimer = window.setTimeout(close, MIN_MS);
    const maxTimer = window.setTimeout(close, MAX_MS);
    window.addEventListener("load", close, { once: true });

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.clearTimeout(exitTimer);
      window.removeEventListener("load", close);
    };
  }, [reduced, onFinish]);

  if (done) return null;

  return (
    <div className={`loader${leaving ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="loader-inner">
        <p className="loader-brand">
          {profile.brand}
          <span>.</span>
        </p>
        <div className="loader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
