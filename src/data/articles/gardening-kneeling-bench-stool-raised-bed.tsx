import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/winter-field/gardening-kneeling-bench-stool-raised-bed-hero.webp";
import photo0 from "@/assets/article-photos/further-15/knee-pads-for-kneeling-01.webp";
import photo1 from "@/assets/article-photos/winter-details/gardening-kneeling-bench-stool-raised-bed.webp";
import photo2 from "@/assets/article-photos/further-15/knee-pads-for-kneeling-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "gardening-kneeling-bench-stool-raised-bed",
  title: "Gardening With Sensitive Knees: Kneeling Bench, Low Stool or Raised Bed?",
  metaTitle: "Kneeling Bench, Garden Stool or Raised Bed?",
  metaDescription: "Compare kneeling benches, low stools and raised beds by ground stability, reach, watering and the effort of getting back up.",
  intro: "Planting one container includes fetching the pot, reaching soil, placing the plant and getting back up.",
  quickAnswer: "Choose based on the hardest part of the job. A kneeling bench adds a surface and sometimes handles, a stool avoids kneeling but still requires a low transfer, and a raised bed brings the work closer to a standing or seated gardener.",
  seoTags: "garden kneeler vs stool, raised bed gardening with bad knees",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is a raised bed always easier?", answer: "Not if you cannot get close or reach the center. Height, width, paths and the watering setup must work together." },
    { question: "When is a low garden stool a better choice than a kneeling bench?", answer: "Compare getting back up, not just reaching the soil. A low stool avoids direct kneecap contact but still requires a low transfer. Try it on firm, level ground with a clear path before carrying tools or working between rows." },
    { question: "Will raising the bed help if I still have to reach across it?", answer: "Height solves only one part of the task. If you can work from one side only, the far edge may still demand a long lean. Measure a comfortable reach from your actual working position before choosing the width of the bed." },
  ],
  sources: [{"title":"Gardening with arthritis","publisher":"Arthritis Foundation","url":"https://www.arthritis.org/health-wellness/healthy-living/daily-living/life-hacks-tips/gardening-arthritis-joint-pain"},{"title":"Demands on the Knee During Kneeling and Squatting Activities Common to Low-Seam Mining","publisher":"CDC / NIOSH","url":"https://www.cdc.gov/niosh/docs/mining/works/coversheet1227.html"}],
  content: <>
<section><h2>Trace a complete gardening task</h2>
<p>Padding helps only one part. If getting off the ground is the problem, a thicker knee pad leaves it unresolved. If reaching is the problem, even an expensive raised bed is awkward when it is too wide to reach the middle.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Different protective kneeling options showing a foam mat and soft and hard-shell wearable pads" /></figure></section>
<section><h2>Check stability on real ground</h2>
<p>Bench feet can sink into loose soil and a folding seat needs a locked mechanism. Test furniture on firm level ground without relying on it for a difficult transfer. A stool that rolls on a patio may jam on gravel. Keep tools within reach so a comfortable position does not turn into repeated leaning or twisting.</p>
<ArticleTable caption="Kneeling Bench, Garden Stool or Raised Bed?"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Bench</th><td>Useful only if the descent and rise are manageable.</td></tr><tr><th scope="row">Stool</th><td>Check transfer height and footprint.</td></tr><tr><th scope="row">Raised bed</th><td>Check reach from the accessible side.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Garden kneeler, stool and raised bed viewed together at working height" /></figure></section>
<section><h2>Adapt the planting area</h2>
<p>Place frequently tended plants along accessible edges. Smaller watering containers or a hose may matter more than seat choice. Compare one pot at a comfortable height with one on the ground before investing in a permanent layout. If kneeling or transfers are restricted, ask a therapist about appropriate alternatives.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Gardener using a stable low stool beside a raised planting area instead of prolonged kneeling" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pads-for-kneeling">Knee pads for kneeling</Link>. For a closer look, see <Link to="/guides/chair-height-easier-sit-to-stand">Choosing a Chair for Easier Sit-to-Stand</Link>.</p>
</> }};
