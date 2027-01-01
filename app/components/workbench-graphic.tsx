import { Code, GitBranch } from "lucide-react";

const source = [
  <span className="editor-comment">{"// Small tools for real life."}</span>,
  <><b>export const</b>{" workbench = {"}</>,
  <>  author: <em>"Gracias Claude"</em>,</>,
  <>  basedIn: <em>"Utah"</em>,</>,
  <>  approach: [<em>"design"</em>, <em>"build"</em>, <em>"refine"</em>],</>,
  <>{"} "}<b>as const</b>;</>,
];

export function WorkbenchGraphic() {
  return (
    <figure className="workbench" aria-labelledby="workbench-caption">
      <figcaption className="workbench-caption eyebrow" id="workbench-caption">
        <span><span className="workbench-index">FIG. 01</span> / The workbench</span>
        <span aria-hidden="true">40.76° N</span>
      </figcaption>
      <div className="workbench-stage" data-workbench-stage>
        <div className="workbench-tilt" data-workbench-tilt>
          <div className="workbench-editor" data-workbench-editor>
            <div className="editor-chrome">
              <span className="editor-dots" aria-hidden="true"><i /><i /><i /></span>
              <span className="editor-file"><Code size={15} aria-hidden="true" /> <span>workbench.ts</span></span>
              <span aria-hidden="true">TS</span>
            </div>
            <pre className="editor-source"><code>{source.map((line, index) => (
              <span className="editor-line" key={index} data-code-line>
                <span className="editor-line-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{line}</span>
                {index < source.length - 1 ? "\n" : null}
              </span>
            ))}</code></pre>
            <div className="editor-status" aria-hidden="true">
              <span><GitBranch size={13} /> main</span>
              <span className="editor-encoding">TypeScript <i /> <span>UTF-8</span></span>
            </div>
            <div className="editor-scan" data-workbench-scan aria-hidden="true" />
          </div>
        </div>
        <div className="workbench-stamp" data-workbench-stamp aria-hidden="true">
          <svg viewBox="0 0 48 48" width="38" height="38" fill="none">
            <circle cx="24" cy="24" r="19" stroke="currentColor" strokeDasharray="1.4 3.4" />
            <ellipse cx="24" cy="24" rx="21" ry="8" transform="rotate(-39 24 24)" stroke="currentColor" />
            <ellipse cx="24" cy="24" rx="19" ry="7" transform="rotate(39 24 24)" stroke="currentColor" />
            <path d="m18 24 6-6 6 6-6 6z" fill="currentColor" />
            <circle cx="35.8" cy="11.6" r="2.65" fill="var(--pastel-orange)" />
          </svg>
          <span>BUILT IN UTAH<span className="stamp-signature">/ GC</span></span>
        </div>
      </div>
    </figure>
  );
}
