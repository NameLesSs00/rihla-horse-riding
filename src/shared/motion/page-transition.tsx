"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

import { MOTION_EASE } from "./motion-config";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}
