import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div>
          <p className="eyebrow section-kicker"><i className="status-light" /> End of transmission</p>
          <h2>Let’s build something<span>.</span></h2>
        </div>
        <div className="footer-links">
          <a href="https://github.com/graciasc" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
