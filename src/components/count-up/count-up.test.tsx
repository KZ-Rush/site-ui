import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { CountUp } from './count-up';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CountUp', () => {
  it('renders the formatted result without an observer', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<CountUp value={0.75} locale="en-US" formatOptions={{ style: 'percent' }} />);
    expect(screen.getByText('75%')).toBeVisible();
  });

  it('waits for entry, counts once and cancels pending frames on unmount', () => {
    let enter: () => void;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          enter = () => callback([{ isIntersecting: true }]);
        }
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
    const request = vi.fn<(callback: FrameRequestCallback) => number>().mockReturnValue(42);
    const cancel = vi.fn();
    vi.stubGlobal('requestAnimationFrame', request);
    vi.stubGlobal('cancelAnimationFrame', cancel);

    const { rerender, unmount } = render(<CountUp from={20} value={100} duration={1000} />);
    expect(screen.getByText('20')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('100')).not.toHaveAttribute('aria-hidden');
    expect(request).not.toHaveBeenCalled();

    act(() => enter());
    act(() => request.mock.calls[0][0](0));
    act(() => request.mock.calls[1][0](500));
    expect(screen.getByText('90')).toHaveAttribute('aria-hidden', 'true');
    act(() => request.mock.calls[2][0](1000));
    expect(screen.getByText('100')).toBeVisible();
    expect(screen.queryByText('90')).toBeNull();
    expect(request).toHaveBeenCalledTimes(3);

    rerender(<CountUp value={200} />);
    expect(request).toHaveBeenCalledTimes(4);
    cancel.mockClear();
    unmount();
    expect(cancel).toHaveBeenCalledWith(42);
  });

  it('skips observation and shows the final value for reduced motion', () => {
    const observer = vi.fn();
    vi.stubGlobal('IntersectionObserver', observer);
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    render(<CountUp value={12500} locale="en-US" />);
    expect(screen.getByText('12,500')).toBeVisible();
    expect(screen.queryByText('0')).toBeNull();
    expect(observer).not.toHaveBeenCalled();
  });
});
