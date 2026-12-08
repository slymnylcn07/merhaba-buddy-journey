import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-hero-back-knee-pain.jpg";
import photo0 from "@/assets/guide-thumbnails/winter-field/cyst-landmarks.webp";
import photo1 from "@/assets/article-photos/winter-details/bakers-cyst-behind-knee.webp";
import photo2 from "@/assets/article-section-back-knee-zone.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "bakers-cyst-behind-knee",
  title: "What Is a Baker's Cyst? A Behind-the-Knee Diagram and Common Questions",
  metaTitle: "Baker's Cyst: The Pocket Behind the Knee",
  metaDescription: "Understand where a Baker's cyst forms, what to tell a clinician and why new calf pain or swelling needs assessment rather than a home test.",
  intro: "The knee normally contains joint fluid.",
  quickAnswer: "A Baker's cyst is a fluid-filled swelling behind the knee. It can accompany a problem inside the joint. A lump or tight calf is not enough to identify one, and new or worsening calf symptoms should not be self-diagnosed.",
  seoTags: "Baker's cyst behind knee, popliteal cyst and calf swelling",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does every Baker's cyst need draining?", answer: "No. Management depends on symptoms and the underlying knee issue. Never try to puncture a cyst yourself." },
    { question: "I already have a diagnosed Baker's cyst. Can I assume new calf swelling is the cyst leaking?", answer: "No. A ruptured cyst and a blood clot can cause similar symptoms. New or suddenly worsening calf pain, warmth or swelling needs urgent assessment. If leg symptoms come with sudden breathlessness or chest pain, seek emergency help." },
    { question: "What should I tell the clinician about fullness behind the knee?", answer: "Mention when you notice the fullness, whether it changes as you bend or straighten, and any new calf symptoms. Bring the date and result of any previous scan. Avoid repeatedly pressing or massaging the lump to see if it changes." },
  ],
  sources: [{"title":"Baker's cyst","publisher":"NHS","url":"https://www.nhs.uk/conditions/bakers-cyst/"},{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"Meniscus Tears","publisher":"American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/en/diseases--conditions/meniscus-tears/"}],
  content: <>
<section><h2>Picture a pocket, not a new bone</h2>
<p>A pocket behind the knee can enlarge and become noticeable as fullness, particularly when the knee position changes. Some cysts cause little trouble and are found while looking for something else. The important question is whether the finding explains your particular symptoms and whether the joint itself needs assessment.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Diagram showing the popliteal region and a possible fluid pocket behind the knee" /></figure></section>
<section><h2>Describe what changed</h2>
<p>Report when the lump appeared, which tasks feel tight and whether the swelling stays behind the knee or extends down the calf. A clinician may use examination and sometimes ultrasound or other imaging. Photographs can document change but cannot reliably distinguish a cyst from another mass or a blood clot.</p>
<ArticleTable caption="Baker's Cyst: The Pocket Behind the Knee"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Behind the knee</th><td>Note fullness and its timing.</td></tr><tr><th scope="row">Into the calf</th><td>Do not assume the cyst explains new swelling.</td></tr><tr><th scope="row">At an appointment</th><td>Ask whether the knee joint itself needs evaluation.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Ultrasound probe positioned behind a bent knee during an examination" /><figcaption>Illustrative examination setup, not a patient scan.</figcaption></figure></section>
<section><h2>A sudden change is a different question</h2>
<p>Fluid from a ruptured cyst can cause calf pain and swelling that resemble a deep vein thrombosis. Do not use a home squeeze test or massage the calf. Sudden or worsening calf swelling, redness or warmth warrants urgent assessment; breathlessness or chest pain alongside leg symptoms is an emergency. Even a previously confirmed cyst does not rule out a new problem.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Posterior knee landmarks for describing fullness" /></figure></section>

<p>Related reading: <Link to="/guides/meniscus-knee-pain-location-chart">Meniscus knee pain location chart</Link>. For a closer look, see <Link to="/guides/kneecap-swelling-vs-whole-knee">Swelling Over the Kneecap vs Around the Whole Knee</Link>.</p>
</> }};
