import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/wave-3-56-60/best-hiking-poles-bad-knees-hero.webp";
import photo0 from "@/assets/article-photos/wave-3-56-60/best-hiking-poles-bad-knees-fit.webp";
import photo1 from "@/assets/article-photos/winter-details/trekking-poles-downhill-technique.webp";
import photo2 from "@/assets/article-hiking-trekking-pole-distribution.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "trekking-poles-downhill-technique",
  title: "Hiking Downhill With Trekking Poles: Pole Length, Placement and Common Mistakes",
  metaTitle: "Using Trekking Poles Downhill: Length and Placement",
  metaDescription: "Adjust trekking poles before a descent, choose stable tip placements and manage step length. Includes common downhill pole mistakes.",
  intro: "Begin on a modest grade with secure footing.",
  quickAnswer: "On a descent, the ground ahead is lower. Adjust pole length for the terrain, place the tip where it can hold and take a manageable step. A pole that is too far ahead or planted on loose rock is an unreliable brake.",
  seoTags: "trekking poles downhill technique, downhill pole length",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Do I need new poles specifically for downhill?", answer: "Not necessarily. First check the adjustment range, locks, tips and your ability to use the poles you already own." },
    { question: "Should I change my poles at the top of a descent or while already walking downhill?", answer: "Stop at a stable spot before the slope, make any length adjustment there and check both locks. Try the first few ordinary steps before committing to a steeper section. Too much reach can leave the pole tip far ahead instead of providing useful contact." },
    { question: "What if a tip skids on wet rock even though the pole length feels right?", answer: "Do not commit your weight to a sliding tip. Choose secure footing first, shorten the step or change the line, and check the tip and surface. Poles are an extra point of contact, not a guarantee that a particular descent is safe." },
  ],
  sources: [{"title":"How to use trekking poles","publisher":"REI Expert Advice","url":"https://www.rei.com/learn/expert-advice/how-to-use-trekking-poles.html"},{"title":"Knee Joint Forces During Downhill Walking With Hiking Poles","publisher":"Journal of Sports Sciences via PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/10622357/"}],
  content: <>
<section><h2>Set the poles before the steep section</h2>
<p>Longer adjustable poles can help reach lower ground without pitching the torso forward; adjust in small increments and stay within the marked limits. Lock the sections and check that they hold before loading them. On a long traverse the uphill and downhill sides may need different treatment.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Hiker standing in side profile on level ground with a trekking pole tip beside the foot, relaxed shoulder, and elbow close to 90 degrees" /></figure></section>
<section><h2>Match the plant to the step</h2>
<p>Look for a stable patch rather than the top of a rolling stone. Keep the tip within a distance you can control, then step down rather than dropping weight onto distant handles. At a large step you may place both poles below before lowering, but do not rely on poles where the route requires scrambling or where a tip might wedge in a crack.</p>
<ArticleTable caption="Using Trekking Poles Downhill: Length and Placement"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Before descent</th><td>Adjust and lock while standing securely.</td></tr><tr><th scope="row">Each plant</th><td>Choose stable ground within controlled reach.</td></tr><tr><th scope="row">If footing worsens</th><td>Slow down, re-route or turn back.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Hiker placing trekking poles on the trail during a descent" /></figure></section>
<section><h2>Avoid the fatigue trap</h2>
<p>A late descent follows the climbing you already did. Rein in step length and plan rests before the legs feel unreliable. If one pole keeps slipping, stop to investigate the lock, tip or terrain. A pole can share some work and help balance; it cannot establish whether a painful or unstable knee is fit for the route.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Trekking poles supporting a hiker during descent" /></figure></section>

<p>Related reading: <Link to="/guides/best-hiking-poles-bad-knees">Best hiking poles bad knees</Link>. For a closer look, see <Link to="/guides/snowshoeing-sensitive-knees">Snowshoeing With Sensitive Knees: Terrain and Stride</Link>.</p>
</> }};
