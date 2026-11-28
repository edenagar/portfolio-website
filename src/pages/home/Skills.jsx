const skills = [
  ['Programming', 'Python, JavaScript, C++, C, MATLAB'],
  ['AI/ML & simulation', 'PyTorch, PyTorch Lightning, PyTorch Geometric, graph neural networks, agentic systems, agent-based modeling'],
  ['Tools & systems', 'Linux, Git, CI/CD pipelines, Docker, AWS'],
];

export default function Skills() {
  return (
    <section className="editorial-row" aria-labelledby="skills">
      <div><p className="eyebrow">05 / Toolkit</p><h2 id="skills">Technical skills</h2></div>
      <dl className="entries skill-list">
        {skills.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}
