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
        <img src="/images/legacy-project-cover.jpg" alt="" width={1280} height={720} />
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
          Connect with me{" "}
          <svg width="16" height="16" viewBox="0 0 1792 1792" fill="currentColor" aria-hidden="true">
            <path d="M1728 893q0 14-10 24l-384 354q-16 14-35 6-19-9-19-29v-224h-1248q-14 0-23-9t-9-23v-192q0-14 9-23t23-9h1248v-224q0-21 19-29t35 5l384 350q10 10 10 23z" />
          </svg>
        </a>
      </div>
      <a className="legacy-jump" href="#legacy-projects" aria-label="Skip to projects">
        <svg width="21" height="32" viewBox="0 0 1152 1792" fill="currentColor" aria-hidden="true">
          <path transform="translate(0 1536) scale(1 -1)" d="M1075 672q0-13-10-23l-466-466q-10-10-23-10t-23 10l-466 466q-10 10-10 23t10 23l50 50q10 10 23 10t23-10l393-393 393 393q10 10 23 10t23-10l50-50q10-10 10-23zM1075 1056q0-13-10-23l-466-466q-10-10-23-10t-23 10l-466 466q-10 10-10 23t10 23l50 50q10 10 23 10t23-10l393-393 393 393q10 10 23 10t23-10l50-50q10-10 10-23z" />
        </svg>
      </a>
      <hr className="legacy-divider" />
      <section id="legacy-projects" className="legacy-projects" tabIndex={-1} aria-label="Projects">
        <ComingSoonProject />
        <ComingSoonProject />
      </section>
    </main>
  );
}
