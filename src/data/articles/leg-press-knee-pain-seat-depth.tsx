import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-knee-stress-leg-press.jpg";
import photo0 from "@/assets/article-knee-bending-motion.jpg";
import photo1 from "@/assets/guide-thumbnails/winter-field/leg-press-knee-pain-seat-depth-field.webp";
import photo2 from "@/assets/article-knee-flexion-range.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "leg-press-knee-pain-seat-depth",
  title: "Leg Press With Sensitive Knees: Seat Position, Depth and Foot Placement",
  metaTitle: "Leg Press for Sensitive Knees: Seat, Depth and Feet",
  metaDescription: "Set the leg press seat, choose a controllable depth and check foot contact. Learn why a particular stance is not a universal knee fix.",
  intro: "A seated selectorized press moves differently from a loaded sled.",
  quickAnswer: "Set the machine for a comfortable start and return before choosing a training load. Your feet should contact the platform securely and your back should remain supported throughout the range you use.",
  seoTags: "leg press knee pain seat position, leg press depth",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [{ question: "Is this the same as a leg extension?", answer: "No. A press pushes against a platform using multiple joints. A leg extension moves the lower leg against a pad." }],
  sources: [{"title":"Seated leg press with weight machine","publisher":"Mayo Clinic","url":"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/leg-press/vid-20084684"}],
  content: <>
<section><h2>Identify the type of machine</h2>
<p>Learn the stops, seat latch and release mechanism with a qualified instructor. The unloaded carriage on a sled may already be substantial. If getting into or out of the machine is difficult, do not rely on holding a moving platform in place to climb out.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Illustration of knee bending in the return phase" /></figure></section>
<section><h2>Adjust the seat before your feet</h2>
<p>Sit back against the pad and check the starting bend. A seat very close to the platform can force a cramped return. If your pelvis rolls away from the support or your heels lift as the platform returns, reduce depth or review seat position with the instructor. A high or wide foot position does not automatically protect an injured knee.</p>
<ArticleTable caption="Leg Press for Sensitive Knees: Seat, Depth and Feet"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Seat notch</th><td>Start where the back remains supported.</td></tr><tr><th scope="row">Depth</th><td>End the return before control is lost.</td></tr><tr><th scope="row">Feet</th><td>Maintain secure contact, not a universal stance width.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Leg Press for Sensitive Knees: Seat, Depth and Feet checklist: Seat notch, Depth, Feet" /></figure></section>
<section><h2>Make the first repetitions informative</h2>
<p>Use a controllable load, press smoothly without snapping the knees into a stop, and return within the range you can manage. Record seat notch and range alongside load. If a particular point causes sharp pain, stop; moving the feet around between heavy repetitions is not a diagnostic test.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Illustrated knee flexion range" /></figure></section>

<p>Related reading: <Link to="/guides/leg-extension-knee-pain">Leg extension knee pain</Link>. For a closer look, see <Link to="/guides/elliptical-vs-stationary-bike-stiff-knees">Elliptical vs Stationary Bike on a Stiff-Knee Day</Link>.</p>
</> }};
