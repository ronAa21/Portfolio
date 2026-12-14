import { useCallback, useState } from "react";
import "./MediaImage.css";

/* Image with a skeleton shimmer until the file decodes, then a soft fade in.
   The ref callback covers images that finish before React attaches onLoad. */
export default function MediaImage({ src, alt, className = "", ...rest }) {
  const [loaded, setLoaded] = useState(false);

  const measure = useCallback((node) => {
    if (node?.complete) setLoaded(true);
  }, []);

  return (
    <div className={`media${className ? ` ${className}` : ""}${loaded ? " is-loaded" : ""}`}>
      <img
        {...rest}
        ref={measure}
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
    </div>
  );
}
