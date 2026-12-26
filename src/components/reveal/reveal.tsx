import type { ComponentPropsWithoutRef, CSSProperties } from 'react';

import { useViewportEntrance } from '../../hooks/use-viewport-entrance';
import { classNames } from '../../utils/class-names';

import './reveal.scss';

export type RevealVariant = 'fade' | 'fade-up' | 'scale';

export interface RevealProps extends ComponentPropsWithoutRef<'div'> {
  /** Motion applied the first time the element enters the viewport. */
  variant?: RevealVariant;

  /** Delay in milliseconds. Use small increments to stagger adjacent reveals. */
  delay?: number;
}

export function Reveal({
  variant = 'fade-up',
  delay = 0,
  className,
  style,
  ...props
}: RevealProps) {
  const { ref, entrance } = useViewportEntrance<HTMLDivElement>();

  return (
    <div
      {...props}
      ref={ref}
      className={classNames('rush-reveal', `rush-reveal--${variant}`, className)}
      data-slot="reveal"
      data-pending={entrance === 'pending' || undefined}
      data-entered={entrance === 'entered' || undefined}
      style={{ '--rush-reveal-delay': `${Math.max(0, delay)}ms`, ...style } as CSSProperties}
    />
  );
}
