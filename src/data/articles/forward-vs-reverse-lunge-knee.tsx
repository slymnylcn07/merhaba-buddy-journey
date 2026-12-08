import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-knee-alignment-lunge.jpg";
import photo0 from "@/assets/article-section-bending-squatting-motion.jpg";
import photo1 from "@/assets/article-photos/winter-details/forward-vs-reverse-lunge-knee.webp";
import photo2 from "@/assets/article-knee-bending-motion.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "forward-vs-reverse-lunge-knee",
  title: "Forward Lunge vs Reverse Lunge: A Side-by-Side Knee Movement Guide",
  metaTitle: "Forward vs Reverse Lunge: How the Front Knee Moves",
  metaDescription: "See how forward and reverse lunges differ in landing, balance and moving back to standing. Compare the same depth and level of support.",
  intro: "On the forward version, slowing the body as the leading foot lands is part of the task.",
  quickAnswer: "In a forward lunge the stepping foot lands in front and accepts weight. In a reverse lunge the front foot stays planted while the other foot steps back. One is not universally better for sensitive knees.",
  seoTags: "forward vs reverse lunge knees, lunge balance",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Should my knee never pass my toes?", answer: "A single visual rule does not describe the movement. Range, task, control and your individual restrictions all matter." },
    { question: "Which leg am I comparing in a forward and a reverse lunge?", answer: "Identify the front leg at the bottom of each movement. To keep the same leg in front, it steps forward in one version and stays planted while the other steps back in the reverse version. Comparing the moving leg each time changes the question." },
    { question: "What if stepping backward feels unsteady even though my knee is comfortable?", answer: "Balance is part of the task, not evidence that the knee needs more load. A stationary split stance with stable support removes the backward step. If lunges are prescribed, ask whether that version suits the goal before progressing." },
  ],
  sources: [{"title":"Pacing for pain management","publisher":"Cambridge University Hospitals","url":"https://www.cuh.nhs.uk/patient-information/pacing-for-pain-management/"}],
  content: <>
<section><h2>Watch the foot that stays in front</h2>
<p>When stepping backward, the planted front foot gives you a fixed point, but locating the floor behind you adds a different balance demand. If backward stepping feels unsafe, calling it knee-friendly does not make it an appropriate choice.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Controlled lower-body bending movement" /></figure></section>
<section><h2>Change one feature at a time</h2>
<p>If cleared for this movement, begin without added weight and in a clear space with stable support available. Compare a comfortable range of motion, not a deep forward lunge with a shallow reverse lunge. Notice control of the landing or step back, whether the front heel stays settled, and how you return to standing.</p>
<ArticleTable caption="Forward vs Reverse Lunge: How the Front Knee Moves"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Forward</th><td>A step and braking phase in front.</td></tr><tr><th scope="row">Reverse</th><td>A planted front foot and a blind step behind.</td></tr><tr><th scope="row">Stationary</th><td>No repeated stepping transition.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Side view of front and rear leg positions during a lunge" /></figure></section>
<section><h2>A split stance is another option</h2>
<p>If the stepping transition is the difficult part, a clinician or coach can help you try a stationary split-stance movement where appropriate. This separates the lowering phase from the step and may clarify the barrier. Persisting pain or instability in ordinary walking deserves assessment rather than a search for a perfect lunge angle.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Knee flexion during a lowering movement" /></figure></section>

<p>Related reading: <Link to="/guides/deadlift-knee-pain">Deadlift knee pain</Link>. For a closer look, see <Link to="/guides/wall-sit-vs-spanish-squat">Wall Sit vs Spanish Squat: Two Different Setups</Link>.</p>
</> }};
