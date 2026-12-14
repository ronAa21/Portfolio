import { ui } from "./data/content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Tools from "./components/Tools";
import Work from "./components/Work";
import Videos from "./components/Videos";
import About from "./components/About";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="page">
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
