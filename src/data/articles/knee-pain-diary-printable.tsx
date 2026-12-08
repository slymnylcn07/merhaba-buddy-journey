import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import { WinterWorksheet } from "@/components/WinterWorksheet";
import heroImage from "@/assets/article-hero-knee-swelling-exercise.jpg";
import photo0 from "@/assets/article-knee-swelling-fluid.jpg";
import photo1 from "@/assets/article-photos/winter-details/knee-pain-diary-printable.webp";
import photo2 from "@/assets/article-knee-recovery-swelling.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-pain-diary-printable",
  title: "Knee Pain Diary: A Printable 7-Day Tracker With a Filled-In Example",
  metaTitle: "7-Day Knee Pain Diary: Printable Tracker and Example",
  metaDescription: "Print or fill in a seven-day knee pain diary. Track activity, changes in daily function and next-morning response with a completed example.",
  intro: "Choose an ordinary activity that already happens, such as the walk from the bus stop.",
  quickAnswer: "Record a task, when the knee changed and what happened to ordinary function afterward. One entry you can repeat daily is more useful than seven detailed scores without a single example of what you could or could not do.",
  seoTags: "knee pain diary printable, knee symptom tracker, seven day pain log",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Do I need to fill in every box?", answer: "No. Leave a gap if you do not remember. An honest blank is more useful than a reconstructed score." },
    { question: "What does a useful diary entry look like if I don't know my pain score?", answer: "“Walked to the bus stop; no trouble on the way there; needed the handrail coming home” records a task, timing and consequence. That is more useful than choosing a number you cannot remember the next day." },
    { question: "Should I record a day when the knee felt fine?", answer: "Yes, especially if you did something that had bothered it before. Recording an uneventful grocery trip gives you and your clinician a comparison day; a diary containing only bad days can hide how variable the week was." },
  ],
  sources: [{"title":"Activity diary guidance","publisher":"Cambridge University Hospitals","url":"https://www.cuh.nhs.uk/patient-information/activity-diary/"},{"title":"Knee pain: swelling, self-care, and warning signs","publisher":"NHS","url":"https://www.nhs.uk/symptoms/knee-pain/"}],
  content: <>
<section><h2>Start with a repeatable task</h2>
<p>Do not create a painful test just to produce a number. Describe the knee before the activity, during it if something changed, and later that day or the next morning. If you use a number scale, keep the same scale all week and add plain language so it means something beyond the number.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Concept illustration of fluid-related fullness around the knee after activity" /></figure></section>
<section><h2>A filled-in example</h2>
<p>Monday: walked from bus stop with groceries; right knee felt usual at first. Ache started near the last corner. At home I used the rail on the stairs. Tuesday morning I could use the stairs in my usual way. This entry does not prove groceries caused pain. It captures a starting point, a change in function and recovery. A quiet day belongs in the record too: unchanged after an ordinary walk is useful information.</p>
<ArticleTable caption="7-Day Knee Pain Diary: Printable Tracker and Example"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Activity</th><td>What did you actually do, and for roughly how long?</td></tr><tr><th scope="row">Function</th><td>Did you stop, use a rail or change the route?</td></tr><tr><th scope="row">Later</th><td>How was the same task that evening or the next morning?</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Weekly planner and pen beside walking shoes" /></figure></section>
<section><h2>Make the diary worth bringing</h2>
<p>At the end, circle the activity that repeatedly changed what you did. Mark the most unusual day separately instead of treating it as typical. Bring the sheet and a single question, for example whether a recurring next-day change should alter your plan. Do not wait to finish a week if a knee becomes hot and red with fever, suddenly cannot bear weight, or is badly swollen after injury.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Post-workout knee monitoring and recovery sequence" /></figure></section>
<WinterWorksheet kind="diary" />
<section><h2>Read the week without over-reading it</h2>
<p>A single worse evening after a busy Monday is an observation. Three notes describing the same difficulty on stairs after long commutes form a question worth bringing to a clinician. Neither pattern establishes which structure is involved. Look for counterexamples: did another equally long commute pass without a change? Was there an unusual workout, poor sleep or a different pair of shoes on the difficult days? You do not need to collect every conceivable factor. Add a detail only if it makes the entry easier to interpret.</p>
<p>Some people find frequent scoring draws more attention to symptoms than they want. One brief entry at a consistent time can be enough. If a clinician has supplied a specific diary or monitoring instruction, use theirs. This worksheet is optional and does not send information to the store or a care team.</p>
</section>
<p>Related reading: <Link to="/guides/knee-swelling-after-exercise">Knee swelling after exercise</Link>. For a closer look, see <Link to="/guides/knee-pain-appointment-checklist">Knee Pain Appointment Checklist: Stairs, Squats and Sitting</Link>.</p>
</> }};
