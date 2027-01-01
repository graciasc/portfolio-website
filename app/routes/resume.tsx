import { ArrowUpRight, Download } from "lucide-react";
import { Button } from "~/components/ui/button";
import { pageMeta } from "~/lib/metadata";

const resumeUrl = "/images/graciasc.pdf";

export function meta() {
  return pageMeta({ title: "Resume | Gracias Claude", description: "View or download Gracias Claude’s software engineering resume.", path: "/v2/resume" });
}

export default function Resume() {
  return (
    <main id="main-content" tabIndex={-1} className="shell inner-page resume-page">
      <p className="eyebrow section-kicker">Resume / PDF</p>
      <h1>Resume<span>.</span></h1>
      <p className="page-lede">Read it below or download a copy.</p>
      <div className="button-row">
        <Button asChild><a href={resumeUrl} download="Gracias-Claude-Resume.pdf"><Download size={17} aria-hidden="true" /> Download PDF</a></Button>
        <Button asChild variant="outline"><a href={resumeUrl} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={17} aria-hidden="true" /></a></Button>
      </div>
      <iframe className="resume-frame" src={resumeUrl} title="Gracias Claude’s resume" loading="lazy" />
    </main>
  );
}
