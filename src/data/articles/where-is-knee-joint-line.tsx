import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-photos/wave-3-61-65/meniscus-medial-lateral-joint-line.jpg";
import photo0 from "@/assets/article-photos/wave-3-61-65/meniscus-medial-lateral-joint-line.jpg";
import photo1 from "@/assets/article-photos/winter-details/where-is-knee-joint-line.webp";
import photo2 from "@/assets/article-photos/wave-3-61-65/meniscus-mimics-comparison.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "where-is-knee-joint-line",
  title: "Where Is the Knee Joint Line? An Inner and Outer Knee Landmark Guide",
  metaTitle: "Where Is the Knee Joint Line? Inner and Outer Landmarks",
  metaDescription: "Find the medial and lateral knee joint lines in a front view and learn how to describe a painful area without using location as a diagnosis.",
  intro: "Sit with the leg supported and knee comfortably bent.",
  quickAnswer: "The tibiofemoral joint line is where the thighbone and shinbone meet. It runs on either side of the knee, not down the center of the kneecap. Medial means toward the other leg; lateral means away from it.",
  seoTags: "knee joint line, medial joint line location, lateral knee joint line",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is the joint line the same as the crease behind my knee?", answer: "No. The crease is a skin fold; it is not a reliable outline of the joint surfaces." },
    { question: "When I say “inside,” do I mean the side facing my other leg?", answer: "Yes. On either knee, medial means toward the other leg and lateral means away from it. Write down left or right as well: “inside of my right knee” is clearer than pointing to the left edge of a picture." },
    { question: "Does tenderness at the joint line identify a meniscus tear?", answer: "No. The joint line is a landmark, not a test result. Describe the area and what happened, including swelling or trouble straightening the knee. You do not need to twist the knee or press repeatedly to make the description useful." },
  ],
  sources: [{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"Meniscus Tears","publisher":"American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/"}],
  content: <>
<section><h2>Find the level, not a painful spot</h2>
<p>First find the kneecap at the front. Just below it, the patellar tendon runs down toward the shin. The joint line is not that vertical strip. Look to the sides for the level where the rounded lower thighbone meets the top of the shinbone. A drawing is useful even if you cannot feel a distinct gap on your own knee. There is no need to dig in or twist the leg.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Medical illustration comparing the inner medial joint line and outer lateral joint line where meniscus symptoms may be felt" /></figure></section>
<section><h2>Name the side from your own point of view</h2>
<p>Place the knees next to each other. The facing surfaces are medial; the outside surfaces are lateral. On a front-facing picture the person's right knee appears on the viewer's left. Start a note with your own side: right knee, inner edge, level with the joint. That avoids the surprisingly common confusion of describing the picture instead of the person.</p>
<ArticleTable caption="Where Is the Knee Joint Line? Inner and Outer Landmarks"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Front middle</th><td>Kneecap and the tendon below it are separate landmarks.</td></tr><tr><th scope="row">Inside edge</th><td>Medial describes the side facing the other leg.</td></tr><tr><th scope="row">Outside edge</th><td>Lateral describes the side away from the other leg.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Clinician pointing to the inside of a seated patient's bent knee" /></figure></section>
<section><h2>What the landmark cannot tell you</h2>
<p>A meniscus lies within the joint, but tenderness along that level does not identify a meniscal tear. Ligaments and other tissues are nearby. Tell a clinician whether the area is a fingertip-sized point or a broad band, when you notice it and whether motion has changed. A newly locked knee or inability to bear weight after injury deserves assessment rather than more palpation.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Four knee views comparing a meniscus joint-line pattern with MCL, IT band and patellofemoral pain regions" /></figure></section>

<section><h2>A better label for a difficult-to-point-to spot</h2>
<p>Imagine trying to explain the area over a telephone call. Inside the leg could mean between the knees, deep inside the joint, or behind the kneecap. Split those into separate observations. For example: left knee, on the side facing my other leg, level with the lower part of the kneecap; it feels deep rather than at the skin. If the sensation extends toward the shin, add that as a separate phrase rather than moving the original location.</p>
<p>If you want to take a picture for an appointment, use your finger to indicate a region without pressing on it. Include enough of the lower thigh and upper shin to establish orientation. A close-up of an unmarked patch of skin is difficult to interpret later. The photo records what you mean by here; it does not identify the tissue that hurts.</p>
</section>
<p>Related reading: <Link to="/guides/meniscus-knee-pain-location-chart">Meniscus knee pain location chart</Link>. For a closer look, see <Link to="/guides/knee-pain-body-map-printable">Printable Knee Pain Body Map: Front, Side and Back</Link>.</p>
</> }};
