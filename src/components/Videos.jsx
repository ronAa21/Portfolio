import { useState } from "react";
import { sections, ui, videos } from "../data/content";
import SectionHead from "./SectionHead";
import "./Videos.css";

function VideoCard({ item, index }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure className="video">
      <div className="video-frame">
        {playing ? (
          <video
            className="video-el"
            src={item.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
          />
        ) : (
          <button
            type="button"
            className="video-poster"
            onClick={() => setPlaying(true)}
            aria-label={`${ui.play} ${item.title}`}
          >
            <video
              className="video-thumb"
              src={`${item.src}#t=0.1`}
              preload="metadata"
              muted
              playsInline
              tabIndex={-1}
              aria-hidden="true"
            />
            <span className="video-veil" aria-hidden="true" />
            <span className="video-no" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="video-play" aria-hidden="true" />
          </button>
        )}
      </div>

      <figcaption className="video-cap">
        <span className="video-title">{item.title}</span>
        <span className="video-tag">{item.tag}</span>
      </figcaption>
    </figure>
  );
}

export default function Videos() {
  return (
    <section className="section section--mist" id="videos" aria-labelledby="videos-title">
      <div className="container">
        <SectionHead
          id="videos-title"
          label={sections.videos.kicker}
          title={sections.videos.title}
          lead={sections.videos.lead}
        />
        <div className="video-grid">
          {videos.map((item, index) => (
            <VideoCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
