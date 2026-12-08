import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-photos/next-15/can-insoles-cause-knee-pain-01.webp";
import photo0 from "@/assets/article-photos/next-15/can-insoles-cause-knee-pain-01.webp";
import photo1 from "@/assets/article-photos/winter-details/running-shoes-with-orthotics-fit-check.webp";
import photo2 from "@/assets/article-photos/next-15/can-insoles-cause-knee-pain-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "running-shoes-with-orthotics-fit-check",
  title: "Do Your Running Shoes Still Fit With Orthotics? A Five-Point In-Shoe Check",
  metaTitle: "Do Running Shoes Still Fit With Your Orthotics?",
  metaDescription: "Use five checks for running shoes with orthotics: insert seating, toe room, heel height, upper closure and movement.",
  intro: "Follow the orthotic instructions about replacing the liner.",
  quickAnswer: "Check the insert seat, toe room, heel depth, upper closure and movement. Matching shoe size on the box is not enough once a different footbed is inside.",
  seoTags: "running shoes with orthotics fit, heel slips with orthotic",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is heel-lock lacing always the answer to slipping?", answer: "No. It may adjust closure but cannot restore space or heel depth lost to an incompatible insert." },
    { question: "Should I bring both orthotics and both running socks to a fitting?", answer: "Yes. Install the orthotics as directed and try both shoes with your usual socks. Check toe height, heel hold and pressure across the instep. The fit you get with the store's stock liner is not the fit you will run in." },
    { question: "What if the insert squeaks or tilts inside the new shoe?", answer: "Take it out and check for a folded liner, debris or a mismatch in the shape of the heel seat. Do not glue it down or trim a prescribed orthotic to silence it. Ask your fitter to check how it sits under load." },
  ],
  sources: [{"title":"Orthotics","publisher":"FootCareMD","url":"https://www.footcaremd.org/foot-and-ankle-treatments/injections---other-treatments/orthotics"},{"title":"How to select athletic shoes","publisher":"FootCareMD","url":"https://www.footcaremd.org/resources/how-to-help/how-to-select-athletic-shoes"}],
  content: <>
<section><h2>One: seat the device; two: check toe room</h2>
<p>With the shoe empty, check that the insert lies flat and does not buckle at the toe. Put on your usual sock and shoe. Stand if appropriate and check the toes have room both in front and above. A deep impression on the top of a toe is not explained away by spare length at the front.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Walking shoe with its removed factory liner beside a separate contoured insole" /></figure></section>
<section><h2>Three: inspect the heel; four: close the upper</h2>
<p>A thicker insert can bring the heel above the counter's secure zone. Look for rubbing, vertical lift or a collar pushing against a tender spot. Lace normally. If the sides of the upper have to be forced together, or the tongue no longer covers the gap comfortably, more internal depth may matter more than another lacing trick.</p>
<ArticleTable caption="Do Running Shoes Still Fit With Your Orthotics?"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Seat</th><td>No curl or rocking inside the shoe.</td></tr><tr><th scope="row">Volume</th><td>Check toe roof, heel depth and lace closure.</td></tr><tr><th scope="row">Movement</th><td>Check for insert movement during a turn.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Fitting a contoured orthotic into a running shoe with its liner removed" /></figure></section>
<section><h2>Five: move before committing</h2>
<p>Walk and turn on a dry clear surface. Does the insert shift, does the heel lift, or does one edge feel like a ledge? Try both shoes; do not trim a custom orthotic without your clinician's instructions. For a new running pair, confirm the retailer's trial terms before taking it outdoors.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Clinician and patient reviewing a contoured insole and the shoe used with it" /></figure></section>

<p>Related reading: <Link to="/guides/can-insoles-cause-knee-pain">Can insoles cause knee pain</Link>. For a closer look, see <Link to="/guides/orthotics-in-house-slippers">Can You Put Orthotics in House Slippers?</Link>.</p>
</> }};
