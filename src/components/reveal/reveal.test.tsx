import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Reveal } from './reveal';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Reveal', () => {
  it('renders readable content when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Reveal variant="scale">Landing content</Reveal>);

    const reveal = screen.getByText('Landing content');
    expect(reveal).toBeVisible();
    expect(reveal).not.toHaveAttribute('data-pending');
    expect(reveal).not.toHaveAttribute('data-entered');
    expect(reveal).toHaveClass('rush-reveal--scale');
  });

  it('starts the animation on the first intersection and disconnects the observer', () => {
    const disconnect = vi.fn();
    const observe = vi.fn();
    let reportIntersection: (isIntersecting: boolean) => void = () => {};

    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = observe;
        disconnect = disconnect;

        constructor(
          callback: (entries: Pick<IntersectionObserverEntry, 'isIntersecting'>[]) => void,
        ) {
          reportIntersection = (isIntersecting) => callback([{ isIntersecting }]);
        }
      },
    );

    render(<Reveal delay={100}>Landing content</Reveal>);
    const reveal = screen.getByText('Landing content');
    expect(observe).toHaveBeenCalledWith(reveal);
    expect(reveal).toHaveAttribute('data-pending', 'true');

    act(() => reportIntersection(false));
    expect(reveal).not.toHaveAttribute('data-entered');
    expect(disconnect).not.toHaveBeenCalled();

    act(() => reportIntersection(true));
    expect(reveal).not.toHaveAttribute('data-pending');
    expect(reveal).toHaveAttribute('data-entered', 'true');
    expect(reveal.style.getPropertyValue('--rush-reveal-delay')).toBe('100ms');
    expect(disconnect).toHaveBeenCalledOnce();
  });

  it('immediately reveals a focus target even before intersection', () => {
    const disconnect = vi.fn();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        disconnect = disconnect;
      },
    );

    render(
      <Reveal delay={500}>
        <button>Get started</button>
      </Reveal>,
    );
    const button = screen.getByRole('button');
    expect(button.parentElement).toHaveAttribute('data-pending', 'true');
    act(() => button.focus());
    expect(button.parentElement).not.toHaveAttribute('data-pending');
    expect(button.parentElement).not.toHaveAttribute('data-entered');
    expect(disconnect).toHaveBeenCalledOnce();
  });
});
