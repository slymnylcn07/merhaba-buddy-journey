import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/wave-3-46-50/spanish-squat-patellar-tendon.webp";
import photo0 from "@/assets/article-photos/wave-3-46-50/spanish-squat-inline-setup.webp";
import photo1 from "@/assets/article-photos/winter-details/wall-sit-vs-spanish-squat.webp";
import photo2 from "@/assets/exercise-wall-sit.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "wall-sit-vs-spanish-squat",
  title: "Wall Sit vs Spanish Squat: Setup, Support and When the Difference Matters",
  metaTitle: "Wall Sit vs Spanish Squat: Two Different Setups",
  metaDescription: "Compare wall sit and Spanish squat setups, support, anchors and exit strategy before replacing a prescribed exercise.",
  intro: "In a wall sit the back has a broad contact surface and the feet meet the floor ahead of it.",
  quickAnswer: "A wall sit supports the back against a wall. A Spanish squat uses a securely anchored strap behind the legs while the person sits back into tension. A similar-looking knee angle does not make them the same exercise.",
  seoTags: "wall sit vs Spanish squat, Spanish squat hold setup",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Are these interchangeable in tendon rehabilitation?", answer: "Not automatically. Check with the professional who selected the exercise before swapping it or changing the load." },
    { question: "Does the strap in a Spanish squat serve the same purpose as the wall in a wall sit?", answer: "No. The wall supports the back; in a Spanish squat the anchored strap provides support behind the knees. That changes how you balance and set up. Do not improvise an anchor from a movable chair or substitute one exercise in a prescribed program without checking." },
    { question: "If I can hold a wall sit longer, does that mean it loads my tendon less?", answer: "Hold time alone cannot tell you that. Knee angle, effort, support and how familiar you are with the position all influence the attempt. For a useful training note, record the setup and later response alongside time." },
  ],
  sources: [{"title":"Pacing for pain management","publisher":"Cambridge University Hospitals","url":"https://www.cuh.nhs.uk/patient-information/pacing-for-pain-management/"},{"title":"Effectiveness of Progressive Tendon-Loading Exercise Therapy in Patients With Patellar Tendinopathy: A Randomised Clinical Trial","publisher":"British Journal of Sports Medicine via PubMed Central","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8070614/"}],
  content: <>
<section><h2>Follow the support</h2>
<p>In a Spanish squat the strap and its anchor must tolerate the intended load. If it slips or the anchor moves, balance changes immediately. A door handle, loose post or furniture is not a substitute for appropriate exercise equipment.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Spanish squat starting setup with the athlete facing a secure knee-height anchor and a broad band placed behind both knees" /></figure></section>
<section><h2>Choose the question before the hold time</h2>
<p>Are you looking for a straightforward wall-based exercise or following a specific tendon loading program? In a prescribed program, the angle, effort, rest and accompanying exercises can matter more than the name. Do not copy an online hold time when the exercise is new or symptoms are changing. There is no requirement to reach a right angle.</p>
<ArticleTable caption="Wall Sit vs Spanish Squat: Two Different Setups"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Wall</th><td>Check the floor and route to standing.</td></tr><tr><th scope="row">Strap</th><td>Use a rated secure anchor and instruction.</td></tr><tr><th scope="row">Both</th><td>Select a controllable depth and exit.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Side view of a supported wall sit with both feet on the floor" /></figure></section>
<section><h2>Notice the exit</h2>
<p>Can you come out of the position smoothly without sliding down the wall or hanging from the strap? If you cannot, reconsider the setup or scale with a clinician. A less demanding movement done with control is a different option, not a failed Spanish squat. New swelling or a sharp pain is a reason to stop.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Wall-supported squat setup" /></figure></section>

<p>Related reading: <Link to="/guides/spanish-squat-patellar-tendon">Spanish squat patellar tendon</Link>. For a closer look, see <Link to="/guides/forward-vs-reverse-lunge-knee">Forward vs Reverse Lunge: How the Front Knee Moves</Link>.</p>
</> }};
