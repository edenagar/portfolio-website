import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import Introduction from './Introduction';

test.each([false, true])('draws a network and respects reduced motion: %s', reduced => {
  const media = Object.assign(new EventTarget(), { matches: reduced });
  const originalMatchMedia = window.matchMedia;
  window.matchMedia = () => media;
  const ctx = Object.fromEntries(['clearRect', 'beginPath', 'moveTo', 'lineTo', 'arc', 'fill', 'stroke'].map(key => [key, jest.fn()]));
  jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(ctx);
  const request = jest.spyOn(window, 'requestAnimationFrame').mockReturnValue(42);
  const cancel = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  const container = document.createElement('div');
  const root = createRoot(container);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  let cancelledOnUnmount;
  try {
    act(() => root.render(<MemoryRouter><Introduction /></MemoryRouter>));
    const canvas = container.querySelector('.hero figure canvas');
    expect(canvas).not.toBeNull();
    expect(ctx.arc).toHaveBeenCalled();
    const [toggle, regenerate] = container.querySelectorAll('figure button');
    expect(toggle.textContent).toBe(reduced ? 'Play' : 'Pause');
    expect(request).toHaveBeenCalledTimes(reduced ? 0 : 1);
    if (!reduced) act(() => toggle.click());
    expect(toggle.textContent).toBe('Play');
    const oldFrame = ctx.arc.mock.calls.slice();
    ctx.arc.mockClear();
    request.mockClear();
    act(() => regenerate.click());
    expect(ctx.arc).toHaveBeenCalled();
    expect(ctx.arc.mock.calls).not.toEqual(oldFrame);
    expect(request).not.toHaveBeenCalled();
    act(() => toggle.click());
    expect(request).toHaveBeenCalledTimes(1);
    act(() => request.mock.calls[0][0]());
    expect(request).toHaveBeenCalledTimes(2);
    media.matches = true;
    act(() => media.dispatchEvent(new Event('change')));
    expect(toggle.textContent).toBe('Play');
    expect(cancel).toHaveBeenCalledWith(42);
    act(() => toggle.click());
    cancel.mockClear();
  } finally {
    act(() => root.unmount());
    cancelledOnUnmount = cancel.mock.calls;
    jest.restoreAllMocks();
    window.matchMedia = originalMatchMedia;
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
  expect(cancelledOnUnmount).toEqual([[42]]);
});
