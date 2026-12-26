import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CelebrationBurst } from './celebration-burst';

describe('CelebrationBurst', () => {
  it('starts idle and replays the default burst for a new trigger', () => {
    const { container, rerender } = render(<CelebrationBurst />);
    const getBurst = () => container.querySelector('[data-slot="celebration-burst"]');

    expect(getBurst()).toBeNull();

    rerender(<CelebrationBurst trigger={0} />);
    const first = getBurst();
    expect(first).toHaveAttribute('aria-hidden', 'true');
    expect(first).toHaveAttribute('data-variant', 'burst');

    rerender(<CelebrationBurst className="custom" trigger={0} />);
    expect(getBurst()).toBe(first);
    expect(first).toHaveClass('custom');

    rerender(<CelebrationBurst trigger={1} />);
    expect(getBurst()).toBeInTheDocument();
    expect(getBurst()).not.toBe(first);

    rerender(<CelebrationBurst />);
    expect(getBurst()).toBeNull();
  });

  it('replays a changed variant for the same event', () => {
    const { container, rerender } = render(<CelebrationBurst variant="confetti" />);
    expect(container).toBeEmptyDOMElement();

    rerender(<CelebrationBurst variant="confetti" trigger="vip" />);
    const confetti = container.firstElementChild;
    expect(confetti).toHaveClass('rush-celebration-burst--confetti');

    rerender(<CelebrationBurst variant="sparkles" trigger="vip" />);
    expect(container.firstElementChild).not.toBe(confetti);
    expect(container.firstElementChild).toHaveClass('rush-celebration-burst--sparkles');
    expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  });
});
