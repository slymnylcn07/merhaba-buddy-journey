import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/winter-field/snowboarding-front-back-knee-stance-hero.webp";
import photo0 from "@/assets/winter-field-equipment.webp";
import photo1 from "@/assets/article-photos/winter-details/snowboarding-front-back-knee-stance.webp";
import photo2 from "@/assets/article-photos/further-15/knee-pain-after-skiing-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "snowboarding-front-back-knee-stance",
  title: "Snowboarding Knee Pain: Front Leg, Back Leg and Stance Questions",
  metaTitle: "Snowboarding Knee Pain: Front vs Back Leg",
  metaDescription: "Sort front-leg and back-leg knee discomfort by snowboard task. Record stance details for a shop and distinguish a fall from gradual soreness.",
  intro: "Regular and goofy describe which foot leads, not which knee is supposed to hurt.",
  quickAnswer: "Name the lead leg and the exact part of the outing before blaming a binding angle. Skating off a lift with one foot released, holding an edge and walking with the board attached are different tasks.",
  seoTags: "snowboarding front knee pain, back knee pain snowboard stance",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is front-knee pain always a stance problem?", answer: "No. Lead-leg position describes exposure, not a diagnosis. Equipment fit, technique, load and injury history all matter." },
    { question: "How do I describe which knee bothers me if I switch stance?", answer: "Record left or right first, then note whether that foot was leading, trailing or free while skating to the lift. “Front knee” can refer to a different leg after riding switch; an anatomical side makes your notes consistent." },
    { question: "Should I copy another rider's binding angles to solve knee discomfort?", answer: "No single angle suits every rider or identifies a cause. Photograph your current setup, note the conditions that provoke discomfort and use a qualified shop for a setup review. Do not make several changes alone on a difficult run." },
  ],
  sources: [{"title":"How to mount snowboard bindings","publisher":"REI Expert Advice","url":"https://www.rei.com/learn/expert-advice/installing-snowboard-bindings.html"},{"title":"Winter sports injury prevention","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/staying-healthy/winter-sports-injury-prevention/"}],
  content: <>
<section><h2>Map the episode to the board</h2>
<p>Write the side and the task together: left front knee when pushing across flat snow, for example. Separate a specific fall, twist or sudden pop from discomfort that accumulates at the end of a long lesson. Do not retry a painful maneuver to find its name.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Snowboard with bindings alongside other winter equipment" /></figure></section>
<section><h2>What to take to the shop</h2>
<p>Record board model, stance width, binding positions, boot size and the setup used on a previously comfortable day. Ask a qualified shop to check compatibility and fitting. A wider stance or different angle changes more than the knee. Do not copy a professional rider's numbers or change several settings after an injury.</p>
<ArticleTable caption="Snowboarding Knee Pain: Front vs Back Leg"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">One-foot travel</th><td>Record which foot was fixed.</td></tr><tr><th scope="row">Riding an edge</th><td>Name the turn and snow conditions.</td></tr><tr><th scope="row">Fall or collision</th><td>Record the event separately from fatigue.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Overhead view of the position of both bindings on a snowboard" /></figure></section>
<section><h2>When coaching is the next step</h2>
<p>An instructor can observe one-foot travel, transitions and where fatigue changes technique. If there is rapid swelling, instability, loss of motion or inability to bear weight after a fall, assessment takes priority over coaching. A brace is not a way to establish readiness for another run.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Skier resting at the lodge while reviewing a simple note of runs, symptoms, and next-day plans" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pain-after-skiing">Knee pain after skiing</Link>. For a closer look, see <Link to="/guides/cross-country-skiing-classic-vs-skate-knees">Classic vs Skate Skiing With Sensitive Knees</Link>.</p>
</> }};
