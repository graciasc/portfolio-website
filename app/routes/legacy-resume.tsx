import { pageMeta } from "~/lib/metadata";

export function meta() {
  return pageMeta({ title: "Resume | Gracias Claude", description: "Download Gracias Claude’s software engineering resume.", path: "/resume" });
}

export default function LegacyResume() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-page">
      <h1>Resume</h1>
      <p><a className="legacy-contact" href="/images/graciasc.pdf" target="_blank" rel="noreferrer">Open resume PDF</a></p>
      <iframe className="resume-frame" src="/images/graciasc.pdf" title="Gracias Claude’s resume" loading="lazy" />
    </main>
  );
}
