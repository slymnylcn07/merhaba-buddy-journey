import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
const heroImage = "/images/product-stories/heated-wrap-closeup-fit.webp";
const photo0 = "/images/product-stories/heated-wrap-home-lounge.webp";
import photo1 from "@/assets/article-photos/winter-details/clean-heated-knee-wrap.webp";
const photo2 = "/images/product-stories/heated-wrap-workday.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "clean-heated-knee-wrap",
  title: "How to Clean a Heated Knee Wrap Without Damaging the Electronics",
  metaTitle: "How to Clean a Heated Knee Wrap Safely",
  metaDescription: "Sort washable liners from wipe-only electronics and check the care label, charging port and seams before reconnecting a heated knee wrap.",
  intro: "Switch the unit off, disconnect external power and let it cool.",
  quickAnswer: "Separate what the maker explicitly calls washable from what only looks like fabric. A soft textile panel can contain wiring; a detachable cable does not necessarily make the rest machine washable.",
  seoTags: "how to clean heated knee wrap, washable heating pad liner",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Can I put the wrap inside a laundry bag?", answer: "A bag does not waterproof electronics. Use a machine only for parts explicitly labeled machine washable." },
    { question: "If the USB cable unplugs, is the textile part washable?", answer: "Not necessarily. Wiring, a heating element or a battery may remain inside the fabric. Find the care instructions for the exact model and distinguish a removable washable cover from the powered wrap underneath." },
    { question: "What if liquid reached the charging port?", answer: "Do not reconnect it to see whether it still works. Leave it disconnected and ask the manufacturer about inspection or replacement. A dry surface does not establish that the connector and internal components are dry." },
  ],
  sources: [{"title":"HK 45 instructions, cleaning and maintenance (example for this model only)","publisher":"Beurer","url":"https://pim.beurer.com/images/attribut/07.100.977_HK45_2021-10-22_01_IM1_BEU.pdf"},{"title":"Heat and ice treatment","publisher":"Gloucestershire Hospitals NHS","url":"https://www.gloshospitals.nhs.uk/your-visit/patient-information-leaflets/ice-and-heat-treatment/"}],
  content: <>
<section><h2>Identify the parts first</h2>
<p>Locate the care label and find the instructions for the exact model. List the controller, charge port, main wrap and any removable liner. If the instructions say only the liner can be washed, that is not permission to immerse the wrap. Do not take apart a sealed unit to reach a stain.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="USB heated wrap used at home" /></figure></section>
<section><h2>Match the cleaning method to the part</h2>
<p>Remove a liner only as directed. Follow the specified temperature, detergent and drying directions for that part. For a wipe-only housing, use the manufacturer's method and keep fluid away from openings. Avoid sprays, steam, bleach, vigorous wringing and heated drying unless the maker expressly permits them. A clean-looking port can still contain moisture.</p>
<ArticleTable caption="How to Clean a Heated Knee Wrap Safely"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Care label</th><td>Confirm the instructions match this model.</td></tr><tr><th scope="row">Removable liner</th><td>Wash separately only if authorized.</td></tr><tr><th scope="row">Electrical housing</th><td>Never infer immersion safety from a fabric cover.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Unplugged cable and cloth beside a fabric knee wrap" /></figure></section>
<section><h2>Check before reconnecting</h2>
<p>Lay the parts out so you can see the port, cable entry and seams. Do not reconnect a damp unit to see if it works. Fraying, discoloration, an unusual odor, or heat in an unexpected spot calls for stopping use and contacting the supplier. If no care instructions can be found, ask for them with the model number before improvising.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Heated wrap with textile and powered components" /></figure></section>

<p>Related reading: <Link to="/guides/infrared-vs-heating-pads">Infrared vs heating pads</Link>; <Link to="/guides/gifts-for-parents-with-knee-pain">Practical Gifts for Parents With Knee Pain: Comfort, Easy Use, and Thoughtful Choices</Link>.</p>
</> }};
