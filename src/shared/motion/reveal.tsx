"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_VIEWPORT,
} from "./motion-config";

type RevealDirection = "up" | "left" | "right";

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
  delay?: number;
}

const hiddenOffsets: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 26 },
  left: { x: -28, y: 0 },
  right: { x: 28, y: 0 },
};

export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
}: RevealProps) {
  const offset = hiddenOffsets[direction];

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: MOTION_DURATION.base,
        delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
