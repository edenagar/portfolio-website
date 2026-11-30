import { useEffect, useRef, useState } from 'react';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';
import { performCanvasManipulations } from './NNV';

function GraphFigure() {
  const canvas = useRef(null);
  const network = useRef(null);
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    const animation = performCanvasManipulations(canvas.current);
    if (!animation) return;
    network.current = animation;
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPlaying(!motion?.matches);
    syncPreference();
    motion?.addEventListener('change', syncPreference);
    return () => {
      motion?.removeEventListener('change', syncPreference);
      animation.pause();
      network.current = null;
    };
  }, []);

  useEffect(() => {
    if (playing) network.current?.play();
    else network.current?.pause();
  }, [playing]);

  return (
    <figure className="graph-figure">
      <canvas ref={canvas} width="570" height="550" role="img" aria-label="A branching 3D neural network with signals traveling from its center to its tips." />
      <figcaption>
        <span className="figure-title">Neural network <i>by Eden Nagar</i></span>
        {playing !== null && <span className="graph-controls">
          <button type="button" aria-label={`${playing ? 'Pause' : 'Play'} network animation`} onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
          <button type="button" aria-label="Regenerate network" onClick={() => network.current.regenerate()}>Regenerate</button>
        </span>}
      </figcaption>
    </figure>
  );
}

export default function Introduction() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="hero-inner page-width">
        <div className="intro-copy">
          <p className="field">Mathematics &amp; machine learning</p>
          <h1 id="name" tabIndex={-1}>Eden Nagar</h1>
          <p className="role">AI Research Team Lead at Unframe</p>
          <p className="hero-bio">For my M.Sc. in Mathematics at the Technion, I studied how information travels through graph neural networks.</p>
          <div className="hero-actions">
            <Button className="research-button" component={Link} to="/#research" disableRipple>View research <span aria-hidden="true">↓</span></Button>
            <a className="text-link" href="mailto:nagar.eden6@gmail.com">Email me <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <GraphFigure />
      </div>
    </section>
  );
}
