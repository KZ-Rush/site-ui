import { useEffect, useMemo, useState } from 'react';
import type { ComponentPropsWithoutRef } from 'react';

import { useViewportEntrance } from '../../hooks/use-viewport-entrance';
import { classNames } from '../../utils/class-names';

import './count-up.scss';

export interface CountUpProps extends Omit<ComponentPropsWithoutRef<'span'>, 'children'> {
  /** Final number displayed and exposed to assistive technology. */
  value: number;
  /** Starting number. Defaults to zero. */
  from?: number;
  /** Time in milliseconds. Use zero to display the final value immediately. */
  duration?: number;
  /** Locale passed to Intl.NumberFormat. */
  locale?: string;
  /** Number formatting options. Defaults to whole numbers for integer targets. */
  formatOptions?: Intl.NumberFormatOptions;
}

interface AnimatedValueProps {
  from: number;
  value: number;
  duration: number;
  formatter: Intl.NumberFormat;
  running: boolean;
}

function AnimatedValue({ from, value, duration, formatter, running }: AnimatedValueProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!running) {
      return;
    }

    let start: number | undefined;
    let frame: number;

    function tick(time: number) {
      start ??= time;
      const elapsed = Math.min((time - start) / duration, 1);
      setProgress(1 - (1 - elapsed) ** 3);

      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, duration]);

  if (progress === 1) {
    return null;
  }

  return (
    <span aria-hidden="true" className="rush-count-up__animated">
      {formatter.format(from * (1 - progress) + value * progress)}
    </span>
  );
}

export function CountUp({
  value,
  from = 0,
  duration = 1200,
  locale,
  formatOptions,
  className,
  ...props
}: CountUpProps) {
  const { ref, entrance } = useViewportEntrance<HTMLSpanElement>();
  const wholeNumber = Number.isInteger(value);
  const formatter = useMemo(
    () =>
      new Intl.NumberFormat(
        locale,
        formatOptions ?? (wholeNumber ? { maximumFractionDigits: 0 } : undefined),
      ),
    [locale, formatOptions, wholeNumber],
  );
  const animate =
    entrance !== 'static' &&
    from !== value &&
    Number.isFinite(from) &&
    Number.isFinite(value) &&
    Number.isFinite(duration) &&
    duration > 0;

  return (
    <span
      {...props}
      ref={ref}
      className={classNames('rush-count-up', className)}
      data-slot="count-up"
    >
      {animate && (
        <AnimatedValue
          key={`${from}:${value}:${duration}`}
          from={from}
          value={value}
          duration={duration}
          formatter={formatter}
          running={entrance === 'entered'}
        />
      )}
      <span className="rush-count-up__final">{formatter.format(value)}</span>
    </span>
  );
}
