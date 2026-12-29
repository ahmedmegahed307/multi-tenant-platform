import type { Variants } from "framer-motion";

/** Framer appear: y 80→0, ease [0.2,0,0.2,1], delay 0.6/0.8s, duration 0.8 */
export const EASE_STANDARD = [0.2, 0, 0.2, 1] as const;

/** Framer appear: prompt box / cursors, ease [0.6,0,0.4,1] */
export const EASE_SOFT = [0.6, 0, 0.4, 1] as const;

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.5 },
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 80 },
  visible: (delay = 0.6) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: EASE_STANDARD, type: "tween" },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0.6) => ({
    opacity: 1,
    transition: {
      delay,
      duration: delay >= 0.8 ? 0.8 : 1,
      ease: EASE_SOFT,
      type: "tween",
    },
  }),
};
