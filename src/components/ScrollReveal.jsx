import React from 'react';
import { motion } from 'framer-motion';

/**
 * ScrollReveal - Framer Motion viewport reveal wrapper
 * Replays cleanly when scrolling into view with smooth spring-like easing.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 38,
  once = false,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
