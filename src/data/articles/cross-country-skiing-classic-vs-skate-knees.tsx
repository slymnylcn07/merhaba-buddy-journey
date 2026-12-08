import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/winter-field/cross-country-skiing-classic-vs-skate-knees-hero.webp";
import photo0 from "@/assets/winter-field-equipment.webp";
import photo1 from "@/assets/article-photos/winter-details/cross-country-skiing-classic-vs-skate-knees.webp";
import photo2 from "@/assets/article-photos/further-15/knee-pain-after-skiing-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "cross-country-skiing-classic-vs-skate-knees",
  title: "Cross-Country Skiing With Sensitive Knees: Classic vs Skate Technique",
  metaTitle: "Classic vs Skate Skiing With Sensitive Knees",
  metaDescription: "Compare classic tracks and skate lanes, rental equipment, lateral push and stopping skills for a manageable cross-country ski lesson.",
  intro: "A classic lesson on level prepared tracks limits some navigation demands.",
  quickAnswer: "Classic skiing usually follows parallel tracks with a forward sliding action. Skate skiing uses a wider groomed lane and a lateral push. Neither is automatically safer for a particular knee; the best first trial fits your balance, terrain and experience.",
  seoTags: "classic vs skate skiing knees, cross country skiing sensitive knees",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I learn skate technique on narrow classic tracks?", answer: "Choose a trail groomed and permitted for skating. Skating on set classic tracks can damage them and leaves little room." },
    { question: "Can I compare classic and skate skiing by doing the same distance?", answer: "Not fairly if one technique is new or the tracks differ. Compare short outings on suitable groomed terrain and note the time, hills and how much balance work each required. Distance alone hides differences in skill and effort." },
    { question: "What should I ask at the rental counter if I am choosing between techniques?", answer: "Ask which trails are groomed for each style that day and whether a beginner lesson is available. Pick equipment for that technique. An easy lesson on suitable terrain tells you more than trying to skate on classic equipment in a narrow track." },
  ],
  sources: [{"title":"Cross-country ski touring gear","publisher":"REI Expert Advice","url":"https://www.rei.com/learn/expert-advice/crosscountry-ski-touring-gear.html"},{"title":"How to choose skate skiing gear","publisher":"REI Expert Advice","url":"https://www.rei.com/learn/expert-advice/skate-skiing-gear.html"}],
  content: <>
<section><h2>Ask about the track, not just the distance</h2>
<p>Skate technique needs room to push sideways and transfer weight to one ski. An icy downhill or a steep climb can make either option substantially harder than the trail rating suggests. Ask how you can return without tackling an unfamiliar descent.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Nordic skis and poles at a groomed trailhead" /></figure></section>
<section><h2>Rent the matching system</h2>
<p>Classic and skate skis, boots and poles are made for different tasks. Do not assume a pair of downhill boots or skis works for Nordic skiing. Tell the rental staff which lesson you booked, your experience and any difficulty with balance. Practice clipping in, stepping out and stopping where instruction is available.</p>
<ArticleTable caption="Classic vs Skate Skiing With Sensitive Knees"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Classic</th><td>Parallel tracks and forward glide.</td></tr><tr><th scope="row">Skate</th><td>Open groomed lane and lateral transfer.</td></tr><tr><th scope="row">Both</th><td>Check hills, braking skills and exit routes.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Parallel classic ski tracks beside the wider groomed skate lane" /></figure></section>
<section><h2>Compare a realistic session</h2>
<p>A short lesson with rests gives more useful feedback than a first day spent chasing a faster group. Record whether discomfort appeared while gliding, stepping sideways, herringboning uphill or getting up after a fall. That description is more useful for an instructor than deciding one entire discipline is bad for knees.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Skier resting at the lodge while reviewing a simple note of runs, symptoms, and next-day plans" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pain-after-skiing">Knee pain after skiing</Link>. For a closer look, see <Link to="/guides/snowshoeing-sensitive-knees">Snowshoeing With Sensitive Knees: Terrain and Stride</Link>.</p>
</> }};
