import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-01.webp";
import photo0 from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-01.webp";
import photo1 from "@/assets/article-photos/winter-details/five-times-vs-thirty-second-chair-stand.webp";
import photo2 from "@/assets/article-photos/further-15/thirty-second-chair-stand-test-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "five-times-vs-thirty-second-chair-stand",
  title: "Five Times Sit-to-Stand vs the 30-Second Chair Stand: What Is the Difference?",
  metaTitle: "Five Times Sit-to-Stand vs the 30-Second Chair Stand",
  metaDescription: "Compare the five-times sit-to-stand and 30-second chair stand protocols. Understand the difference between elapsed time and repetition count.",
  intro: "For five times sit-to-stand the participant completes a specified series of rises according to the chosen protocol.",
  quickAnswer: "One test fixes the repetitions and measures time. The other fixes the time and counts completed stands. A five-times time in seconds and a 30-second count are different outcomes, not two versions of the same score.",
  seoTags: "five times sit to stand vs 30 second chair stand",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I double a 15-second count?", answer: "No. It is not the standardized 30-second result. Fatigue, pacing and completion rules make that shortcut misleading." },
    { question: "My therapist recorded seconds, but my home sheet asks for a count. Are those comparable?", answer: "They are different outcomes. In a five-times test you time a set number of rises; in a 30-second test you count rises during a fixed period. Record the test name and units, then compare results within that protocol rather than converting between them." },
    { question: "Can I use my arms and still compare my count with the CDC chart?", answer: "No. In the CDC 30-second protocol, needing the arms is a reason to stop and score according to its instructions. Using armrests for everyday transfers is a separate practical choice; it does not create a comparable standardized test result." },
    { question: "Can I use my low couch for a repeat test next month?", answer: "A couch and a firm test chair are not interchangeable. Seat height, softness and arm support change the task. Use the same specified setup for a comparable result, or label the couch attempt as a separate functional observation." },
  ],
  sources: [{"title":"Five Times Sit to Stand Test","publisher":"Shirley Ryan AbilityLab","url":"https://www.sralab.org/rehabilitation-measures/five-times-sit-stand-test"},{"title":"30-second chair stand protocol","publisher":"CDC STEADI","url":"https://stacks.cdc.gov/view/cdc/157303"}],
  content: <>
<section><h2>The stopwatch answers different questions</h2>
<p>For the CDC 30-second chair stand the assessor counts qualifying stands in a fixed window using its published rules. Follow the exact starting, finishing and partial-repetition instructions for that protocol. Do not invent a conversion from seconds to repetitions.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Older adult seated on a firm armless chair with arms crossed while a clinician supervises" /></figure></section>
<section><h2>Why the furniture matters</h2>
<p>Seat height, arm use, footwear, pacing instructions and the endpoint of timing can change results. Even two five-repetition tests can differ if one times the final stand and the other includes sitting. Record the protocol alongside the result. If armrests were needed for safety, that observation matters; it does not become a standard result simply because someone started a stopwatch.</p>
<ArticleTable caption="Five Times Sit-to-Stand vs the 30-Second Chair Stand"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Five times</th><td>Time a specified series using one protocol.</td></tr><tr><th scope="row">Thirty seconds</th><td>Count qualifying stands in a fixed interval.</td></tr><tr><th scope="row">Interpretation</th><td>Check chair, instructions, assistance and population.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Stopwatch on a straight-backed armless chair set against a wall" /></figure></section>
<section><h2>What to compare over time</h2>
<p>Bring dated results from the same setup to the clinician interpreting them. A change in chair or use of hands can be a useful functional observation without being a valid comparison to a published threshold. A person with falls, dizziness or difficulty rising should not run either test alone to establish a score.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Stopwatch and recording sheet beside a firm armless chair in a clinical assessment space" /></figure></section>

<section><h2>Two scores that look better for different reasons</h2>
<p>Suppose one person reports fourteen stands in a 30-second assessment last year, and this year hands you a five-times result written as twelve seconds. Neither number is a personal best over the other because the task and units changed. Another person takes the same five-times test twice, but uses armrests on the faster day. That may be encouraging progress toward independent everyday transfers, yet the faster time is not directly interchangeable with the hands-free protocol. Write down the adaptation instead of hiding it.</p>
<p>If the clinician recommends monitoring at home, ask them to demonstrate precisely where timing begins and ends, which chair to use, when to stop, and whether supervision is needed. Record an incomplete attempt as instructed; do not enter a value of zero seconds for a task that could not be finished. Zero seconds would describe instantaneous completion, the opposite of what happened.</p>
</section>
<p>Related reading: <Link to="/guides/thirty-second-chair-stand-test">Thirty second chair stand test</Link>. For a closer look, see <Link to="/guides/chair-height-easier-sit-to-stand">Choosing a Chair for Easier Sit-to-Stand</Link>.</p>
</> }};
