import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-prepatellar-bursitis.jpg";
import photo0 from "@/assets/article-bursa-anatomy.jpg";
import photo1 from "@/assets/article-photos/winter-details/kneecap-swelling-vs-whole-knee.webp";
import photo2 from "@/assets/article-knee-pressure-bursitis.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "kneecap-swelling-vs-whole-knee",
  title: "Swelling Over the Kneecap vs Around the Whole Knee: A Visual Guide",
  metaTitle: "Swelling Over the Kneecap vs Around the Whole Knee",
  metaDescription: "Compare swelling directly over the kneecap with general joint fullness. Learn what to record and which changes need urgent assessment.",
  intro: "Compare the front and side while resting comfortably.",
  quickAnswer: "A pocket of swelling directly over the kneecap and fullness around the entire joint are different descriptions. Neither appearance is a diagnosis. The timing, injury history, warmth, illness and ability to move or bear weight matter more than resemblance to a picture.",
  seoTags: "swelling over kneecap vs whole knee, prepatellar swelling vs joint effusion",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does a small patch mean it is harmless?", answer: "No. Size alone cannot exclude infection or injury. Warmth, illness and rapid change matter even with a small area." },
    { question: "What details distinguish a bump over the kneecap from a generally puffy knee?", answer: "Describe its boundaries rather than naming it: for example, a raised area directly over the kneecap versus fullness on both sides that changes the outline of the whole knee. Add when it appeared and whether bending or walking changed." },
    { question: "Should I press on the swelling to find out what is inside?", answer: "No. A description and an ordinary photograph are enough to bring to an appointment. A rapidly swollen knee after injury, or a hot red knee with fever or feeling unwell, needs prompt medical assessment rather than a home pressure test." },
  ],
  sources: [{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"Knee pain and when to get help","publisher":"NHS","url":"https://www.nhs.uk/symptoms/knee-pain/"}],
  content: <>
<section><h2>Look at the outline without pressing</h2>
<p>A localized mound at the surface is different from losing the usual hollows around the patella. Note whether the ankle or calf is also changing. Do not squeeze a lump to decide whether it contains fluid, and do not try to drain it. Bursae and the joint are separate structures; both can become symptomatic for different reasons.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Anatomical view of knee joint showing bursa sacs positioned between bone and soft tissue" /></figure></section>
<section><h2>Record the time course</h2>
<p>Swelling immediately after a fall tells a different story from gradual puffiness after repeated kneeling. An unchanged photograph cannot answer either question. Record when you first noticed the change, whether it is growing, and whether ordinary bending or walking changed. You can also note cuts, recent illness or recent procedures for the clinician.</p>
<ArticleTable caption="Swelling Over the Kneecap vs Around the Whole Knee"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Front pocket</th><td>Describe its borders in relation to the kneecap.</td></tr><tr><th scope="row">Diffuse fullness</th><td>Note loss of normal contours and movement.</td></tr><tr><th scope="row">Calf involvement</th><td>Mention it explicitly rather than calling it all knee swelling.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Schematic comparison of localized kneecap swelling and broader knee fullness" /><figcaption>Illustration of two swelling patterns, not a way to identify their cause.</figcaption></figure></section>
<section><h2>When not to wait for a comparison photo</h2>
<p>Seek urgent assessment for a red, hot, painful knee with fever or illness, or severe swelling and inability to bear weight after trauma. New calf swelling or pain needs prompt assessment too. Do not massage, warm or compress an unexplained swelling to see which structure is involved.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Visualization of knee pressure during kneeling showing stress on the front bursa area" /></figure></section>

<p>Related reading: <Link to="/guides/knee-bursitis-guide">Knee bursitis guide</Link>. For a closer look, see <Link to="/guides/bakers-cyst-behind-knee">Baker's Cyst: The Pocket Behind the Knee</Link>.</p>
</> }};
