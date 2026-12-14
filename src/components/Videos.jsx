import { useCallback, useEffect, useRef, useState } from "react";
import { sections, ui, videos } from "../data/content";
import SectionHead from "./SectionHead";
import "./Videos.css";

const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// Only one reel plays at a time.
const players = new Set();

function VideoCard({ item, index }) {
  const [playing, setPlaying] = useState(false);
  const [posterReady, setPosterReady] = useState(false);
  const [buffering, setBuffering] = useState(true);
  const thumbRef = useRef(null);
  const stopRef = useRef(null);

  // Never let a stuck poster keep the shimmer up forever.
  useEffect(() => {
    if (posterReady) return undefined;
    const timer = window.setTimeout(() => setPosterReady(true), 2600);
    return () => window.clearTimeout(timer);
  }, [posterReady]);

  // Register a stop hook so starting one reel stops the others.
  useEffect(() => {
    const stop = () => setPlaying(false);
    stopRef.current = stop;
    players.add(stop);
    return () => {
      players.delete(stop);
    };
  }, []);

  const start = () => {
    players.forEach((stop) => {
      if (stop !== stopRef.current) stop();
    });
    setPlaying(true);
  };

  // Muted hover preview on devices with a real pointer.
  const previewOn = () => {
    if (reducedMotion() || !canHover() || playing) return;
    const node = thumbRef.current;
    if (!node) return;
    node.muted = true;
    node.play().catch(() => {});
  };

  const previewOff = () => {
    const node = thumbRef.current;
    if (!node || playing) return;
    node.pause();
    node.currentTime = 0.1;
  };

  return (
    <figure className="reel">
      <div className={`reel-frame${posterReady || playing ? " is-ready" : ""}`}>
        {playing ? (
          <>
            <video
              className="reel-el"
              src={item.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              onLoadedData={() => setBuffering(false)}
              onCanPlay={() => setBuffering(false)}
              onPlaying={() => setBuffering(false)}
              onWaiting={() => setBuffering(true)}
            />
            {buffering ? <span className="reel-spinner" aria-hidden="true" /> : null}
          </>
        ) : (
          <button
            type="button"
            className="reel-poster"
            onClick={start}
            onPointerEnter={previewOn}
            onPointerLeave={previewOff}
            onFocus={previewOn}
            onBlur={previewOff}
            aria-label={`${ui.play} ${item.title}`}
          >
            <video
              className="reel-thumb"
              src={`${item.src}#t=0.1`}
              preload="metadata"
              muted
              loop
              playsInline
              tabIndex={-1}
              aria-hidden="true"
              ref={thumbRef}
              onLoadedData={() => setPosterReady(true)}
              onCanPlay={() => setPosterReady(true)}
            />

            {!posterReady ? <span className="reel-shimmer" aria-hidden="true" /> : null}
            <span className="reel-shade" aria-hidden="true" />

            <span className="reel-top">
              <span className="reel-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="reel-tag">{item.tag}</span>
            </span>

            <span className="reel-play" aria-hidden="true" />

            <span className="reel-title">{item.title}</span>
          </button>
        )}
      </div>
    </figure>
  );
}

export default function Videos() {
  const railRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  const syncEdges = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setEdges({
      start: rail.scrollLeft <= 2,
      end: rail.scrollLeft >= max - 2,
    });
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;

    const frame = requestAnimationFrame(syncEdges);
    const observer = new ResizeObserver(syncEdges);
    observer.observe(rail);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [syncEdges]);

  const scrollByPage = (direction) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({
      left: direction * rail.clientWidth * 0.82,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section className="section section--mist" id="videos" aria-labelledby="videos-title">
      <div className="container">
        <div className="videos-head">
          <SectionHead
            id="videos-title"
            label={sections.videos.kicker}
            title={sections.videos.title}
            lead={sections.videos.lead}
          />

          <div className="rail-nav">
            <button
              type="button"
              className="rail-btn"
              onClick={() => scrollByPage(-1)}
              disabled={edges.start}
              aria-label={ui.previous}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="rail-btn"
              onClick={() => scrollByPage(1)}
              disabled={edges.end}
              aria-label={ui.next}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          className="reel-rail"
          ref={railRef}
          onScroll={syncEdges}
          role="group"
          aria-label={ui.reelsLabel}
          tabIndex={0}
        >
          {videos.map((item, index) => (
            <VideoCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
