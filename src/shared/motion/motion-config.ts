import type { Transition, Variants } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.72,
  hero: 0.65,
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.15,
  margin: "0px 0px -60px 0px",
} as const;

export const baseTransition: Transition = {
  duration: MOTION_DURATION.base,
  ease: MOTION_EASE,
};

export const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};

export const staggerGridVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: baseTransition,
  },
};
