import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { pageMeta } from "~/lib/metadata";
import { usePageMotion } from "~/lib/page-motion";

const skills = ["React", "JavaScript", "CSS", "Node.js", "Java", "Swift", "C", "C++", "C#"];

export function meta() {
  return pageMeta({ title: "About | Gracias Claude", description: "A little about Gracias Claude, a software engineer who has been building web apps since 2016.", path: "/v2/about" });
}

export default function About() {
  const scope = useRef<HTMLElement>(null);
  usePageMotion(scope);

  return (
    <main id="main-content" tabIndex={-1} className="shell inner-page" ref={scope}>
      <div className="about-layout">
        <div>
          <p className="eyebrow section-kicker" data-intro>About / Behind the work</p>
          <h1 data-intro>Hello, I’m Gracias<span>.</span></h1>
          <p className="page-lede" data-intro>I’ve been building web apps since 2016. I got my start working with startups while at university, and went on to build software in fintech.</p>
          <p className="page-lede" data-intro>I’m drawn to projects that make an everyday task simpler, whether that’s comparing mortgages, finding a pickup game, or getting a quote for a repair.</p>
          <div className="button-row">
            <Button asChild><Link to="/v2#work">See the work <ArrowDownRight size={18} aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline"><Link to="/v2/resume">Resume <ArrowUpRight size={17} aria-hidden="true" /></Link></Button>
          </div>
        </div>
        <figure className="portrait" data-intro>
          <img src="/images/gracias.webp" alt="Gracias Claude" width={960} height={640} />
          <figcaption className="eyebrow">Portrait / Gracias Claude</figcaption>
        </figure>
      </div>
      <section className="project-features" aria-labelledby="tools-title">
        <h2 id="tools-title">Tools I’ve worked with</h2>
        <ul className="skill-list">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </section>
    </main>
  );
}
