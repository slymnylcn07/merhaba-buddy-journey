import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/next-15/elliptical-knee-pain-hero.webp";
import photo0 from "@/assets/article-photos/next-15/elliptical-knee-pain-01.webp";
import photo1 from "@/assets/article-photos/winter-details/elliptical-vs-stationary-bike-stiff-knees.webp";
import photo2 from "@/assets/article-photos/further-15/recumbent-vs-upright-bike-knees-01.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "elliptical-vs-stationary-bike-stiff-knees",
  title: "Elliptical vs Stationary Bike: Which Is Easier to Start With on a Stiff Day?",
  metaTitle: "Elliptical vs Stationary Bike on a Stiff-Knee Day",
  metaDescription: "Compare an elliptical and stationary bike by access, balance, pedal arc and stiffness before choosing an indoor session.",
  intro: "On an elliptical, note the lowest pedal height and which handhold stays fixed.",
  quickAnswer: "Compare the first minute and the last step off, not calorie displays. A bike provides a seat but needs a comfortable pedal arc. An elliptical keeps you standing and can require a high step up even before the workout begins.",
  seoTags: "elliptical vs stationary bike stiff knees, exercise equipment knee stiffness",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I compare level 3 on both machines?", answer: "No. Resistance settings are machine-specific. Compare tolerable movement and effort instead." },
    { question: "Which machine should I try first if mounting equipment is the difficult part?", answer: "Compare the entry before comparing exercise. A high elliptical pedal and a high bike crossbar present different obstacles. Ask staff to show you a stationary, supported way to get on and off; consider a step-through model if the entry is the limiting factor." },
    { question: "Why does the elliptical feel different when my knee barely notices the bike?", answer: "The bike supports your body on a seat, whereas on the elliptical you stand and follow a fixed stride path. Compare how you tolerate the start, middle and end of a short trial. A comfortable seat setup does not automatically translate into a comfortable stride." },
  ],
  sources: [{"title":"Choosing exercise equipment for arthritis","publisher":"Arthritis Foundation","url":"https://www.arthritis.org/health-wellness/healthy-living/physical-activity/other-activities/best-exercise-equipment-for-arthritis"},{"title":"Effects of Stationary Bikes and Elliptical Machines on Knee Joint Kinematics during Exercise","publisher":"Medicina via PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/38541224/"}],
  content: <>
<section><h2>Check access first</h2>
<p>On a bike, inspect step-through height, seat stability and how to reach the pedals without twisting. If either transfer is unsafe, do not trial the workout alone. A recumbent design is another configuration, not an automatic fit for everyone.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Shoes resting centrally on the separate broad pedals of an elliptical trainer" /></figure></section>
<section><h2>Compare motion before resistance</h2>
<p>On the bike, a very low seat can crowd the knee at the top; too far away can make you reach. The elliptical has a guided stride that may feel natural on one model and awkward on another. Keeping the resistance light does not solve a stride that does not fit. Ask staff to adjust the bike or show you another machine.</p>
<ArticleTable caption="Elliptical vs Stationary Bike on a Stiff-Knee Day"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Bike</th><td>Seat supports body weight; pedal arc must fit.</td></tr><tr><th scope="row">Elliptical</th><td>Standing motion requires safe access and balance.</td></tr><tr><th scope="row">Either</th><td>Stop if pain changes your movement.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Stationary bike and elliptical trainer showing seated and standing positions" /></figure></section>
<section><h2>Choose for the actual day</h2>
<p>If the limiting issue is balance while standing, a well-fitted seated option may be simpler. If sitting and deep bending are uncomfortable, the seated machine is not necessarily easier. Check how ordinary tasks feel afterward rather than trying to match time, level or distance between machines. An acutely hot, swollen or injured knee is not an equipment-comparison day.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Older adult pedaling a recumbent exercise bike with back support and controlled forward pedal reach" /></figure></section>

<p>Related reading: <Link to="/guides/elliptical-knee-pain">Elliptical knee pain</Link>. For a closer look, see <Link to="/guides/accessible-home-cardio-corner">Accessible Home Cardio Setup: Getting On and Off</Link>.</p>
</> }};
