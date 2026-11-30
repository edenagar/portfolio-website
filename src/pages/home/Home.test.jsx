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
  const scrollHome = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const context = jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  try {
    act(() => root.render(<HashRouter><Navbar /><Home /></HashRouter>));
    expect(document.activeElement).toBe(document.body);
    expect(scrollHome).not.toHaveBeenCalled();
    const projectLink = container.querySelector('nav a[href="#/#projects"]');
    expect(projectLink).not.toBeNull();
    const projects = container.querySelector('#projects');
    projects.closest('section').scrollIntoView = jest.fn();
    act(() => projectLink.click());
    expect(document.activeElement).toBe(projects);
    const paper = container.querySelector('#research');
    paper.closest('section').scrollIntoView = scroll;
    const link = container.querySelector('.hero a[href="#/#research"]');
    link.focus();
    act(() => link.click());
    expect(window.location.hash).toBe('#/#research');
    expect(document.activeElement).toBe(paper);
    expect(scroll).toHaveBeenCalledWith({ block: 'start' });
    const name = container.querySelector('h1');
    name.closest('section').scrollIntoView = jest.fn();
    act(() => container.querySelector('.brand').click());
    expect(document.activeElement).toBe(name);
    expect(scrollHome).toHaveBeenCalledWith(0, 0);
    expect(document.getElementById(paper.getAttribute('aria-describedby'))).toBe(container.querySelector('.venue'));
  } finally {
    act(() => root.unmount());
    context.mockRestore();
    scrollHome.mockRestore();
    container.remove();
    window.history.replaceState(null, '', '#/');
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
