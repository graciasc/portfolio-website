import { ArrowUpRight } from "lucide-react";
import { useRef, useState, type MouseEvent } from "react";
import { Link, NavLink } from "react-router";

export function LegacyNav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  function closeOnNavigate(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setOpen(false);
    if (open && event.currentTarget.hasAttribute("download")) toggle.current?.focus();
  }

  return (
    <header className="legacy-header" onKeyDown={(event) => {
      if (!open || event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }}>
      <Link className="legacy-brand" to="/" onClick={closeOnNavigate}>Gracias</Link>
      <Link className="legacy-version" to="/v2">V2 <ArrowUpRight size={14} aria-hidden="true" /></Link>
      <button
        ref={toggle}
        className="legacy-menu-toggle"
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-controls="legacy-navigation"
        aria-expanded={open}
        onClick={() => setOpen((expanded) => !expanded)}
      >
        <svg width="18" height="16" viewBox="0 0 18 16" aria-hidden="true" fill="currentColor">
          {open ? (
            <>
              <rect x=".5" y="6.45" width="17" height="3.1" rx=".7" transform="rotate(45 9 8)" />
              <rect x=".5" y="6.45" width="17" height="3.1" rx=".7" transform="rotate(-45 9 8)" />
            </>
          ) : (
            <>
              <rect y=".5" width="18" height="3" rx=".75" />
              <rect y="6.5" width="18" height="3" rx=".75" />
              <rect y="12.5" width="18" height="3" rx=".75" />
            </>
          )}
        </svg>
      </button>
      <nav id="legacy-navigation" aria-label="Primary" className="legacy-links">
        <NavLink to="/about" onClick={closeOnNavigate}>About</NavLink>
        <a href="/images/graciasc.pdf" download onClick={closeOnNavigate}>Resume</a>
        <a className="legacy-social" href="https://github.com/graciasc" target="_blank" rel="noreferrer" aria-label="GitHub">
          <svg width="30" height="32" viewBox="0 0 1664 1792" fill="currentColor" aria-hidden="true">
            <path d="M640 1216q0 40-12.5 82t-43 76-72.5 34-72.5-34-43-76-12.5-82 12.5-82 43-76 72.5-34 72.5 34 43 76 12.5 82zM1280 1216q0 40-12.5 82t-43 76-72.5 34-72.5-34-43-76-12.5-82 12.5-82 43-76 72.5-34 72.5 34 43 76 12.5 82zM1440 1216q0-120-69-204t-187-84q-41 0-195 21-71 11-157 11t-157-11q-152-21-195-21-118 0-187 84t-69 204q0 88 32 153.5t81 103 122 60 140.5 29.5 149.5 7h168q82 0 149-7t140-29.5 122-60 81-103 32-153.5zM1664 1040q0 207-61 331-38 77-105.5 133t-141 86-170 47.5-171.5 22-167 4.5q-78 0-142-3t-147.5-12.5-152.5-30-137-51.5-121-81-86-115q-62-123-62-331 0-237 136-396-27-82-27-170 0-116 51-218 108 0 190 39.5t189 123.5q147-35 309-35 148 0 280 32 105-82 187-121t189-39q51 102 51 218 0 87-27 168 136 160 136 398z" />
          </svg>
        </a>
        <a className="legacy-social legacy-linkedin" href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <svg width="27" height="32" viewBox="0 0 1536 1792" fill="currentColor" aria-hidden="true">
            <path d="M237 1414h231v-694h-231zM483 506q-1-52-36-86t-93-34-94.5 34-36.5 86q0 51 35.5 85.5t92.5 34.5h2q59 0 94.5-34.5t35.5-85.5zM1068 1414h231v-398q0-154-73-233t-193-79q-136 0-209 117v-101h-231q3 66 0 694h231v-388q0-38 7-56 15-35 45-59.5t74-24.5q116 0 116 157zM1536 416v960q0 119-84.5 203.5t-203.5 84.5h-960q-119 0-203.5-84.5t-84.5-203.5v-960q0-119 84.5-203.5t203.5-84.5h960q119 0 203.5 84.5t84.5 203.5z" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
