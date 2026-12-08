import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-02.webp";
import photo0 from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-01.webp";
import photo1 from "@/assets/article-photos/winter-details/chair-height-easier-sit-to-stand.webp";
import photo2 from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "chair-height-easier-sit-to-stand",
  title: "How to Choose a Chair for Easier Sit-to-Stand: Height, Depth and Armrests",
  metaTitle: "Choosing a Chair for Easier Sit-to-Stand",
  metaDescription: "Measure usable seat height, cushion depth and armrest stability when choosing a chair that is easier to stand up from and sit down in.",
  intro: "A soft cushion sinks as you sit.",
  quickAnswer: "Choose a stable seat that lets your feet rest securely and lets you reach the front without a struggle. Height alone is not enough: a high deep sofa can be just as awkward as a low firm chair.",
  seoTags: "best chair height to stand up, seat depth armrests",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Should I buy the tallest chair?", answer: "No. A seat that is too high can leave the feet unsupported and make getting on or off less secure." },
    { question: "Should I measure my empty chair or the seat while someone is sitting on it?", answer: "Note both if the cushion compresses noticeably. A soft chair may look tall from the floor but leave your hips much lower once you sit. Compare it with a chair you already get out of comfortably, using the same footwear." },
    { question: "Can I add loose cushions to make a low sofa easier to leave?", answer: "A loose stack can shift or leave too little seat depth. Check whether your feet still rest securely on the floor and whether you can reach reliable support. Ask an occupational therapist about stable modifications if everyday transfers are difficult." },
  ],
  sources: [{"title":"Furniture height request form","publisher":"Worcestershire Acute Hospitals NHS Trust","url":"https://www.worcsacute.nhs.uk/leaflets/furniture-height-request-form/"},{"title":"Falls: staying safe at home","publisher":"Guy's and St Thomas' NHS","url":"https://www.guysandstthomas.nhs.uk/health-information/falls/staying-safe-home"}],
  content: <>
<section><h2>Measure the chair under load</h2>
<p>Note the usable height with weight on it and the distance from the back support to the front edge. Compare these with a chair you already get out of comfortably. A seat can be so deep that you must shuffle forward several times before your feet are in a useful position.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Older adult seated on a firm armless chair with arms crossed while a clinician supervises" /></figure></section>
<section><h2>Check the armrests as supports</h2>
<p>Stable armrests should be reachable without leaning far to the side. A rocking recliner or rolling office chair can move just as you push. Do not test transfers on furniture that can tip. If one hand is painful or weak, mention that during a seating assessment; a solution requiring two strong hands may not help.</p>
<ArticleTable caption="Choosing a Chair for Easier Sit-to-Stand"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Height</th><td>Check both feet can rest securely.</td></tr><tr><th scope="row">Depth</th><td>Can you reach a useful starting position?</td></tr><tr><th scope="row">Armrests</th><td>Check reach and stability before loading them.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Comparing seated hip and knee position on a soft sofa and a firm chair" /></figure></section>
<section><h2>What not to put under the chair</h2>
<p>Loose cushions and improvised blocks can slide or destabilize the seat. Ask an occupational therapist about compatible risers if needed, including the chair's legs and load rating. The goal is easier sitting down as well as standing up, not raising the seat until the feet dangle.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Stopwatch and recording sheet beside a firm armless chair in a clinical assessment space" /></figure></section>

<p>Related reading: <Link to="/guides/thirty-second-chair-stand-test">Thirty second chair stand test</Link>. For a closer look, see <Link to="/guides/car-entry-exit-stiff-knees">Getting In and Out of a Car With Stiff Knees</Link>.</p>
</> }};
