import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ReactNode } from 'react';

import { classNames } from '../../utils/class-names';

import './landing-layout.scss';

export type LandingLayoutProps = ComponentPropsWithRef<'div'>;

export function LandingLayout({ className, ...props }: LandingLayoutProps) {
  return (
    <div
      {...props}
      className={classNames('rush-landing-layout', className)}
      data-slot="landing-layout"
    />
  );
}

export interface LandingLayoutHeaderProps extends ComponentPropsWithoutRef<'header'> {
  /** Keep the header visible while scrolling to sections. */
  sticky?: boolean;
}

// Account for navigation wrapping, font changes and custom header content.
function measureHeader(header: HTMLElement | null) {
  const layout = header?.closest<HTMLElement>('[data-slot="landing-layout"]');
  if (!header || !layout) return;

  const update = () => {
    layout.style.setProperty('--rush-landing-header-height', `${header.offsetHeight}px`);
  };
  update();
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
  observer?.observe(header, { box: 'border-box' });

  return () => {
    observer?.disconnect();
    layout.style.removeProperty('--rush-landing-header-height');
  };
}

export function LandingLayoutHeader({
  sticky = false,
  className,
  children,
  ...props
}: LandingLayoutHeaderProps) {
  return (
    <header
      {...props}
      ref={sticky ? measureHeader : undefined}
      className={classNames('rush-landing-layout__header', className)}
      data-slot="landing-header"
      data-sticky={sticky || undefined}
    >
      <div className="rush-landing-layout__inner">{children}</div>
    </header>
  );
}

export type LandingLayoutContentWidth = 'sm' | 'md' | 'lg' | 'full';
export type LandingLayoutSpacing = 'compact' | 'default' | 'spacious';
export type LandingLayoutVariant = 'default' | 'muted';

export interface LandingLayoutSectionProps extends ComponentPropsWithRef<'section'> {
  /** Maximum width of the inner content. The background always spans the page. */
  contentWidth?: LandingLayoutContentWidth;
  /** Responsive vertical padding. */
  spacing?: LandingLayoutSpacing;
  /** Section background. */
  variant?: LandingLayoutVariant;
}

export function LandingLayoutSection({
  contentWidth = 'lg',
  spacing = 'default',
  variant = 'default',
  className,
  children,
  ...props
}: LandingLayoutSectionProps) {
  return (
    <section
      {...props}
      className={classNames('rush-landing-layout__section', className)}
      data-slot="landing-section"
      data-content-width={contentWidth}
      data-spacing={spacing}
      data-variant={variant}
    >
      <div className="rush-landing-layout__inner">{children}</div>
    </section>
  );
}

export interface LandingLayoutHeroProps extends LandingLayoutSectionProps {
  /** Adds a second column beside the copy. Stacks below the copy on narrow screens. */
  media?: ReactNode;
}

export function LandingLayoutHero({
  media,
  children,
  className,
  spacing = 'spacious',
  ...props
}: LandingLayoutHeroProps) {
  const split = media != null && typeof media !== 'boolean';

  return (
    <LandingLayoutSection
      {...props}
      className={classNames('rush-landing-layout__hero', className)}
      spacing={spacing}
      data-layout={split ? 'split' : 'centered'}
    >
      <div className="rush-landing-layout__copy">{children}</div>
      {split && <div className="rush-landing-layout__media">{media}</div>}
    </LandingLayoutSection>
  );
}

export type LandingLayoutFooterProps = ComponentPropsWithRef<'footer'>;

export function LandingLayoutFooter({ className, children, ...props }: LandingLayoutFooterProps) {
  return (
    <footer
      {...props}
      className={classNames('rush-landing-layout__footer', className)}
      data-slot="landing-footer"
    >
      <div className="rush-landing-layout__inner">{children}</div>
    </footer>
  );
}
