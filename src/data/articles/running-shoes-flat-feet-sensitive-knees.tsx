import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-photos/wave-3-66-70/running-shoe-fit-check.webp";
import photo0 from "@/assets/article-photos/wave-3-66-70/running-shoe-fit-check.webp";
import photo1 from "@/assets/article-photos/winter-details/running-shoes-flat-feet-sensitive-knees.webp";
import photo2 from "@/assets/article-photos/wave-3-66-70/running-shoe-platform-stability.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "running-shoes-flat-feet-sensitive-knees",
  title: "Running Shoes for Flat Feet and Sensitive Knees: Stability, Width or an Insole?",
  metaTitle: "Running Shoes for Flat Feet and Sensitive Knees",
  metaDescription: "Compare width, stability features and orthotic depth when choosing running shoes for flat feet and sensitive knees. Includes a two-pair fitting trial.",
  intro: "A pinky toe pushed into the upper while the heel feels secure suggests looking at forefoot shape or width first.",
  quickAnswer: "A low arch alone does not select a running shoe. Work out whether the immediate problem is a squeezed forefoot, an upper that lets the foot move, or lack of space for an insert you already use. Each points to a different fitting experiment.",
  seoTags: "running shoes for flat feet and bad knees, stability shoes for flat feet, orthotic shoe depth",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Should every flat-footed runner buy motion-control shoes?", answer: "No. A footprint does not establish a treatment need. Fit, comfort, prescribed orthoses and the runner's own history all matter." },
    { question: "How do I tell a narrow shoe from an arch shape that doesn't suit me?", answer: "Look at where you feel pressure. Squeezing across the forefoot points you toward trying a different width; a distinct ridge under the arch suggests comparing footbed shapes. Keep your sock and shoe length the same when comparing the two." },
    { question: "Should I change my insole and shoe on the same run?", answer: "If possible, compare one change at a time. Start with the shoe and insert combination you already know, then try the alternative in comparable conditions. Otherwise a better or worse run tells you little about which change mattered." },
    { question: "Is my old running-shoe size a reliable starting point across brands?", answer: "Use it to request a first pair, not as your final decision. Try both feet, check where the widest part of your foot meets the upper and compare the neighboring width. The same printed size can fit differently across models." },
  ],
  sources: [{"title":"10 points of proper shoe fit","publisher":"American Orthopaedic Foot & Ankle Society","url":"https://www.footcaremd.org/resources/how-to-help/10-points-of-proper-shoe-fit/"},{"title":"Orthotics","publisher":"FootCareMD","url":"https://www.footcaremd.org/foot-and-ankle-treatments/injections---other-treatments/orthotics"},{"title":"Running Shoes for Preventing Lower-Limb Running Injuries in Adults","publisher":"Cochrane Database of Systematic Reviews via PubMed","url":"https://pubmed.ncbi.nlm.nih.gov/35993829/"}],
  content: <>
<section><h2>Width is not the same as guidance</h2>
<p>Buying a longer shoe may move the widest part of the shoe away from the widest part of your foot. A stability design changes features of the platform; it does not automatically create more room. Stand, walk and, if appropriate, jog briefly in both shoes rather than judging the arch silhouette on the shelf.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Running shoe fit check for toe room, heel hold, and lace security" /></figure></section>
<section><h2>Bring the piece you actually run in</h2>
<p>An orthotic takes up space. If it is intended to replace a removable liner, test that arrangement rather than stacking it over the liner. Look at the heel from behind: if it sits much higher and slips with each step, the new shoe may need more depth, not tighter laces. Take the socks you use on runs and check both feet. Shoe width labels are not interchangeable between models.</p>
<ArticleTable caption="Running Shoes for Flat Feet and Sensitive Knees"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Toe pressure</th><td>Compare forefoot shapes in the same length.</td></tr><tr><th scope="row">Heel lifts with orthotic</th><td>Look for usable depth and a removable liner.</td></tr><tr><th scope="row">Uncertain about support</th><td>Compare a stability and neutral model with similar fit.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Running shoes and their liners laid out for a width comparison" /></figure></section>
<section><h2>Choose a comparison you can interpret</h2>
<p>Try two pairs that differ on one main feature and use the same socks and insert. Note toe pressure, heel movement and whether running feels natural. A salesperson's observation of your arch is not a diagnosis of your knee symptoms. If an old comfortable shoe and several new options all provoke the same persistent pain, more shopping may not be the useful next step.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Runner testing heel security and platform stability on a stationary treadmill" /></figure></section>

<section><h2>A shop-floor example</h2>
<p>Say your current shoe has room in front of the longest toe, but the little toe rubs after twenty minutes. Trying the same model longer may leave the heel swimming. Compare a wider forefoot in the original length first. If that works until you add your orthotic, repeat the trial with a model that has more depth. That sequence tells you something actionable even if neither shoe goes home with you.</p>
<p>Now imagine there is no pressure or slipping at all, but the arch of a highly structured model feels like a ridge. Moving directly to a stronger guidance category may amplify the very sensation you dislike. Try another shape under the arch while keeping forefoot fit similar. Record three separate verdicts: room at the toes, heel security and comfort over a short permitted walk or jog. The most useful fitting notes are specific enough to explain why you rejected a pair.</p>
</section>
<p>Related reading: <Link to="/guides/can-running-shoes-cause-knee-pain">Can running shoes cause knee pain</Link>. For a closer look, see <Link to="/guides/max-cushion-vs-stability-running-shoes">Max-Cushion vs Stability Running Shoes for Sensitive Knees</Link>.</p>
</> }};
