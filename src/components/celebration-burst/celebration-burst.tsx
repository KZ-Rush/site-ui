import type { CSSProperties } from 'react';

import { classNames } from '../../utils/class-names';

import './celebration-burst.scss';

export type CelebrationBurstVariant = 'burst' | 'confetti' | 'sparkles';

export interface CelebrationBurstProps {
  /** Mounts a burst when supplied. Change the value to replay it for a new event. */
  trigger?: string | number;

  /** Radial burst, falling confetti, or staggered twinkling stars. */
  variant?: CelebrationBurstVariant;

  className?: string;
  style?: CSSProperties;
}

const radialParticles = Array.from({ length: 16 }, (_, index) => {
  const angle = (2 * Math.PI * index) / 16;
  const distance = index % 2 === 0 ? 1 : 0.72;

  return {
    '--rush-burst-angle': `${angle}rad`,
    '--rush-burst-x': Math.cos(angle) * distance,
    '--rush-burst-y': Math.sin(angle) * distance,
  } as CSSProperties;
});

const confettiParticles = Array.from({ length: 24 }, (_, index) => {
  // Spread the pieces evenly, but mix their start times and speeds across the panel.
  return {
    left: `${((index + 0.5) / 24) * 100}%`,
    animationDelay: `${((index * 7) % 13) * 36}ms`,
    animationDuration: `${1000 + ((index * 3) % 7) * 75}ms`,
  } as CSSProperties;
});

export function CelebrationBurst({
  trigger,
  variant = 'burst',
  className,
  style,
}: CelebrationBurstProps) {
  if (trigger === undefined) {
    return null;
  }

  const particles = variant === 'confetti' ? confettiParticles : radialParticles;

  return (
    <span
      key={`${variant}:${typeof trigger}:${trigger}`}
      aria-hidden="true"
      className={classNames(
        'rush-celebration-burst',
        `rush-celebration-burst--${variant}`,
        className,
      )}
      data-slot="celebration-burst"
      data-variant={variant}
      style={style}
    >
      {particles.map((particle, index) => (
        <span key={index} className="rush-celebration-burst__particle" style={particle} />
      ))}
    </span>
  );
}
