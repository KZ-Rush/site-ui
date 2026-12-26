import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  LandingLayout,
  LandingLayoutFooter,
  LandingLayoutHeader,
  LandingLayoutHero,
  LandingLayoutSection,
} from './landing-layout';

describe('LandingLayout', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('composes semantic regions and forwards anchor targets, classes and refs', () => {
    const ref = createRef<HTMLElement>();
    render(
      <LandingLayout className="custom-page">
        <LandingLayoutHeader className="custom-header">Navigation</LandingLayoutHeader>
        <main>
          <LandingLayoutHero aria-labelledby="title">
            <h1 id="title">VIP</h1>
          </LandingLayoutHero>
          <LandingLayoutSection id="perks" aria-label="Perks" ref={ref} className="custom-section">
            Map voting
          </LandingLayoutSection>
        </main>
        <LandingLayoutFooter className="custom-footer">Copyright</LandingLayoutFooter>
      </LandingLayout>,
    );

    expect(screen.getByRole('banner')).toHaveClass('custom-header');
    expect(screen.getByRole('banner')).not.toHaveAttribute('data-sticky');
    expect(screen.getByRole('main').parentElement).toHaveClass(
      'rush-landing-layout',
      'custom-page',
    );
    expect(screen.getByRole('region', { name: 'VIP' })).toHaveAttribute('data-layout', 'centered');
    expect(screen.getByRole('region', { name: 'VIP' })).toHaveAttribute('data-spacing', 'spacious');
    expect(screen.getByRole('region', { name: 'Perks' })).toBe(ref.current);
    expect(ref.current).toHaveAttribute('id', 'perks');
    expect(ref.current).toHaveClass('custom-section');
    expect(ref.current).toHaveAttribute('data-content-width', 'lg');
    expect(ref.current).toHaveAttribute('data-variant', 'default');
    expect(ref.current).toHaveAttribute('data-spacing', 'default');
    expect(screen.getByRole('contentinfo')).toHaveClass('custom-footer');
  });

  it('splits the hero only when media is supplied and accepts section options', () => {
    const { rerender } = render(
      <LandingLayoutHero
        media={<img alt="VIP pass" />}
        contentWidth="md"
        spacing="compact"
        variant="muted"
      >
        Welcome
      </LandingLayoutHero>,
    );
    const hero = screen.getByRole('img').closest('section');
    expect(hero).toHaveAttribute('data-layout', 'split');
    expect(hero).toHaveAttribute('data-content-width', 'md');
    expect(hero).toHaveAttribute('data-spacing', 'compact');
    expect(hero).toHaveAttribute('data-variant', 'muted');
    rerender(<LandingLayoutHero media={false}>Welcome</LandingLayoutHero>);
    expect(hero).toHaveAttribute('data-layout', 'centered');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('tracks the sticky header height locally and clears the offset when disabled', () => {
    let resize!: () => void;
    const disconnect = vi.fn();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resize = callback;
        }
        observe() {}
        disconnect = disconnect;
      },
    );
    const page = (sticky: boolean) => (
      <LandingLayout>
        <LandingLayoutHeader sticky={sticky}>Navigation</LandingLayoutHeader>
      </LandingLayout>
    );
    const { rerender } = render(page(true));
    const header = screen.getByRole('banner');
    const height = () =>
      header.parentElement?.style.getPropertyValue('--rush-landing-header-height');
    expect(header).toHaveAttribute('data-sticky', 'true');
    Object.defineProperty(header, 'offsetHeight', { value: 92 });
    resize();
    expect(height()).toBe('92px');
    rerender(page(false));
    expect(disconnect).toHaveBeenCalledOnce();
    expect(height()).toBe('');
  });
});
