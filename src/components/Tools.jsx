import { tools } from "../data/content";
import "./Tools.css";

function Group({ hidden }) {
  return (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <span className="marquee-item" key={tool}>
          {tool}
        </span>
      ))}
    </div>
  );
}

export default function Tools() {
  return (
    <section className="tools" aria-label="Tools I use">
      <div className="tools-inner">
        <p className="tools-label">Built with</p>
        <div className="marquee">
          <div className="marquee-track">
            <Group />
            {/* duplicate track so the loop has no visible seam */}
            <Group hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
