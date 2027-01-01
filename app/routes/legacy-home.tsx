import { ArrowRight, ChevronsDown } from "lucide-react";
import { pageMeta } from "~/lib/metadata";

export function meta() {
  return pageMeta({ title: "Gracias's Portfolio", description: "Gracias Claude’s software engineering portfolio.", path: "/" });
}

function ComingSoonProject() {
  return (
    <article className="legacy-project">
      <div className="legacy-project-copy">
        <h2>Coming Soon!</h2>
        <p>Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s</p>
      </div>
      <div className="legacy-project-art">
        {/* V1 used Spoon Graphics’ thumbnail: https://www.youtube.com/watch?v=nAH-eq7zgKk */}
        <img src="/images/legacy-project-cover.webp" alt="" width={1280} height={720} loading="lazy" />
      </div>
    </article>
  );
}

export default function LegacyHome() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-home">
      <div className="legacy-intro">
        <p>Hi I am <span className="legacy-accent">Gracias Claude</span></p>
        <h1>I'll Help You Build Your Dream</h1>
        <p>
          I've been building Web Apps since 2016 and would <span className="legacy-quote">"</span><span className="legacy-accent">Love</span><span className="legacy-quote">"</span> to help you build your next big idea!
        </p>
        <a className="legacy-contact" href="https://www.linkedin.com/in/gracias-claude/" target="_blank" rel="noreferrer">
          Connect with me <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
      <a className="legacy-jump" href="#legacy-projects" aria-label="Skip to projects">
        <span aria-hidden="true"><ChevronsDown size={32} /></span>
      </a>
      <hr className="legacy-divider" />
      <section id="legacy-projects" className="legacy-projects" tabIndex={-1} aria-label="Projects">
        <ComingSoonProject />
        <ComingSoonProject />
      </section>
    </main>
  );
}
