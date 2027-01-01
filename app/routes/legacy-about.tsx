import { pageMeta } from "~/lib/metadata";

const skills = ["React", "Java", "JavaScript", "CSS", "C++", "Node.js", "Swift", "C", "C#"];

export function meta() {
  return pageMeta({ title: "About | Gracias Claude", description: "Learn about Gracias Claude’s career as a software engineer.", path: "/about" });
}

export default function LegacyAbout() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-page">
      <div className="legacy-about">
        <img src="/images/gracias.webp" alt="Gracias Claude" width={960} height={640} />
        <div>
          <h1>Hello World!</h1>
          <p>I have a desire to excel and continuously improve in my work. Learn more about my journey below.</p>
        </div>
      </div>
      <section>
        <h2>My Career So Far!</h2>
        <p>Always up for a challenge, I worked for startups while attending university and went on to build software in fintech.</p>
        <ul className="skill-list" aria-label="Tools I’ve worked with">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </main>
  );
}
