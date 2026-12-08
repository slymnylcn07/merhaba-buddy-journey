import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import { WinterWorksheet } from "@/components/WinterWorksheet";
import heroImage from "@/assets/guide-thumbnails/wave-3-61-65/meniscus-knee-pain-location-chart.jpg";
import photo0 from "@/assets/article-photos/wave-3-61-65/meniscus-medial-lateral-joint-line.jpg";
import photo1 from "@/assets/article-photos/winter-details/knee-pain-body-map-printable.webp";
import photo2 from "@/assets/article-photos/wave-3-61-65/meniscus-mimics-comparison.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-pain-body-map-printable",
  title: "Knee Pain Body Map: A Free Front, Side and Back Diagram to Mark",
  metaTitle: "Printable Knee Pain Body Map: Front, Side and Back",
  metaDescription: "Mark front, side and back views on a printable knee pain body map. Add the affected leg and activity to share at an appointment.",
  intro: "A patch at the front below the kneecap belongs on the front view.",
  quickAnswer: "Mark the location you actually feel, choose left or right, and add a word for the activity that brings it on. The map is a communication aid without diagnostic zones or a product recommendation attached to a mark.",
  seoTags: "knee pain body map printable, blank knee diagram to mark",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I mark more than one location?", answer: "Yes. Add separate marks and explain whether both areas start hurting at the same time." },
    { question: "How should I mark pain that covers an area rather than one point?", answer: "Place a few marks around the area or describe its edges in the text box. Note left or right and whether the sensation stays local or travels. A broad patch does not need to be reduced to a misleading pinpoint." },
    { question: "How can I bring the map to an appointment without losing my marks?", answer: "Use the print or save-as-PDF option while the marks are still on screen and check the preview. If you prefer paper, print the blank outlines and shade the area by hand. Leaving the page clears the working copy." },
    { question: "If the ache moves from the back to the side after a walk, should I erase the first mark?", answer: "Keep both locations and add timing in the notes, for example “back at the start, outside on the way home.” If the marks become confusing, print separate copies for before and after. The sequence is useful even if you cannot name a structure." },
  ],
  sources: [{"title":"Activity diary guidance","publisher":"Cambridge University Hospitals","url":"https://www.cuh.nhs.uk/patient-information/activity-diary/"},{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"Meniscus Tears","publisher":"American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/"}],
  content: <>
<section><h2>Pick the view first</h2>
<p>If the sensation is near the crease at the back, use the rear view. A broad band that wraps around the side need not be squeezed into one imaginary point: make more than one mark or describe its extent in the note. Pick the person's side, not the viewer's left.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Medical illustration comparing the inner medial joint line and outer lateral joint line where meniscus symptoms may be felt" /></figure></section>
<section><h2>Add a task and time</h2>
<p>A dot by itself is ambiguous. Pair it with a short description, such as right knee, near the outside, noticed after ten minutes walking downhill. If the feeling seems deep rather than near the skin, say so. Marking a surface does not mean a surface structure is the cause.</p>
<ArticleTable caption="Printable Knee Pain Body Map: Front, Side and Back"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Front</th><td>Use the kneecap as a reference.</td></tr><tr><th scope="row">Side</th><td>Describe inner or outer in words.</td></tr><tr><th scope="row">Back</th><td>Mark the crease or calf separately.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Shading a region on a printed knee outline instead of marking a single point" /></figure></section>
<section><h2>Take the record with you</h2>
<p>Print or save the map yourself before leaving the page. The diagram is not sent to a clinician. Changes in location or spread can be useful to discuss, but a new calf swelling or acutely hot painful joint is not something to monitor on a map while waiting for it to go away.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Four knee views comparing a meniscus joint-line pattern with MCL, IT band and patellofemoral pain regions" /></figure></section>
<WinterWorksheet kind="map" />
<p>Related reading: <Link to="/guides/meniscus-knee-pain-location-chart">Meniscus knee pain location chart</Link>. For a closer look, see <Link to="/guides/where-is-knee-joint-line">Where Is the Knee Joint Line? Inner and Outer Landmarks</Link>.</p>
</> }};
