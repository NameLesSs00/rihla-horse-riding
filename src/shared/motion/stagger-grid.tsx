"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import {
  MOTION_DURATION,
  MOTION_EASE,
  MOTION_VIEWPORT,
  staggerGridVariants,
  staggerItemVariants,
} from "./motion-config";

export function StaggerGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={staggerGridVariants}
      initial="hidden"
      whileInView="show"
      viewport={MOTION_VIEWPORT}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  if (index !== undefined) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={MOTION_VIEWPORT}
        transition={{
          duration: MOTION_DURATION.base,
          delay: Math.min(index, 5) * 0.1,
          ease: MOTION_EASE,
        }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}
