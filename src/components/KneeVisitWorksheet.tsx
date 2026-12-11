import { useEffect, useId, useState, type MouseEvent } from "react";
import "./KneeVisitWorksheet.css";

const views = ["Front", "Side", "Back"] as const;
type View = (typeof views)[number];
type Mark = { view: View; x: number; y: number };
const questions = [
  "Which knee and where? You can describe the area instead of marking the map.",
  "Which everyday task changed (for example, stairs, squatting or sitting)?",
  "When did it start, and during which part of the task?",
  "What happened later that day or the next morning?",
  "What is the main question you want answered?",
];

function NoteField({ question }: { question: string }) {
  const [value, setValue] = useState("");
  return <label className="kv-field">{question}
    <textarea rows={2} autoComplete="off" value={value} onChange={e => setValue(e.target.value)} />
    <span className="kv-paper-value" aria-hidden="true">{value || "\u00a0"}</span>
  </label>;
}

export function KneeVisitWorksheet() {
  const title = useId();
  const [marks, setMarks] = useState<Mark[]>([]);
  useEffect(() => {
    const clear = () => { delete document.body.dataset.printKneeMap; };
    window.addEventListener("afterprint", clear);
    return () => { window.removeEventListener("afterprint", clear); clear(); };
  }, []);

  function mark(view: View, event: MouseEvent<SVGSVGElement>) {
    const transform = event.currentTarget.getScreenCTM();
    if (!transform) return;
    const {x, y} = new DOMPoint(event.clientX, event.clientY).matrixTransform(transform.inverse());
    if (x < 0 || x > 100 || y < 0 || y > 150) return;
    setMarks(prev => [...prev, {view, x, y}]);
  }
  function print() {
    document.body.dataset.printKneeMap = "true";
    window.print();
  }
  return <details className="kv-sheet" data-clarity-mask="true">
    <summary>Mark your knee pain map and prepare for an appointment</summary>
    <section className="kv-panel" aria-labelledby={title}>
      <h3 id={title}>My knee location map</h3>
      <p>Tap an outline or describe the area in your own words below. The outlines are for communication, not diagnosis. These notes are not saved here. Print a blank worksheet or keep a copy before you leave.</p>
      <div className="kv-views">{views.map(view => <figure key={view}>
        <svg viewBox="0 0 100 150" aria-label={view + " knee outline"} role="img" onClick={e => mark(view, e)}>
          <path d={view === "Side" ? "M35 6 Q39 40 31 64 Q19 77 31 88 Q38 97 33 143 M66 6 Q62 45 56 66 Q53 79 61 94 Q67 112 57 143" : "M27 6 Q32 43 29 66 Q22 78 29 89 Q35 106 35 143 M74 6 Q69 45 72 66 Q78 79 71 91 Q65 110 63 143"} fill="none" stroke="#536878" strokeWidth="2" />
          {view === "Front" && <ellipse cx="50" cy="74" rx="12" ry="15" fill="none" stroke="#98a5aa" />}
          {view === "Back" && <path d="M32 76 Q50 82 69 75" fill="none" stroke="#98a5aa" />}
          {marks.filter(m => m.view === view).map((m, i) => <circle key={i} cx={m.x} cy={m.y} r="3.5" fill="#97431e" />)}
        </svg><figcaption>{view}</figcaption></figure>)}</div>
      <button type="button" disabled={!marks.length} onClick={() => setMarks(prev => prev.slice(0,-1))}>Undo last mark</button>
      <div className="kv-visit"><h3>My appointment notes</h3>
        {questions.map(question => <NoteField key={question} question={question} />)}
      </div>
      <button type="button" onClick={print}>Print map and notes / save PDF</button>
    </section>
  </details>;
}
