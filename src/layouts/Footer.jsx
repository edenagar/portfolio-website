export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-width">
        <h2 id="contact" tabIndex={-1}>Contact</h2>
        <div>
          <a className="email-link" href="mailto:nagar.eden6@gmail.com">nagar.eden6@gmail.com <span aria-hidden="true">↗</span></a>
          <div className="social-links">
            <a href="https://github.com/edenagar">GitHub <span aria-hidden="true">↗</span></a>
            <a href="https://www.linkedin.com/in/edennagar/">LinkedIn <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
