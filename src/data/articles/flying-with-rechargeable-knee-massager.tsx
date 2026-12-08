import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-airplane-sitting-posture.jpg";
import photo0 from "@/assets/article-airplane-sitting-posture.jpg";
import photo1 from "@/assets/article-photos/winter-details/flying-with-rechargeable-knee-massager.webp";
const photo2 = "/images/product-stories/massager-closeup-comfort.webp";

export const guide: ArticleExport = {cta: "", article: {
  slug: "flying-with-rechargeable-knee-massager",
  title: "Can You Fly With a Rechargeable Knee Massager? A US Packing Checklist",
  metaTitle: "Flying With a Rechargeable Knee Massager: Packing Rules",
  metaDescription: "Check US battery guidance, heating elements, carry-on rules and airline approval before packing a rechargeable knee massager for a flight.",
  intro: "Photograph the model number and battery rating before packing.",
  quickAnswer: "Treat a rechargeable knee massager as a battery-powered device, not just clothing. Check the battery label, the airline's policy and whether the device generates heat. Permission to carry it is not permission to switch it on in flight.",
  seoTags: "knee massager carry on, flying with heated knee wrap, lithium battery massager plane",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Is my USB cable proof that the battery is small enough?", answer: "No. A connector identifies neither battery energy nor carrier approval. Use the battery specification." },
    { question: "What if the airline takes my carry-on at the gate?", answer: "Tell staff you are carrying a rechargeable device and identify any separate battery or power bank. Spare lithium batteries must stay in the cabin under US FAA rules. Ask staff how to handle the device itself before handing over the bag." },
    { question: "Can I use the heat function during the flight if the wrap was allowed through security?", answer: "Permission to carry a device is not permission to operate it on board. Check the carrier's policy for powered heating devices before departure and follow the crew's instructions. Plan the trip without relying on being able to use it." },
    { question: "The wrap lists milliamp-hours but the airline asks for watt-hours. What else do I need?", answer: "You need the battery's nominal voltage as well as its capacity. Divide milliamp-hours by 1,000 to get amp-hours, then multiply by the nominal volts. Do not substitute the charger output voltage; ask the maker if the battery label is unclear." },
  ],
  sources: [{"title":"PackSafe: portable electronic devices containing batteries","publisher":"Federal Aviation Administration","url":"https://www.faa.gov/hazmat/packsafe/portable-electronic-devices-with-batteries"},{"title":"Knee pain: causes, self-care and when to get help","publisher":"NHS","url":"https://www.nhs.uk/conditions/knee-pain/"}],
  content: <>
<section><h2>Read the battery label</h2>
<p>Watt-hours describe energy; milliamp-hours alone do not. If only voltage and capacity are printed, watt-hours equal the battery's nominal volts times amp-hours. Do not use the voltage on the USB charger as the battery voltage. If the label is unreadable, ask the maker for the specification rather than guessing at the gate.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Diagram showing an airplane passenger with the knee held in a bent position" /></figure></section>
<section><h2>Pack for an unexpected gate check</h2>
<p>US FAA guidance favors carrying portable lithium devices in the cabin. Spare lithium batteries belong in carry-on, with terminals protected. Protect the device from damage and accidental switching. If cabin baggage is taken at the gate, tell staff about the device and remove any spares. Heating equipment can be subject to additional restrictions; obtain specific instructions from the carrier rather than assuming that turning the device off is always sufficient.</p>
<ArticleTable caption="Flying With a Rechargeable Knee Massager: Packing Rules"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Before booking</th><td>Ask about transport and onboard use separately.</td></tr><tr><th scope="row">Packing</th><td>Protect terminals on spares and prevent accidental activation.</td></tr><tr><th scope="row">Gate check</th><td>Identify the device and retain spare batteries in the cabin.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Cordless wrap and clothing beside an open carry-on bag" /></figure></section>
<section><h2>Ask the airline a precise question</h2>
<p>Give the model, battery rating, whether the battery is removable and that it includes a heating element. Check each carrier on a connecting itinerary. Ask separately about onboard use. Do not travel with a swollen, damaged or recalled battery that could generate dangerous heat. A seatbelt sign or a flight attendant's instruction takes precedence over a comfort routine.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="A rechargeable knee device of the kind that needs a battery label check" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pain-after-flights">Knee pain after flights</Link>. For a closer look, see <Link to="/guides/clean-heated-knee-wrap">How to Clean a Heated Knee Wrap Safely</Link>.</p>
</> }};
