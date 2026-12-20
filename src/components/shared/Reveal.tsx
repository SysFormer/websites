import React from 'react';
import { useRevealOnIntersect } from '@hooks/useRevealOnIntersect';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms */
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'section';
}

/** Fades content up once it scrolls into view. No-op under prefers-reduced-motion. */
export const Reveal: React.FC<RevealProps> = ({ children, className = '', delay = 0, as = 'div' }) => {
  const { ref, isVisible } = useRevealOnIntersect();
  const Tag = as as 'div';

  return (
    <Tag
      ref={ref}
      className={`reveal ${isVisible ? 'is-in' : ''} ${className}`}
      style={delay ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
};
