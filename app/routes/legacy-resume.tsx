import { pageMeta } from "~/lib/metadata";

export function meta() {
  return pageMeta({ title: "Gracias's Portfolio", description: "Download Gracias Claude’s software engineering resume.", path: "/resume" });
}

export default function LegacyResume() {
  return (
    <main id="main-content" tabIndex={-1} className="legacy-resume">
      <h1>Resume page</h1>
      <a href="/images/graciasc.pdf">Open resume PDF</a>
    </main>
  );
}
