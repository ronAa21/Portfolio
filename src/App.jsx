import { useCallback, useEffect, useState } from "react";
import { ui } from "./data/content";
import { startSmoothScroll, stopSmoothScroll } from "./lib/smoothScroll";
import Nav from "./components/Nav";
import PageLoader from "./components/PageLoader";
import Hero from "./components/Hero";
import Tools from "./components/Tools";
import Work from "./components/Work";
import Videos from "./components/Videos";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

export default function App() {
  const [ready, setReady] = useState(false);
  const handleLoaded = useCallback(() => setReady(true), []);

  // Safety net: reveal the hero even if the loader never reports back.
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  // Slippery scrolling plus eased in-page anchors.
  useEffect(() => {
    startSmoothScroll();
    return stopSmoothScroll;
  }, []);

  return (
    <div className={`page${ready ? " is-ready" : ""}`}>
      <PageLoader onFinish={handleLoaded} />

      <a className="skip-link" href="#main">
        {ui.skipLink}
      </a>

      <Nav />

      <main id="main" tabIndex={-1}>
        <Hero />
        <Tools />
        <Work />
        <Videos />
        <About />
        <Certifications />
      </main>

      <Contact />
    </div>
  );
}
