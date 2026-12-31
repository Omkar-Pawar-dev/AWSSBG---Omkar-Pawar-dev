import type { ReactNode } from 'react';
import type { RevealVariant } from '../hooks/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
}

/**
 * Main content renders immediately at full opacity with zero scroll delay
 * so text and cards stay fast and effortless to read on every device.
 * Tactile scroll motion lives exclusively on decorative props (ScrollBuddies).
 */
export function Reveal({ children, className = '' }: RevealProps) {
  return <div className={className.trim() || undefined}>{children}</div>;
}
