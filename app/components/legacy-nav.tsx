import { ArrowUpRight } from "lucide-react";
import { Link, NavLink } from "react-router";

export function LegacyNav() {
  return (
    <header className="legacy-header">
      <div className="legacy-header-inner">
        <Link className="legacy-brand" to="/">Gracias</Link>
        <nav aria-label="Primary" className="legacy-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/resume">Resume</NavLink>
          <Link className="version-link" to="/v2">V2 <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  );
}
