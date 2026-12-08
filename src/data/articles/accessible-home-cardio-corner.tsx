import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/further-15/recumbent-vs-upright-bike-knees-hero.webp";
import photo0 from "@/assets/article-photos/further-15/recumbent-vs-upright-bike-knees-01.webp";
import photo1 from "@/assets/article-photos/winter-details/accessible-home-cardio-corner.webp";
import photo2 from "@/assets/article-photos/further-15/recumbent-vs-upright-bike-knees-03.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "accessible-home-cardio-corner",
  title: "How to Set Up a Home Cardio Corner When Getting On and Off Equipment Is Hard",
  metaTitle: "Accessible Home Cardio Setup: Getting On and Off",
  metaDescription: "Plan an accessible home cardio corner around approach, mounting, stop controls and the exit route, not just the machine footprint.",
  intro: "Start at the doorway.",
  quickAnswer: "Choose a machine by its approach and exit before its workout programs. You need room for your walking aid, a secure way to mount and a way out even when you feel more tired than when you started.",
  seoTags: "accessible home cardio setup, exercise machine transfer space",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Should I buy the smallest machine that fits the room?", answer: "Not necessarily. A compact footprint says little about the space needed by the person using it." },
    { question: "How can I try the layout before a machine arrives?", answer: "Mark the footprint on the floor, then add the manufacturer's required clearance. Walk the route to the spot where you get on and off. Check doors and drawers at full opening; a machine can fit inside the outline and still block the only safe approach." },
    { question: "Where should the controls and power cord go in a small cardio area?", answer: "You should be able to stop the machine from your exercise position. Route the cord according to the manual without crossing the entry path. Do not plan to step over a cable, storage bin or folded machine to reach the exit." },
  ],
  sources: [{"title":"Best Exercise Equipment for Arthritis","publisher":"Arthritis Foundation","url":"https://www.arthritis.org/health-wellness/healthy-living/physical-activity/other-activities/best-exercise-equipment-for-arthritis"},{"title":"Falls: staying safe at home","publisher":"Guy's and St Thomas' NHS","url":"https://www.guysandstthomas.nhs.uk/health-information/falls/staying-safe-home"}],
  content: <>
<section><h2>Trace the entire route</h2>
<p>Walk through the sequence of approaching, turning, sitting or stepping on, and leaving. A frame that fits against a wall may put the only safe mounting side against that wall. Mark the machine footprint and its required clearances with tape, then check the nearby furniture and the route to the light switch.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Older adult pedaling a recumbent exercise bike with back support and controlled forward pedal reach" /></figure></section>
<section><h2>Check what is actually stable</h2>
<p>A chair on casters, folding table and towel rail are not grab bars. Look for manufacturer-approved fixed supports and a stop control reachable in the working position. Bring any walking aid you use to a showroom trial. Plan where it will be parked and how you will reach it again without stepping over a pedal.</p>
<ArticleTable caption="Accessible Home Cardio Setup: Getting On and Off"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Approach</th><td>Clear the turning space on your usual side.</td></tr><tr><th scope="row">Mount</th><td>Identify a fixed support rated for the task.</td></tr><tr><th scope="row">Exit</th><td>Keep controls, aid and clear floor within reach.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Clear floor space between a doorway and a home exercise bike" /></figure></section>
<section><h2>Test the exit with equipment stopped</h2>
<p>A low-entry bike can be easier to approach but still have an awkward seat latch. An elliptical may have handrails but a high first pedal. Ask an occupational or physical therapist to help choose a setup if you need assistance transferring. Do not rehearse a risky transfer alone just to see whether the room plan works.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Gym staff explaining a recumbent bike seat adjustment and low entry path before use" /></figure></section>

<p>Related reading: <Link to="/guides/recumbent-vs-upright-bike-knees">Recumbent vs upright bike knees</Link>. For a closer look, see <Link to="/guides/chair-height-easier-sit-to-stand">Choosing a Chair for Easier Sit-to-Stand</Link>.</p>
</> }};
