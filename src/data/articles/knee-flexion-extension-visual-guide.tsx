import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-knee-flexion-range.jpg";
import photo0 from "@/assets/article-knee-bending-motion.jpg";
import photo1 from "@/assets/article-photos/winter-details/knee-flexion-extension-visual-guide.webp";
import photo2 from "@/assets/article-section-knee-bending.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-flexion-extension-visual-guide",
  title: "Knee Flexion and Extension Explained: A Visual Range-of-Motion Guide",
  metaTitle: "Knee Flexion and Extension: A Visual Motion Guide",
  metaDescription: "Understand knee flexion, extension, active motion and neutral position. Compare progress notes without forcing a range-of-motion target.",
  intro: "In a side view, the thigh and lower leg move closer during flexion.",
  quickAnswer: "Flexion is bending the knee; extension is straightening it. A note about lacking extension does not mean the knee cannot bend. Write the direction, starting position and whether you moved the leg yourself.",
  seoTags: "knee flexion vs extension, active vs passive knee motion",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can two people with different measurements both function well?", answer: "Yes. A single angle does not capture strength, comfort, task demands or the person's plan." },
    { question: "Does “extension” mean pointing the toes or straightening the knee?", answer: "Straightening the knee. Pointing the toes happens at the ankle. In a chair, the knee-angle change as your lower leg moves toward straight is extension; bending it back toward the chair is flexion." },
    { question: "Why is a measurement from a photograph different from one taken in the clinic?", answer: "Camera angle, hip position, the landmarks used and whether you moved actively or someone assisted can all change the reading. Ask how the clinic measured it and use the same method for follow-up rather than comparing unlike numbers." },
    { question: "If I can straighten my leg lying down but not against gravity, which should I record?", answer: "Record both situations in plain language rather than averaging them. Position and assistance change what is being observed. If loss of active straightening is new after an injury, seek assessment rather than continuing a home range test." },
  ],
  sources: [{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"}],
  content: <>
<section><h2>Read a side view</h2>
<p>During extension they approach a straighter line. In common clinical notation a straight knee is near zero degrees of flexion. It is not recorded as 180 degrees simply because the segments look like a straight line on paper. A clinician can explain how their chart records movement beyond neutral.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Side illustration of knee bending" /></figure></section>
<section><h2>Active and passive are different observations</h2>
<p>Straightening the leg using its own muscles is active movement. Movement assisted by an examiner is a different measure. Do not force the knee with a towel or another person's weight to reproduce a clinic result. A number from a photo of a seated knee should not be compared directly with a measured lying-down examination.</p>
<ArticleTable caption="Knee Flexion and Extension: A Visual Motion Guide"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Flexion</th><td>Heel moves toward the back of the thigh.</td></tr><tr><th scope="row">Extension</th><td>The leg moves toward straight.</td></tr><tr><th scope="row">Active motion</th><td>The person produces the movement without external force.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Side views of the knee bending and straightening while seated" /></figure></section>
<section><h2>Make progress notes comparable</h2>
<p>Write down whether the person was seated or lying, which leg was measured, and who did the measuring. For example, cannot fully straighten when seated says more than movement bad. A restriction after surgery may be deliberate. Follow the named procedure and treating team rather than aiming for a generic internet milestone.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Illustration of the knee moving into flexion" /></figure></section>

<p>Related reading: <Link to="/guides/knee-mobility-after-50">Knee mobility after 50</Link>. For a closer look, see <Link to="/guides/five-times-vs-thirty-second-chair-stand">Five Times Sit-to-Stand vs the 30-Second Chair Stand</Link>.</p>
</> }};
