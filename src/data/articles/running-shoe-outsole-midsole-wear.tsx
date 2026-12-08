import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-shoe-wear-check.jpg";
import photo0 from "@/assets/article-photos/wave-3-66-70/running-shoe-wear-check.webp";
import photo1 from "@/assets/article-photos/winter-details/running-shoe-outsole-midsole-wear.webp";
import photo2 from "@/assets/article-section-runner-form.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "running-shoe-outsole-midsole-wear",
  title: "Are Your Running Shoes Worn Out? An Outsole and Midsole Photo Guide",
  metaTitle: "Are Your Running Shoes Worn Out? A Visual Wear Check",
  metaDescription: "Inspect the outsole, midsole, heel lining and upper of running shoes. Compare wear photographs without treating tread wear as a diagnosis.",
  intro: "Clean off loose mud and stand the shoes heel-to-heel, then side by side.",
  quickAnswer: "Inspect the outsole for missing rubber, the midsole for uneven collapse and the upper for failure to hold the foot. A visible wear pattern is useful maintenance information, not a diagnosis of how your knee moves.",
  seoTags: "worn out running shoes signs, outsole vs midsole wear",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can outer-heel wear diagnose overpronation?", answer: "No. A photograph shows where rubber wore away, not the full movement of the foot, leg or knee." },
    { question: "The tread looks intact, but one shoe feels tilted. What should I inspect?", answer: "Set both shoes on a level surface and compare them from behind. Look for a lasting lean, compressed foam or a separated sole, then check the inside for damage. Intact rubber does not tell you the condition of the foam underneath." },
    { question: "How can I tell whether a wear patch is actually getting larger?", answer: "Photograph the clean, dry soles together in the same orientation now and again after regular use. Include the heel edge and forefoot. Comparing your own photos is more useful than comparing your wear with a stranger's diagram online." },
  ],
  sources: [{"title":"How to select athletic shoes","publisher":"FootCareMD","url":"https://www.footcaremd.org/resources/how-to-help/how-to-select-athletic-shoes"},{"title":"Running Shoes for Preventing Lower-Limb Running Injuries in Adults","publisher":"Cochrane Database of Systematic Reviews via PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/35993829/"}],
  content: <>
<section><h2>Compare the pair on a flat surface</h2>
<p>Look for one heel leaning or a patch where protective rubber has worn through. Look at the matching area on the other shoe. Creases can appear in otherwise usable foam; one wrinkle alone is not a reliable retirement test.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Comparison of even running shoe tread and a worn asymmetrical outsole" /></figure></section>
<section><h2>Check the parts you cannot see while running</h2>
<p>Inspect the inside heel lining, the edges of the sockliner and the upper where it meets the sole. A torn heel counter can affect fit even if the tread looks good. A sole coming apart creates a trip hazard and should not be tested on an outdoor run. Conversely, bright clean uppers tell you little about cushioning inside.</p>
<ArticleTable caption="Are Your Running Shoes Worn Out? A Visual Wear Check"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Outsole</th><td>Exposed foam or smooth high-contact areas.</td></tr><tr><th scope="row">Midsole</th><td>Compare leaning or uneven collapse between shoes.</td></tr><tr><th scope="row">Upper</th><td>Check lining, heel hold and separation.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Outsole wear on one shoe beside the creased midsole of another" /></figure></section>
<section><h2>Keep a better comparison</h2>
<p>Take dated photos from behind, underneath and from the side. Note approximately where and how the shoes were used. A familiar newer pair can provide context, but do not assume new knee pain proves the older pair has expired. If pain persists across shoes or affects normal walking, investigate beyond the outsole.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Runner with proper form on trail" /></figure></section>

<p>Related reading: <Link to="/guides/can-running-shoes-cause-knee-pain">Can running shoes cause knee pain</Link>. For a closer look, see <Link to="/guides/rocker-sole-vs-traditional-walking-shoes">Rocker-Sole vs Traditional Walking Shoes</Link>.</p>
</> }};
