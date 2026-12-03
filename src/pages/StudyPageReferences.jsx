import { useState } from "react";
import { ExternalLink, FileText } from "lucide-react";
import { DiagramDialog } from "./QuestionDiagram";

export default function StudyPageReferences({ pages }) {
  const [selectedPage, setSelectedPage] = useState(null);
  if (!pages?.length) return null;
  return <><ul className="study-page-references" aria-label="Source pages">
    {pages.map(page => <li key={page.href ?? `${page.preview.src}:${page.topic}`}>
      <div className="study-page-reference-copy">
        <strong>{page.topic}</strong>
        <span>{page.document} · {page.locator}</span>
        {page.pdfLabel && <span>{page.pdfLabel} in the full package</span>}
        {page.excerpt && <blockquote className="study-page-reference-excerpt">“{page.excerpt}”</blockquote>}
        {page.findText && <span>In the Boeing PDF, search for “{page.findText}” and check the printed page.</span>}
      </div>
      {page.preview ? <button type="button" className="study-primary" aria-haspopup="dialog" aria-label={`${page.linkLabel} · ${page.topic}`} onClick={() => setSelectedPage(page)}>
        {page.linkLabel} <FileText size={15} aria-hidden="true" />
      </button> : <a href={page.href} target="_blank" rel="noreferrer" aria-label={`${page.linkLabel} · ${page.topic} (new tab)`}>
        {page.linkLabel} <ExternalLink size={15} aria-hidden="true" />
      </a>}
    </li>)}
  </ul>{selectedPage && <DiagramDialog diagram={selectedPage.preview} title={selectedPage.topic}
    description={[selectedPage.document, selectedPage.locator, selectedPage.pdfLabel].filter(Boolean).join(" · ")}
    closeLabel="Close page lookup" onClose={() => setSelectedPage(null)} />}</>;
}
