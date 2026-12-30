import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  dark?: boolean;
}

interface WordProps {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  dark?: boolean;
}

const Word: React.FC<WordProps> = ({ children, progress, range, dark }) => {
  const color = useTransform(
    progress,
    range,
    dark ? ['rgba(255,255,255,0.28)', '#FFFFFF'] : ['#B8B8B8', '#111111']
  );

  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span style={{ color }}>{children}</motion.span>
    </span>
  );
};

export const ScrollRevealText: React.FC<ScrollRevealTextProps> = ({
  text,
  className = '',
  dark = false,
}) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.38'],
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = Math.min(1, start + 1.5 / words.length);
        return (
          <Word
            key={`${word}-${i}`}
            progress={scrollYProgress}
            range={[start, end]}
            dark={dark}
          >
            {word}
          </Word>
        );
      })}
    </p>
  );
};
