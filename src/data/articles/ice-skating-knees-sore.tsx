import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/winter-field/ice-skating-knees-sore-hero.webp";
import photo0 from "@/assets/article-hero-post-exercise-knee-pain.jpg";
import photo1 from "@/assets/article-photos/winter-details/ice-skating-knees-sore.webp";
import photo2 from "@/assets/winter-field-equipment.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "ice-skating-knees-sore",
  title: "Knees Sore After Ice Skating? What to Notice About Stance, Stops and Falls",
  metaTitle: "Knees Sore After Ice Skating: Stance, Stops and Falls",
  metaDescription: "Separate knee soreness after laps or stopping drills from pain during a fall. Check rental fit and plan an appropriate next skating session.",
  intro: "Ten laps holding the barrier, a first lesson practicing stops and relaxed skating on a familiar rink are not the same load.",
  quickAnswer: "Separate an ache that builds over laps from pain that started in a fall. Holding a new skating stance and repeatedly practicing stops can feel demanding, but a sudden swollen or unstable knee after impact is a different situation.",
  seoTags: "sore knees after ice skating, knee pain stopping on skates",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Will knee pads prevent all skating injuries?", answer: "No. Padding can address some direct contact but cannot eliminate twisting injuries or compensate for poor stopping skills." },
    { question: "How can I tell if a longer session or a particular skating move bothered my knee?", answer: "Record when the discomfort started: during repeated turns in one direction, while braking or only after a long continuous session. Note any fall separately. Those are different stories even if all are described as sore knees after skating." },
    { question: "What if the soreness followed a fall rather than an ordinary session?", answer: "Do not use another lap to see whether it settles. Leave the ice safely and seek assessment if you cannot bear weight, swelling develops rapidly or the knee gives way. A direct impact deserves a different response from mild fatigue after practice." },
  ],
  sources: [{"title":"Winter sports injury prevention","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/staying-healthy/winter-sports-injury-prevention/"},{"title":"Knee pain and when to get help","publisher":"NHS","url":"https://www.nhs.uk/symptoms/knee-pain/"},{"title":"Exercise-induced hypoalgesia in people with knee osteoarthritis","publisher":"PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/27518487/"}],
  content: <>
<section><h2>Count the unusual part of the session</h2>
<p>Recall what happened just before the knee changed. Did you remain in one deep crouch, favor one direction, or repeatedly stand up after falls? Describe the sequence rather than testing it again at home.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Active adult checking the knee after a workout during a calm recovery period" /></figure></section>
<section><h2>Discuss fit at the rental counter</h2>
<p>A foot sliding around inside a rental boot can make every turn feel uncertain. Ask staff to check size and fastening. Do not overtighten until the foot goes numb. A novice who cannot yet slow down reliably needs a lesson and an uncrowded practice space, not simply different padding.</p>
<ArticleTable caption="Knees Sore After Ice Skating: Stance, Stops and Falls"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">After repeated laps</th><td>Note total skating time before symptoms.</td></tr><tr><th scope="row">During a stop</th><td>Identify direction and technique.</td></tr><tr><th scope="row">After impact</th><td>Prioritize injury assessment when function changes.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Recreational skater with bent knees beside a rink barrier" /></figure></section>
<section><h2>Plan the next visit from ordinary function</h2>
<p>If walking and stairs are still clearly worse, a busy public session is a poor place to test recovery. Seek assessment after a significant fall, rapid swelling, inability to bear weight or locking. After a minor, settling ache, consider a shorter supported lesson with breaks and a clear stopping point rather than trying to make up lost laps.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Skates at a winter recreation center" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pain-after-exercise">Knee pain after exercise</Link>. For a closer look, see <Link to="/guides/knee-pain-appointment-checklist">Knee Pain Appointment Checklist: Stairs, Squats and Sitting</Link>.</p>
</> }};
