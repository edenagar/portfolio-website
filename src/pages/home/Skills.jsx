const skills = [
  ['Programming', 'Python, JavaScript, C++, C, MATLAB'],
  ['AI/ML & simulation', 'PyTorch, PyTorch Lightning, PyTorch Geometric, graph neural networks, agentic systems, agent-based modeling'],
  ['Tools & systems', 'Linux, Git, CI/CD pipelines, Docker, AWS'],
];

export default function Skills() {
  return (
    <section className="editorial-row" aria-labelledby="skills">
      <h2 id="skills" tabIndex={-1}>Technical skills</h2>
      <dl className="skill-list">
        {skills.map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
    </section>
  );
}
