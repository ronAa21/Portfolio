import { highlights, profile } from "../data/content";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span className="hero-dash" aria-hidden="true" />
          {profile.eyebrow}
        </p>

        <h1 className="hero-name" id="hero-title">
          {profile.name}
        </h1>

        <p className="hero-role">{profile.role}</p>
        <p className="hero-intro">{profile.intro}</p>

        <ul className="hero-strip" aria-label="What I do">
          {highlights.map((item) => (
            <li className="hero-step" key={item.no}>
              <b>{item.no}</b>
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
