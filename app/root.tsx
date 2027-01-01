import { ArrowLeft } from "lucide-react";
import { ThemeProvider } from "next-themes";
import { useEffect, useRef, type ReactNode } from "react";
import { isRouteErrorResponse, Link, Links, matchRoutes, Meta, Outlet, Scripts, ScrollRestoration, useLocation, useNavigationType } from "react-router";
import { Footer } from "./components/Footer";
import { LegacyNav } from "./components/legacy-nav";
import { Nav } from "./components/Nav";
import { Button } from "./components/ui/button";
import type { Route } from "./+types/root";
import "@fontsource-variable/azeret-mono";
import "@fontsource-variable/space-grotesk";
import "./app.css";
import "./legacy.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
];

const versionRoutes = [{ path: "/v2/*" }];

function useNavigationFocus() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const previousLocation = useRef(location);

  useEffect(() => {
    const previous = previousLocation.current;
    previousLocation.current = location;
    if (previous.key === location.key) return;

    if (navigationType === "POP") {
      const origin = previous.state?.projectOrigin;
      if (origin?.key === location.key) {
        document.getElementById(origin.id)?.focus({ preventScroll: true });
      }
      return;
    }

    const target = location.hash === "#work" ? "work" : "main-content";
    document.getElementById(target)?.focus({ preventScroll: true });
  }, [location, navigationType]);
}

export function Layout({ children }: { children: ReactNode }) {
  const redesigned = matchRoutes(versionRoutes, useLocation().pathname) !== null;
  useNavigationFocus();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {!redesigned ? <meta name="theme-color" content="#ffffff" /> : null}
        <Meta />
        <Links />
      </head>
      <body className={redesigned ? "v2-site" : "legacy-site"}>
        <ThemeProvider attribute="data-portfolio-theme" storageKey="portfolio-theme" enableColorScheme={false}>
          <a className="skip-link" href="#main-content">Skip to content</a>
          {redesigned ? <Nav /> : <LegacyNav />}
          {children}
          {redesigned ? <Footer /> : <footer className="legacy-footer">Made by <span>Gracias</span></footer>}
        </ThemeProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const home = matchRoutes(versionRoutes, useLocation().pathname) ? "/v2" : "/";

  return (
    <main id="main-content" tabIndex={-1} className="shell inner-page">
      <title>{notFound ? "Page not found | Gracias Claude" : "Error | Gracias Claude"}</title>
      <p className="eyebrow section-kicker">{notFound ? "404 / Lost signal" : "Unexpected error"}</p>
      <h1>{notFound ? "Page not found." : "Something went wrong."}</h1>
      <p className="page-lede">{notFound ? "That address doesn’t lead to a page on this site." : "You can return home and try again."}</p>
      <div className="button-row"><Button asChild><Link to={home}><ArrowLeft size={17} aria-hidden="true" /> Back to home</Link></Button></div>
    </main>
  );
}
