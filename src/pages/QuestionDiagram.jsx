import { useEffect, useId, useRef, useState } from "react";
import { Expand, X, ZoomIn, ZoomOut, Minimize2 } from "lucide-react";

const zoomLevels = [1, 1.5, 2, 3, 4];

function CroppedImage({ diagram }) {
  const { crop } = diagram;
  return <div className="study-diagram-crop" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}><img src={diagram.src} alt={diagram.alt} style={{ width: `${crop.imageWidth / crop.width * 100}%`, left: `${-crop.x / crop.width * 100}%`, top: `${-crop.y / crop.height * 100}%` }} /></div>;
}

function DiagramImage({ diagram }) {
  if (!diagram.lineBand) return <CroppedImage diagram={diagram} />;
  return <div className="study-line-identification" style={{ aspectRatio: `${diagram.crop.width * 4} / ${diagram.crop.height}` }} role="img" aria-label={diagram.alt}>
    <div className="study-line-colours" aria-hidden="true">{diagram.lineBand.colours.map((colour, index) => <span key={index} style={{ backgroundColor: colour }} />)}</div>
    <div className="study-line-pattern" aria-hidden="true"><CroppedImage diagram={diagram} /></div>
  </div>;
}

export function DiagramDialog({ diagram, title, description, closeLabel, onClose }) {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const titleId = useId();
  const [zoomLevel, setZoomLevel] = useState(0);
  const { crop } = diagram;
  const nativeWidth = diagram.lineBand ? crop.width * 4 : crop.width;
  const zoom = zoomLevels[zoomLevel];

  function fitImage() {
    setZoomLevel(0);
    scrollRef.current?.scrollTo(0, 0);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={dialogRef} className="study-diagram-dialog" aria-labelledby={titleId}
      style={{ "--diagram-aspect": nativeWidth / crop.height, "--diagram-native-width": `${nativeWidth}px` }}
      onCancel={event => { event.stopPropagation(); event.preventDefault(); onClose(); }}
      onClose={event => event.stopPropagation()}>
      <h2 id={titleId}>{title}</h2>
      <p>{description}</p>
      <div className="study-diagram-toolbar">
        <button type="button" className="study-primary" aria-label="Zoom out" title="Zoom out" disabled={zoomLevel === 0} onClick={() => setZoomLevel(zoomLevel - 1)}><ZoomOut size={18} aria-hidden="true" /></button>
        <output aria-label="Diagram zoom">{zoom * 100}%</output>
        <button type="button" className="study-primary" aria-label="Zoom in" title="Zoom in" disabled={zoomLevel === zoomLevels.length - 1} onClick={() => setZoomLevel(zoomLevel + 1)}><ZoomIn size={18} aria-hidden="true" /></button>
        <button type="button" className="study-primary study-diagram-fit" onClick={fitImage}><Minimize2 size={16} aria-hidden="true" /> Fit image</button>
      </div>
      <div ref={scrollRef} className="study-diagram-scroll" role="region" aria-label="Diagram image" tabIndex={zoomLevel > 0 ? 0 : undefined}>
        <div className="study-diagram-enlarged" style={{ "--diagram-zoom": zoom }}><DiagramImage diagram={diagram} /></div>
      </div>
      <div className="study-diagram-footer"><button type="button" className="study-primary" onClick={onClose}><X size={18} /> {closeLabel}</button></div>
    </dialog>;
}

export default function QuestionDiagram({ diagram }) {
  const [expanded, setExpanded] = useState(false);
  const aspect = diagram.crop.width * (diagram.lineBand ? 4 : 1) / diagram.crop.height;
  return <figure className="study-question-diagram" style={{ "--diagram-aspect": aspect }}>
    <button type="button" className="study-diagram-open" aria-label="Enlarge question diagram" aria-haspopup="dialog" aria-expanded={expanded} onClick={() => setExpanded(true)}><DiagramImage diagram={diagram} /><span><Expand size={15} /> Tap to enlarge</span></button>
    {expanded && <DiagramDialog diagram={diagram}
      title={diagram.lineBand ? "Aircraft line marking" : "Question diagram"}
      description={diagram.lineBand ? "Compare the colour and pattern. Zoom and scroll for details." : "Zoom in and scroll to read small labels."}
      closeLabel="Close diagram" onClose={() => setExpanded(false)} />}
  </figure>;
}
