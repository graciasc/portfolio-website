import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link, NavLink } from "react-router";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "./ui/button";

const desktopMedia = "(min-width: 55rem)";

const pages = [
  { label: "Work", to: "/v2#work" },
  { label: "About", to: "/v2/about" },
  { label: "Resume", to: "/v2/resume" },
  { label: "V1", to: "/" },
] as const;

function PageLink({ page, onSelect }: {
  page: (typeof pages)[number];
  onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const content = <>{page.label}{onSelect ? <ArrowUpRight size={22} aria-hidden="true" /> : null}</>;
  return page.label === "Work"
    ? <Link to={page.to} onClick={onSelect}>{content}</Link>
    : <NavLink to={page.to} onClick={onSelect} end>{content}</NavLink>;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const brand = useRef<HTMLAnchorElement>(null);
  const navigating = useRef(false);

  useEffect(() => {
    const desktop = window.matchMedia(desktopMedia);
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function selectPage(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    navigating.current = true;
    setOpen(false);
  }

  function restoreMenuFocus(event: Event) {
    if (navigating.current) {
      event.preventDefault();
      navigating.current = false;
    } else if (window.matchMedia(desktopMedia).matches) {
      event.preventDefault();
      brand.current?.focus();
    }
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link ref={brand} to="/v2" className="brand" aria-label="Gracias Claude — Portfolio V2 home">
          <span className="brand-mark" aria-hidden="true">gc<span>.</span></span>
          <span className="brand-label">GRACIAS CLAUDE</span>
          <span className="brand-version" aria-hidden="true">V2</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary">
          {pages.map((page) => <PageLink key={page.to} page={page} />)}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <Button asChild variant="outline" className="desktop-contact">
            <a href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></a>
          </Button>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button className="mobile-menu-trigger" variant="outline" size="icon" aria-label="Open navigation"><Menu size={21} aria-hidden="true" /></Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-overlay" />
              <Dialog.Content className="menu-sheet" aria-describedby={undefined} onCloseAutoFocus={restoreMenuFocus}>
                <div className="menu-heading">
                  <Dialog.Title>Navigation</Dialog.Title>
                  <Dialog.Close asChild><Button variant="outline" size="icon" aria-label="Close navigation"><X size={21} aria-hidden="true" /></Button></Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="menu-links">
                  {pages.map((page) => <PageLink key={page.to} page={page} onSelect={selectPage} />)}
                </nav>
                <Button asChild variant="outline">
                  <a href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></a>
                </Button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
