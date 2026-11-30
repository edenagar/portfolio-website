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
      if (heading.id === 'name') window.scrollTo(0, 0);
      else (heading.closest('section') || heading).scrollIntoView({ block: 'start' });
    }
  }, [location]);

  return (
    <div className="portfolio">
      <Introduction />
      <div className="page-width">
        <section className="editorial-row paper-feature" aria-labelledby="publication">
          <h2 id="publication">Publication</h2>
          <article>
            <p className="venue" id="paper-venue"><strong>NeurIPS 2026</strong>{' '}<span>Accepted poster</span></p>
            <h3 tabIndex={-1} id="research" aria-describedby="paper-venue">Beyond Oversquashing: Understanding Signal Propagation in GNNs Via Observables</h3>
            <p className="byline"><strong>Eden Nagar</strong>, Ya-Wei Eileen Lin, Ron Levie</p>
            <p className="abstract">How much information from one part of a graph reaches another? We use observables to measure where a signal is concentrated and how much of it reaches a chosen region.</p>
            <a className="paper-link" href="https://arxiv.org/abs/2605.13383">Read the paper on arXiv <span aria-hidden="true">↗</span></a>
          </article>
        </section>
        <section className="editorial-row project" aria-labelledby="projects">
          <h2 id="projects" tabIndex={-1}>Projects</h2>
          <div>
            <div className="project-feature">
              <div>
                <h3 id="aligner" tabIndex={-1}>DNA sequence aligner</h3>
                <p className="project-context">Prof. Ayelet Lamm’s Lab · Technion AI Hub</p>
                <p>I extended the Needleman-Wunsch algorithm with a normal weight distribution and built the lab’s interface for aligning DNA sequences.</p>
              </div>
              <figure className="alignment" aria-label="Illustration of a gap between two aligned DNA sequences">
                <div aria-hidden="true"><span>A</span><span>C</span><span>G</span><span>T</span><span>A</span><span>A</span><span>C</span><span>–</span><span>T</span><span>A</span></div>
                <figcaption>Sequence alignment</figcaption>
              </figure>
            </div>
            <p className="other-projects">Other projects span deep learning, sequential analysis, face recognition, cryptography, and multi-agent systems.</p>
          </div>
        </section>
        <Timeline />
        <Skills />
      </div>
    </div>
  );
}
