import { ArrowRight } from "lucide-react";
import { pageMeta } from "~/lib/metadata";

export function meta() {
  return pageMeta({ title: "Gracias Claude", description: "Gracias Claude’s software engineering portfolio.", path: "/" });
}

export default function LegacyHome() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-home">
      <p>Hi I am <strong>Gracias Claude</strong></p>
      <h1>I’ll Help You Build Your Dream</h1>
      <p>I’ve been building web apps since 2016 and would <strong>love</strong> to help you build your next big idea!</p>
      <a className="legacy-contact" href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer">Connect with me <ArrowRight size={17} aria-hidden="true" /></a>
    </main>
  );
}
