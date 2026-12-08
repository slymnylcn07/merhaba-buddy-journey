import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
const heroImage = "/images/product-stories/compression-socks-knit.webp";
import photo0 from "@/assets/article-photos/next-15/compression-socks-vs-knee-sleeves-01.webp";
import photo1 from "@/assets/article-photos/winter-details/compression-socks-limited-reach.webp";
import photo2 from "@/assets/article-photos/next-15/compression-socks-vs-knee-sleeves-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "compression-socks-limited-reach",
  title: "How to Put On Compression Socks When You Cannot Easily Reach Your Feet",
  metaTitle: "How to Put On Compression Socks With Limited Reach",
  metaDescription: "A seated guide to positioning the heel, smoothing wrinkles and choosing a stocking donner when compression socks are difficult to reach.",
  intro: "Sit securely and make sure the leg is dry.",
  quickAnswer: "A stocking donner, a stable seat and a correctly positioned heel can make a difficult stocking more manageable. If you cannot reach safely, the answer is not to balance on one leg or pull harder on the top band.",
  seoTags: "how to put on compression socks without bending, stocking donner limited mobility",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I fold the top down if the sock is too long?", answer: "No. A folded band concentrates pressure. Ask the fitter about a different length." },
    { question: "What can I try if I can get the sock over my toes but not around my heel?", answer: "Ask for a demonstration with a stocking aid compatible with your sock and toe style. The useful test is whether you can seat the heel pocket while sitting safely, not how far you can stretch the top band." },
    { question: "How can I check the back of the sock if I cannot reach it?", answer: "Use a mirror or ask someone to look for a twist, fold or rolled edge after the heel is seated. If putting it on regularly leaves a crease you cannot smooth yourself, bring the sock to a fitting appointment." },
  ],
  sources: [{"title":"Compression stockings","publisher":"MedlinePlus","url":"https://medlineplus.gov/ency/patientinstructions/000597.htm"},{"title":"Compression hosiery","publisher":"The Rotherham NHS Foundation Trust","url":"https://www.therotherhamft.nhs.uk/patients-and-visitors/patient-information/compression-hosiery"}],
  content: <>
<section><h2>Prepare the heel pocket</h2>
<p>Follow the prescribed wearing schedule. Gather the stocking to the heel so the heel pocket is easy to find. Seat the foot and heel first, then distribute the fabric gradually up the leg rather than dragging the top edge upward in one pull.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="A seated adult wearing knee-high socks that cover the feet and calves but end below the knees" /></figure></section>
<section><h2>Choose help for the hard step</h2>
<p>If the challenge is grip, gloves designed to grip fabric can help smooth it. If the challenge is reaching the toes, a stocking frame may reduce how far you need to reach. Take the actual pair to a fitter: a device that works for a thin knee-high may not suit a different fabric or toe design.</p>
<ArticleTable caption="How to Put On Compression Socks With Limited Reach"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Foot entry</th><td>Prepare the heel pocket before lifting the leg.</td></tr><tr><th scope="row">Grip</th><td>Distribute fabric in stages.</td></tr><tr><th scope="row">Reach</th><td>Try a donner with the actual garment.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Compression stocking opened over a donning frame by a chair" /></figure></section>
<section><h2>Inspect before standing</h2>
<p>A rolled band acts differently from a broad smooth band. Check the ankle and back of the knee for folds. If you cannot see or feel the area well, arrange a mirror or help. Persistent pain, color change or numbness warrants removing the stocking and seeking advice. Do not choose stronger compression to compensate for a slipping garment.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Hands measuring a calf with a flexible tape while the adult is seated" /></figure></section>

<p>Related reading: <Link to="/guides/compression-socks-vs-knee-sleeves">Compression socks vs knee sleeves</Link>. For a closer look, see <Link to="/guides/wide-calf-compression-socks-between-sizes">Wide-Calf Compression Socks: When Measurements Disagree</Link>.</p>
</> }};
