import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Introduction from './Introduction';
import Timeline from './Timeline';
import Skills from './Skills';
import './home.css';

export default function Home() {
  const location = useLocation();
  useEffect(() => {
    // The router owns the outer hash, so the browser cannot focus the inner fragment.
    const heading = document.getElementById(location.hash.slice(1));
    if (heading) {
      heading.focus({ preventScroll: true });
      (heading.closest('section') || heading).scrollIntoView({ block: 'start' });
    }
  }, [location]);

  return (
    <div className="portfolio page-width">
      <Introduction />
      <section className="paper-feature" aria-labelledby="research">
        <div className="feature-rail">
          <p className="eyebrow">01 / Publication</p>
          <p className="venue" id="venue">NeurIPS 2026</p>
          <span className="poster-status" id="poster-status">Accepted poster</span>
        </div>
        <div>
          <h2 tabIndex={-1} id="research" aria-describedby="venue poster-status">Beyond Oversquashing: Understanding Signal Propagation in GNNs Via Observables</h2>
          <p className="byline"><strong>Eden Nagar</strong>, Ya-Wei Eileen Lin, Ron Levie</p>
          <div className="paper-question">
            <p className="eyebrow">The question</p>
            <p>How can we tell how much information from one part of a graph reaches another?</p>
            <p>We use observables to measure where a signal is concentrated and how much of it reaches a chosen region.</p>
            <a className="paper-link" href="https://arxiv.org/abs/2605.13383">Read on arXiv <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
      <section className="editorial-row project" aria-labelledby="aligner">
        <p className="eyebrow">02 / Selected project</p>
        <div>
          <h2 id="aligner">DNA sequence aligner</h2>
          <p className="project-context">Prof. Ayelet Lamm’s Lab · Technion AI Hub</p>
          <p>To align DNA sequences, I extended the Needleman-Wunsch algorithm with a normal weight distribution. I also built the user interface for the lab.</p>
          <p className="eyebrow related">Other project topics</p>
          <p>Deep learning, sequential analysis, face recognition, cryptography, and multi-agent systems.</p>
        </div>
      </section>
      <Timeline />
      <Skills />
    </div>
  );
}
