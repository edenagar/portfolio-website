export default function Timeline() {
  return (
    <>
      <section className="editorial-row" aria-labelledby="background">
        <div><p className="eyebrow">03 / Background</p><h2 id="background" tabIndex={-1}>Experience</h2></div>
        <div className="entries">
          <article>
            <h3>Unframe</h3>
            <div className="dated"><strong>AI Research Team Lead</strong><span>Jul 2026 – Present</span></div>
            <div className="dated"><strong>AI Engineer</strong><span>Oct 2025 – Jul 2026</span></div>
            <p>Machine learning and improving agentic workflows.</p>
          </article>
          <article>
            <h3>Technion</h3>
            <div className="dated"><strong>Researcher</strong><span>Mar 2023 – Oct 2025</span></div>
            <p>Mathematical Foundations of Deep Learning Lab</p>
          </article>
          <article>
            <h3>Technion</h3>
            <div className="dated"><strong>Teaching Assistant</strong><span>Mar 2024 – Oct 2025</span></div>
            <p>Introduction to Machine Learning (236756), Numerical Analysis, and Complex Analysis</p>
          </article>
          <article>
            <h3>Wix</h3>
            <div className="dated"><strong>Full-Stack Developer, Wix Home</strong><span>Feb 2021 – May 2023</span></div>
            <p>Built and maintained dashboard features across the backend and frontend.</p>
          </article>
        </div>
      </section>
      <section className="editorial-row" aria-labelledby="education">
        <div><p className="eyebrow">04 / Academic record</p><h2 id="education">Education</h2></div>
        <div className="entries">
          <article>
            <h3>Technion – Israel Institute of Technology</h3>
            <div className="dated"><strong>M.Sc. in Mathematics</strong><span>Mar 2023 – Oct 2025</span></div>
            <p>Thesis on graph neural networks, supervised by Dr. Ron Levie. GPA: 94.</p>
          </article>
          <article>
            <div className="dated"><strong>B.Sc. in Mathematics with Computer Science</strong><span>2019 – Apr 2023</span></div>
            <p>Technion · Dean’s Excellence Award</p>
          </article>
          <article>
            <p className="eyebrow">Award</p>
            <strong>2nd Place — Technion Hackathon 2025</strong>
          </article>
        </div>
      </section>
    </>
  );
}
