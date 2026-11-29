const sourceDocuments = new Map();

export function selectedReferencePdf(sourceFile) {
  return sourceDocuments.get(sourceFile.sha256);
}

export async function selectReferencePdf(file, sourceFile) {
  const bytes = await file.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const fingerprint = Array.from(digest, byte => byte.toString(16).padStart(2, "0")).join("");
  if (fingerprint !== sourceFile.sha256) {
    throw new Error("Choose the original course PDF above so the page numbers match.");
  }
  const { PDFDocument } = await import("pdf-lib");
  const document = await PDFDocument.load(bytes);
  sourceDocuments.set(sourceFile.sha256, document);
  return document;
}

export async function extractReferencePdf(document, page) {
  const { PDFDocument } = await import("pdf-lib");
  const output = await PDFDocument.create();
  output.setTitle(`${page.document} · ${page.locator}`);
  const [selected] = await output.copyPages(document, [page.pdfPage - 1]);
  output.addPage(selected);
  return output.save();
}
