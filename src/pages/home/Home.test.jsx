import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import Home from './Home';
import Navbar from '../../layouts/Navbar';

test('the research link keeps the home route and moves focus to the paper heading', () => {
  window.history.replaceState(null, '', '#/');
  const container = document.body.appendChild(document.createElement('div'));
  const root = createRoot(container);
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const scroll = jest.fn();
  const context = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  try {
    act(() => root.render(<HashRouter><Navbar /><Home /></HashRouter>));
    const paper = container.querySelector('#research');
    paper.closest('section').scrollIntoView = scroll;
    const link = container.querySelector('.hero a[href="#/#research"]');
    link.focus();
    act(() => link.click());
    expect(window.location.hash).toBe('#/#research');
    expect(document.activeElement).toBe(paper);
    expect(scroll).toHaveBeenCalledWith({ block: 'start' });
    const name = container.querySelector('h1');
    const scrollHome = jest.fn();
    name.closest('section').scrollIntoView = scrollHome;
    act(() => container.querySelector('.brand').click());
    expect(document.activeElement).toBe(name);
    expect(scrollHome).toHaveBeenCalledWith({ block: 'start' });
  } finally {
    act(() => root.unmount());
    context.mockRestore();
    container.remove();
    window.history.replaceState(null, '', '#/');
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
