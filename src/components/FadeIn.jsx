import React from 'react';
import { motion } from 'framer-motion';

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: {
    duration: 0.6,
    delay,
    ease: 'easeOut',
  },
});

export function FadeIn({ children, delay = 0, className = '', as = 'div', ...props }) {
  const MotionComponent = motion[as] ?? motion.div;

  return (
    <MotionComponent className={className} {...fadeUp(delay)} {...props}>
      {children}
    </MotionComponent>
  );
}
