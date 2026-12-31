"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SkillProgress({ level }: { level: number }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      initial={reduceMotion ? false : { width: 0 }}
      whileInView={reduceMotion ? undefined : { width: `${level}%` }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
