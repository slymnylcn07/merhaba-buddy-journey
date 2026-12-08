import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/basketball/jumpers-knee-basketball-hero.webp";
import photo0 from "@/assets/guide-thumbnails/winter-field/tendons-landmarks.webp";
import photo1 from "@/assets/article-photos/winter-details/patellar-vs-quadriceps-tendon-location.webp";
import photo2 from "@/assets/article-kneecap-anatomy-side.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "patellar-vs-quadriceps-tendon-location",
  title: "Patellar Tendon vs Quadriceps Tendon: Above and Below the Kneecap Explained",
  metaTitle: "Patellar vs Quadriceps Tendon: Above or Below the Kneecap?",
  metaDescription: "Trace the quadriceps and patellar tendons above and below the kneecap and distinguish their locations from discomfort behind it.",
  intro: "Start at the front of the thigh and imagine the line of pull running downward.",
  quickAnswer: "The quadriceps tendon reaches the upper edge of the kneecap from the thigh muscles. The patellar tendon runs from its lower edge to the upper shin. Both belong to the system that straightens the knee.",
  seoTags: "quadriceps tendon vs patellar tendon, tendon above kneecap",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is the patellar ligament a different structure?", answer: "The term patellar ligament is also used for the band below the kneecap. The naming reflects its attachment between two bones." },
    { question: "What is the easiest way to describe pain just above versus just below the kneecap?", answer: "Use the kneecap as the reference: “just above its upper edge” or “between its lower tip and the bump on the shin.” That distinction helps someone understand the area you mean without assuming the tendon is the cause." },
    { question: "I suddenly cannot straighten my knee after stumbling. Should I use the diagram to choose exercises?", answer: "No. Loss of active straightening after an injury can signal a significant problem with the structures that extend the knee. Seek prompt medical assessment rather than repeatedly testing the movement or starting a loading routine." },
  ],
  sources: [{"title":"Quadriceps tendon tear","publisher":"AAOS OrthoInfo","url":"https://orthoinfo.aaos.org/en/diseases--conditions/quadriceps-tendon-tear/"},{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"Effectiveness of progressive tendon-loading exercise therapy in patients with patellar tendinopathy","publisher":"British Journal of Sports Medicine via PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/33219115/"}],
  content: <>
<section><h2>Trace the chain in order</h2>
<p>Muscle joins the quadriceps tendon, then the kneecap, then the patellar tendon and finally the tibia. The kneecap is a bony landmark between these two tendons; pain behind it is not simply pain in either tendon.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Front knee schematic showing the quadriceps tendon, patella and patellar tendon in order" /></figure></section>
<section><h2>Describe where the sensation begins</h2>
<p>Above the upper border, right on the lower tip and broad discomfort behind the kneecap are useful, different descriptions. A broad ache after stairs is not enough to assign a tendon diagnosis. Note whether the change was sudden after a landing or gradual with repeated jumping. Avoid pressing forcefully or repeatedly testing a painful jump.</p>
<ArticleTable caption="Patellar vs Quadriceps Tendon: Above or Below the Kneecap?"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Above</th><td>Quadriceps tendon approaches the top of the patella.</td></tr><tr><th scope="row">Below</th><td>Patellar tendon continues to the shinbone.</td></tr><tr><th scope="row">Behind</th><td>A separate description; do not relabel it a tendon.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Side-view schematic of tendons above and below the kneecap" /><figcaption>Simplified anatomical illustration, not a scan or an injury diagnosis.</figcaption></figure></section>
<section><h2>Why loss of straightening matters</h2>
<p>A sudden injury followed by inability to actively straighten the knee deserves prompt evaluation, particularly after a fall or forceful contraction. Do not try to distinguish a partial and complete tear by yourself. If discomfort has instead accumulated over time, discuss training load and assessment rather than choosing a strap solely from a diagram.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Side view of the kneecap between thigh and shin" /></figure></section>

<p>Related reading: <Link to="/guides/jumpers-knee-basketball">Jumpers knee basketball</Link>; <Link to="/guides/knee-injury-symptom-chart">Knee Injury Symptom Chart: Ligament, Meniscus, Tendon, and Bone Patterns</Link>.</p>
</> }};
