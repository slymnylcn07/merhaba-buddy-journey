import { useId, useState } from "react";
import "./WinterWorksheet.css";

type Kind = "diary" | "map";
type Mark = { view: number; x: number; y: number };
const visit = ["Which knee and where?", "Which everyday task changed?", "When did it start or change?", "What happened later or the next morning?", "My main question for the appointment"];
const prompts = ["Activity and time", "During the task", "Later or next morning"];
function Entry({label}: {label:string}) {
  const [value,setValue] = useState("");
  return <label>{label}<textarea rows={2} autoComplete="off" value={value} onChange={e=>setValue(e.target.value)} /><span className="sheet-print-value" aria-hidden="true">{value || "\u00a0"}</span></label>;
}
const views = ["Front", "Side", "Back"];
export function WinterWorksheet({ kind }: { kind: Kind }) {
  const id = useId();
  const [marks, setMarks] = useState<Mark[]>([]);
  function printSheet() { window.print(); }
  return <section className="winter-sheet" data-clarity-mask="true" aria-labelledby={id}>
    <div className="sheet-kicker">FlexiKnee · printable worksheet</div>
    <h2 id={id}>{kind === "diary" ? "My seven-day knee diary" : "My knee location map"}</h2>
    <p className="sheet-instructions">Fill in only what you remember, or print a blank copy. Entries are not saved here. Use Print to keep your own copy.</p>
    <button type="button" className="sheet-action" onClick={printSheet}>Print worksheet / save PDF</button>
    {kind === "diary" && <><div className="sheet-days">{Array.from({length:7},(_,i)=><fieldset className="sheet-day" key={i}><legend>Day {i+1}</legend><div className="sheet-grid">{prompts.map(label=><Entry key={label} label={label}/>)}</div></fieldset>)}</div>
    <div className="sheet-visit"><div className="sheet-kicker">Bring to your appointment</div><h3>My appointment notes</h3><p>Choose one entry that captures what changed. Leave room for the question you most want answered.</p>{visit.map(label=><Entry key={label} label={label}/>)}</div></>}
    {kind === "map" && <><p>Tap a diagram to mark it, or describe the location in the box below. These outlines are schematic and not to scale.</p>
      <div className="sheet-maps">{views.map((v,i)=><figure key={v}><svg viewBox="0 0 100 150" role="img" aria-label={v+" knee outline"} onClick={ev=>{
        const svg=ev.currentTarget, matrix=svg.getScreenCTM(); if(!matrix) return;
        const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(matrix.inverse());
        setMarks(m=>[...m,{view:i,x:p.x,y:p.y}]);
      }}><path d={i===1?"M35 6 Q39 40 31 64 Q19 77 31 88 Q38 97 33 143 M66 6 Q62 45 56 66 Q53 79 61 94 Q67 112 57 143":"M27 6 Q32 43 29 66 Q22 78 29 89 Q35 106 35 143 M74 6 Q69 45 72 66 Q78 79 71 91 Q65 110 63 143"} fill="none" stroke="#536878" strokeWidth="2"/>
      {i===0?<ellipse cx="50" cy="74" rx="12" ry="15" fill="none" stroke="#98a5aa"/>:i===2?<path d="M32 76 Q50 82 69 75" fill="none" stroke="#98a5aa"/>:null}
      {marks.filter(m=>m.view===i).map((m,j)=><circle key={j} cx={m.x} cy={m.y} r="3.5" fill="#97431e"/>)}</svg><figcaption>{v}</figcaption></figure>)}</div>
      <button className="sheet-action" type="button" disabled={!marks.length} onClick={()=>setMarks(m=>m.slice(0,-1))}>Undo last mark</button></>}
    {kind === "map" && <Entry label="Which knee? Describe the location and activity."/>}
  </section>;
}
