import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

const nodes = [[42,160],[80,92],[102,211],[135,135],[158,50],[183,194],[213,100],[239,242],[263,158],[287,55],[320,204],[344,110],[381,157]];
const signal = 'M42 160 135 135 213 100 263 158 344 110 381 157';

function GraphFigure() {
  return (
    <figure className="graph-figure" aria-hidden="true">
      <svg viewBox="0 0 420 278" focusable="false">
        <g fill="none" stroke="#48877f" strokeWidth="1.2">
          <path d="M42 160 80 92 158 50 213 100 287 55 344 110 381 157 320 204 239 242 183 194 102 211 42 160 M80 92 135 135 102 211 M158 50 135 135 183 194 213 100 M183 194 263 158 239 242 M287 55 263 158 320 204 344 110" />
          <path d={signal} stroke="#f3ad7f" strokeWidth="1.8" />
          <path className="graph-signal" d={signal} stroke="#fff0cb" strokeWidth="3" pathLength="100" />
        </g>
        {nodes.map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" fill="#a5c8bd" stroke="#172824" strokeWidth="2" />)}
        <circle cx="263" cy="158" r="14" fill="none" stroke="#c98b60" />
        <circle cx="263" cy="158" r="6" fill="#ffbb8d" />
      </svg>
      <figcaption><span>Fig. 01</span>Signal propagation</figcaption>
    </figure>
  );
}

export default function Introduction() {
  return (
    <section className="hero" aria-labelledby="name">
      <div>
        <p className="eyebrow"><span className="accent-rule" />Mathematics &amp; machine learning</p>
        <h1 id="name" tabIndex={-1}>Eden Nagar</h1>
        <p className="role">AI Research Team Lead at Unframe</p>
        <p className="hero-bio">At the Technion, I studied how information travels through graph neural networks for my M.Sc. in Mathematics.</p>
        <div className="hero-actions">
          <Button className="research-button" component={Link} to="/#research" disableRipple>Explore my research <span aria-hidden="true">↓</span></Button>
          <a className="text-link" href="mailto:nagar.eden6@gmail.com">Contact me</a>
        </div>
      </div>
      <GraphFigure />
    </section>
  );
}
