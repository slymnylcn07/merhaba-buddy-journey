import { useId, useState } from "react";
import "./WinterWorksheet.css";

type Kind = "diary" | "visit" | "map";
type Mark = { view: number; x: number; y: number };
const visit = ["Which knee and where?", "Which part of the task?", "When did it start?", "What changed afterward?", "What would you like to ask?"];
const views = ["Front", "Side", "Back"];
export function WinterWorksheet({ kind }: { kind: Kind }) {
  const id = useId();
  const [marks, setMarks] = useState<Mark[]>([]);
  const fields = kind === "diary" ? Array.from({length: 7}, (_, i) => "Day " + (i + 1)) : kind === "visit" ? visit : ["Side (left or right), location and activity"];
  function printSheet() { window.print(); }
  return <section className="winter-sheet" data-clarity-mask="true" aria-labelledby={id}><h2 id={id}>{kind === "diary" ? "My seven-day knee diary" : kind === "map" ? "My knee location map" : "My appointment notes"}</h2>
    <p className="sheet-instructions">Type or print a blank sheet. Entries stay on this page and clear when you leave. Use Print to keep a paper or PDF copy.</p>
    {kind === "diary" && <p>For each day: activity and duration / what changed during it / function later or the next morning.</p>}
    {kind === "map" && <><p>Tap a diagram to mark it, or describe the location in the box below. These outlines are schematic and not to scale.</p>
      <div className="sheet-maps">{views.map((v,i)=><figure key={v}><svg viewBox="0 0 100 150" role="img" aria-label={v+" knee outline"} onClick={ev=>{
        const svg=ev.currentTarget, matrix=svg.getScreenCTM(); if(!matrix) return;
        const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix.inverse());
        setMarks(m=>[...m,{view:i,x:p.x,y:p.y}]);
      }}><path d={i===1?"M35 6 Q39 40 31 64 Q19 77 31 88 Q38 97 33 143 M66 6 Q62 45 56 66 Q53 79 61 94 Q67 112 57 143":"M27 6 Q32 43 29 66 Q22 78 29 89 Q35 106 35 143 M74 6 Q69 45 72 66 Q78 79 71 91 Q65 110 63 143"} fill="none" stroke="#536878" strokeWidth="2"/>
      {i===0?<ellipse cx="50" cy="74" rx="12" ry="15" fill="none" stroke="#98a5aa"/>:i===2?<path d="M32 76 Q50 82 69 75" fill="none" stroke="#98a5aa"/>:null}
      {marks.filter(m=>m.view===i).map((m,j)=><circle key={j} cx={m.x} cy={m.y} r="3.5" fill="#97431e"/>)}</svg><figcaption>{v}</figcaption></figure>)}</div>
      <button className="sheet-action" type="button" disabled={!marks.length} onClick={()=>setMarks(m=>m.slice(0,-1))}>Undo last mark</button></>}
    {fields.map(label=><label key={label}>{label}<textarea rows={2} /></label>)}
    <button type="button" className="sheet-action" onClick={printSheet}>Print worksheet / save PDF</button>
  </section>;
}
