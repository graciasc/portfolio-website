import { pageMeta } from "~/lib/metadata";

const skills = ["REACT", "JAVA", "JS", "CSS", "C++", "NODEJS", "SWIFT", "C", "C#"];

export function meta() {
  return pageMeta({ title: "Gracias's Portfolio", description: "Learn about Gracias Claude’s career as a software engineer.", path: "/about" });
}

export default function LegacyAbout() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-about">
      <div className="legacy-about-intro">
        <div className="legacy-portrait-frame">
          <img className="legacy-portrait" src="/images/gracias.jpg" alt="Gracias Claude" width={5760} height={3840} />
        </div>
        <div className="legacy-about-copy">
          <h1>Hello World!</h1>
          <p>I have a desire to excel and continuously improve in my work. Learn more about my journey below.</p>
        </div>
      </div>
      <section className="legacy-career" aria-labelledby="legacy-career-title">
        <div className="legacy-career-copy">
          <h2 id="legacy-career-title">My Career<br /> So Far!</h2>
          <p>Always up for a challenge, I have worked for start-ups at the same time doing University. Currently, I work as a Software Engineer for a widely innovative a fin-tech company.</p>
        </div>
        <ul className="legacy-skills" role="list" aria-label="Tools I’ve worked with">
          {skills.map((skill) => <li key={skill}>{skill}</li>)}
        </ul>
      </section>
    </main>
  );
}
