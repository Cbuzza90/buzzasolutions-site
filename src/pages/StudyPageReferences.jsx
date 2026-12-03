import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ExternalLink, FileText, X } from "lucide-react";
import { extractReferencePdf, selectedReferencePdf, selectReferencePdf } from "../data/deviceReferencePdf.js";

function DevicePdfDialog({ page, onClose }) {
  const dialogRef = useRef(null);
  const currentRequest = useRef(null);
  const pageUrl = useRef(null);
  const headingId = useId();
  const inputId = useId();
  const [initialFile] = useState(() => selectedReferencePdf(page.sourceFile));
  const [status, setStatus] = useState(() => ({ kind: initialFile ? "loading" : "select" }));
  const preparePage = useCallback(async (document, request) => {
    const bytes = await extractReferencePdf(document, page);
    if (request.signal.aborted) return;
    pageUrl.current = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    setStatus({ kind: "ready", href: pageUrl.current });
  }, [page]);

  useEffect(() => {
    const dialog = dialogRef.current;
    const request = new AbortController();
    currentRequest.current = request;
    dialog.showModal();
    if (initialFile) {
      preparePage(initialFile, request).catch(() => {
        if (!request.signal.aborted) setStatus({ kind: "select", error: "This page could not open. Choose the course PDF again." });
      });
    }
    return () => {
      request.abort();
      dialog.close();
      if (pageUrl.current) URL.revokeObjectURL(pageUrl.current);
    };
  }, [initialFile, preparePage]);

  async function onFileChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const request = currentRequest.current;
    setStatus({ kind: "loading" });
    try {
      const document = await selectReferencePdf(file, page.sourceFile);
      if (!request.signal.aborted) await preparePage(document, request);
    } catch (error) {
      if (request.signal.aborted) return;
      setStatus({ kind: "select", error: error.message || "The PDF could not be read. Try selecting it again." });
    }
  }

  return <dialog className="study-answer-dialog study-device-pdf-dialog" ref={dialogRef} aria-labelledby={headingId}
    onCancel={event => { event.stopPropagation(); event.preventDefault(); onClose(); }}
    onClose={event => event.stopPropagation()}>
    <div className="study-answer-dialog-content">
      <h2 id={headingId}>{page.topic}</h2>
      <p>{page.document} · {page.locator}</p>
      {status.kind === "select" && <>
        <p>Select <strong>{page.sourceFile.filename}</strong> from your device. The file is read in this tab.</p>
        {status.error && <p className="study-resistor-error" role="alert">{status.error}</p>}
        <label className="study-device-pdf-select" htmlFor={inputId}>Course PDF</label>
        <input className="study-device-pdf-input" id={inputId} type="file" accept="application/pdf,.pdf" onChange={onFileChange} />
      </>}
      {status.kind === "loading" && <p role="status">Preparing the page…</p>}
      {status.kind === "ready" && <a className="study-primary" href={status.href} target="_blank" rel="noreferrer"><ExternalLink size={16} aria-hidden="true" /> View PDF page</a>}
    </div>
    <div className="study-answer-dialog-footer"><button className="study-primary" type="button" onClick={onClose}><X size={16} aria-hidden="true" /> Close page lookup</button></div>
  </dialog>;
}

export default function StudyPageReferences({ pages }) {
  const [selectedPage, setSelectedPage] = useState(null);
  if (!pages?.length) return null;
  return <><ul className="study-page-references" aria-label="Source pages">
    {pages.map(page => <li key={page.href ?? `${page.sourceFile.filename}:${page.pdfPage}`}>
      <div className="study-page-reference-copy">
        <strong>{page.topic}</strong>
        <span>{page.document} · {page.locator}</span>
        {page.pdfLabel && <span>{page.pdfLabel} in the full package</span>}
        {page.excerpt && <blockquote className="study-page-reference-excerpt">“{page.excerpt}”</blockquote>}
        {page.findText && <span>In the Boeing PDF, search for “{page.findText}” and check the printed page.</span>}
      </div>
      {page.sourceFile ? <button type="button" className="study-primary" aria-haspopup="dialog" aria-label={`${page.linkLabel} · ${page.topic}`} onClick={() => setSelectedPage(page)}>
        {page.linkLabel} <FileText size={15} aria-hidden="true" />
      </button> : <a href={page.href} target="_blank" rel="noreferrer" aria-label={`${page.linkLabel} · ${page.topic} (new tab)`}>
        {page.linkLabel} <ExternalLink size={15} aria-hidden="true" />
      </a>}
    </li>)}
  </ul>{selectedPage && <DevicePdfDialog page={selectedPage} onClose={() => setSelectedPage(null)} />}</>;
}
