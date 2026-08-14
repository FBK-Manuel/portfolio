import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

import { cn } from '@/utils/helpers';
import { ReactNode } from 'react';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export default function AnimatedCard({ children, className, delay = 0 }: AnimatedCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isVisible ? 'visible' : 'hidden'}
      variants={{
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        visible: {
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: 0.5, ease: 'easeOut', delay },
        },
      }}
      className={cn(
        'bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:border-[var(--accent)]/20',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
