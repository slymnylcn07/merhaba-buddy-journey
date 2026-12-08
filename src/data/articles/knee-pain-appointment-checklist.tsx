import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import { WinterWorksheet } from "@/components/WinterWorksheet";
import heroImage from "@/assets/article-hero-knee-pain-getting-up-sitting.jpg";
import photo0 from "@/assets/article-section-stiffness-pattern-knee.jpg";
import photo1 from "@/assets/article-photos/winter-details/knee-pain-appointment-checklist.webp";
import photo2 from "@/assets/article-section-standup-sequence.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-pain-appointment-checklist",
  title: "Knee Pain During Stairs, Squats or Sitting: A Printable Appointment Checklist",
  metaTitle: "Knee Pain Appointment Checklist: Stairs, Squats and Sitting",
  metaDescription: "Fill in or print a knee appointment checklist for stairs, squats and sitting. Record timing, location, changes in function and questions.",
  intro: "For stairs, is it stepping up, lowering the other foot or turning on the landing?",
  quickAnswer: "Bring one example of a difficult task, its timing and what you now do differently. A short visit sheet is meant to help you describe a symptom, not reproduce it in the waiting room.",
  seoTags: "knee pain appointment checklist, describing knee pain on stairs",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Do I need a perfect pain score?", answer: "No. A clear functional example can be useful even when a number is hard to choose." },
    { question: "If I only have a minute to explain why I came, what should I say first?", answer: "Start with the change that brought you in: “I used to walk down the stairs normally; since last week I need the rail.” Then give the side, onset and any injury. Keep the longer timeline on your sheet for follow-up questions." },
    { question: "Do I need to repeat an activity that hurts so I can demonstrate it?", answer: "No. Describe it in ordinary terms and let the clinician decide what is safe to examine. If you already have records, list what you tried and how you responded rather than provoking symptoms to make your notes more precise." },
  ],
  sources: [{"title":"Activity diary guidance","publisher":"Cambridge University Hospitals","url":"https://www.cuh.nhs.uk/patient-information/activity-diary/"},{"title":"Knee pain and when to get help","publisher":"NHS","url":"https://www.nhs.uk/symptoms/knee-pain/"},{"title":"Osteoarthritis","publisher":"National Institute of Arthritis and Musculoskeletal and Skin Diseases","url":"https://www.niams.nih.gov/health-topics/osteoarthritis"}],
  content: <>
<section><h2>Choose the right part of the task</h2>
<p>For a squat, is it lowering, holding or rising? For sitting, does the ache build while seated or appear on the first steps afterward? These distinctions take fewer words than a list of every exercise you have tried.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Illustration showing common knee stiffness and pain patterns after prolonged sitting" /></figure></section>
<section><h2>Record something another person could observe</h2>
<p>Used the rail and took one step at a time is easier to interpret than knee felt weak. If an episode involved a fall, a twist, rapid swelling, giving way or loss of movement, put that near the top. Note the medicines or aids already used and any existing surgical restrictions rather than guessing which detail matters.</p>
<ArticleTable caption="Knee Pain Appointment Checklist: Stairs, Squats and Sitting"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Stairs</th><td>Direction, rail and number of steps.</td></tr><tr><th scope="row">Squat</th><td>Lowering, holding or standing back up.</td></tr><tr><th scope="row">Sitting</th><td>Minutes seated versus the first steps afterward.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Patient sharing written questions during an appointment" /></figure></section>
<section><h2>Leave room for the answer</h2>
<p>Write one question about function: how can I manage the stairs to my apartment while we assess this? Before leaving, record what to do if the pattern changes and whom to contact. New severe injury, a hot red knee with fever, or inability to bear weight needs appropriate prompt care, not a routine appointment checklist.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Step-by-step sit-to-stand sequence for knee comfort after sitting" /></figure></section>
<WinterWorksheet kind="visit" />
<p>Related reading: <Link to="/guides/knee-pain-getting-up-after-sitting">Knee pain getting up after sitting</Link>. For a closer look, see <Link to="/guides/knee-pain-diary-printable">7-Day Knee Pain Diary: Printable Tracker and Example</Link>.</p>
</> }};
