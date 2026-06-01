import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function RevealWord({ word, index, total, progress }) {
  const rangeStart = index / total;
  const rangeEnd = (index + 1.2) / total;
  const opacity = useTransform(progress, [rangeStart, rangeEnd], [0.12, 1]);
  const y = useTransform(progress, [rangeStart, rangeEnd], [18, 0]);
  const highlight = /mindloop|inspir|leer|escribir|seren|intenci/i.test(word);

  return (
    <motion.span className={`mission-word${highlight ? ' is-highlight' : ''}`} style={{ opacity, y }}>
      {word}
    </motion.span>
  );
}

export function WordReveal({ text, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.2'],
  });
  const words = useMemo(() => text.split(' '), [text]);

  return (
    <div ref={ref} className={`mission-words-wrap ${className}`.trim()}>
      <p className="mission-words" aria-label={text}>
        {words.map((word, index) => (
          <RevealWord
            key={`${word}-${index}`}
            word={word}
            index={index}
            total={words.length}
            progress={scrollYProgress}
          />
        ))}
      </p>
    </div>
  );
}
