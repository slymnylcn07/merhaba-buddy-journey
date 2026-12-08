import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/seasonal-2026/knee-braces-for-skiing-hero.webp";
import photo0 from "@/assets/article-photos/seasonal-2026/knee-braces-for-skiing-1.webp";
import photo1 from "@/assets/article-photos/winter-details/unloader-vs-hinged-knee-braces.webp";
import photo2 from "@/assets/article-photos/seasonal-2026/knee-braces-for-skiing-2.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "unloader-vs-hinged-knee-braces",
  title: "Unloader vs Hinged Knee Braces: What Each Is Designed to Do",
  metaTitle: "Unloader vs Hinged Knee Braces: Purpose Before Fit",
  metaDescription: "Learn why an unloader brace can also have hinges. Compare unloading, guided movement, fitting and questions for the prescriber.",
  intro: "One person may need a brace intended to unload one compartment affected by arthritis.",
  quickAnswer: "Unloader describes a purpose: changing load across a particular part of the knee. Hinged describes construction. An unloader brace can itself have hinges, so these are not two mutually exclusive product categories.",
  seoTags: "unloader vs hinged knee brace, unloading knee brace vs support",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does a visible hinge mean the brace unloads the joint?", answer: "No. A hinge permits or guides movement; the overall design and fitting determine its intended function." },
    { question: "Why does my fitting paperwork specify an unloading side?", answer: "An unloader is selected for a particular load pattern, not simply for the side where you feel pain. Take the prescription or fitting instructions with you. A right-knee brace still needs to be the right design for the intended compartment." },
    { question: "Should I turn the adjustment dial until the knee feels supported?", answer: "Ask the fitter which settings you may change yourself and which should stay as prescribed. Record the starting setting. If the frame slips or creates a pressure point, more dial tension is not a substitute for checking the fit." },
  ],
  sources: [{"title":"Four ways a knee brace can help knee arthritis","publisher":"Arthritis Foundation","url":"https://www.arthritis.org/health-wellness/healthy-living/managing-pain/joint-protection/4-ways-a-knee-brace-can-help-knee-arthritis"},{"title":"Orthotics: knee braces","publisher":"Northern Care Alliance NHS","url":"https://www.northerncarealliance.nhs.uk/patient-information/patient-leaflets/orthotics-knee-braces"},{"title":"Management of Anterior Cruciate Ligament Injuries: Clinical Practice Guideline","publisher":"American Academy of Orthopaedic Surgeons","url":"https://www.aaos.org/aclcpg"}],
  content: <>
<section><h2>Start with the prescription</h2>
<p>Another may need controlled motion after an injury or operation. Both devices can have side uprights and straps. A photo cannot tell you the correct side, adjustment or range restrictions. Ask what task the brace is intended to help and how that will be assessed.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Soft fabric knee sleeve and a structured brace placed side by side" /></figure></section>
<section><h2>Read the settings as instructions</h2>
<p>An unloading adjustment and a range-of-motion stop are not interchangeable. Changing a dial because the knee feels stiff may defeat a prescribed restriction. Write down who sets it, which changes the wearer is allowed to make and who to contact if swelling changes the fit.</p>
<ArticleTable caption="Unloader vs Hinged Knee Braces: Purpose Before Fit"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Unloader</th><td>Ask which compartment and activity are targeted.</td></tr><tr><th scope="row">Hinged motion brace</th><td>Ask who controls the allowed movement.</td></tr><tr><th scope="row">Soft sleeve</th><td>Does not reproduce prescribed mechanical settings.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Rigid hinged brace beside a knitted sleeve without hinges" /></figure></section>
<section><h2>Plan for real clothing</h2>
<p>Bring normal shoes and clothing to fitting. Practice sitting, putting the brace on and taking it off as instructed. Ask how to inspect pressure areas. A clinic trial that works in shorts may reveal different challenges under work trousers. Do not replace prescribed support with a generic fabric sleeve because the labels sound similar.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Skier discussing a knee brace and ski boot with a fitting professional" /></figure></section>

<p>Related reading: <Link to="/guides/knee-braces-for-skiing">Knee braces for skiing</Link>. For a closer look, see <Link to="/guides/open-vs-closed-patella-sleeves">Open vs Closed Patella Knee Sleeves: Fit Differences</Link>.</p>
</> }};
