import type { CSSProperties, ReactNode } from 'react';
import { useReveal, type RevealVariant } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}

export function Reveal({ children, className = '', variant = 'up', delay = 0 }: RevealProps) {
  const { ref, className: revealClass } = useReveal<HTMLDivElement>(variant);
  const style: CSSProperties | undefined =
    delay > 0 ? { transitionDelay: `${delay}ms`, animationDelay: `${delay}ms` } : undefined;

  return (
    <div ref={ref} style={style} className={`${revealClass} ${className}`.trim()}>
      {children}
    </div>
  );
}
