import { useEffect, useRef, useState } from "react";

/**
 * The hero photo is rendered with `object-fit: cover`, so the engineer's hard
 * hat lands at a different offset for every viewport. These are its bounds in
 * the source image's own pixels — everything else is derived from them.
 */
const HERO_IMAGE = { width: 1537, height: 1023 };
const HELMET = { top: 208, bottom: 342 };
/** The engineer's chin — the lowest point the CTAs must stay clear of. */
const CHIN_Y = 455;
/** Must match the `objectPosition` used on the hero <img>. */
const OBJECT_POSITION_Y = 0.32;

export interface HeroAnchor {
  /** Container height in px, or 0 before the first measurement. */
  height: number;
  /** Top of the hard hat, in px from the container's top edge. */
  helmetTop: number;
  /** Bottom of the hard hat (roughly the brow line). */
  helmetBottom: number;
  /** Bottom of the engineer's face. */
  chin: number;
}

/**
 * Measures the hero canvas and projects the hard hat's position into it, so the
 * wordmark can sit on the hat instead of drifting across the engineer's face.
 */
export default function useHeroAnchor<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [anchor, setAnchor] = useState<HeroAnchor>({
    height: 0,
    helmetTop: 0,
    helmetBottom: 0,
    chin: 0,
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;

      const scale = Math.max(
        width / HERO_IMAGE.width,
        height / HERO_IMAGE.height
      );
      const offsetY = (height - HERO_IMAGE.height * scale) * OBJECT_POSITION_Y;

      setAnchor({
        height,
        helmetTop: offsetY + HELMET.top * scale,
        helmetBottom: offsetY + HELMET.bottom * scale,
        chin: offsetY + CHIN_Y * scale,
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, anchor };
}

/** Tracks an element's rendered height so overlays can be clamped to fit. */
export function useElementHeight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setHeight(el.getBoundingClientRect().height);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, height };
}
