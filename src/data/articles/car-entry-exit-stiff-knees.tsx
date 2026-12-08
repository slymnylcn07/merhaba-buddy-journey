import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/article-hero-knee-pain-car-rides.jpg";
import photo0 from "@/assets/article-knee-compression-sitting.jpg";
import photo1 from "@/assets/article-photos/winter-details/car-entry-exit-stiff-knees.webp";
import photo2 from "@/assets/article-leg-position-driving.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "car-entry-exit-stiff-knees",
  title: "Getting In and Out of a Car With Stiff Knees: A Guide for Drivers and Passengers",
  metaTitle: "Getting In and Out of a Car With Stiff Knees",
  metaDescription: "Plan car entry and exit with stiff knees. Check door clearance, seat position and safe supports separately from readiness to drive.",
  intro: "Park on firm level ground where the door opens adequately without putting you in traffic.",
  quickAnswer: "Plan the space outside the door, the seat position and the order of the movement. A parked passenger-seat trial addresses a different problem from knee stiffness halfway through a long drive.",
  seoTags: "getting in and out of car with stiff knees, passenger seat transfer",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does a swivel cushion work for every car?", answer: "No. It can change sitting height, stability and restraint fit. Seek vehicle-specific advice before adding one." },
    { question: "Why is getting out harder in a tight parking space than on my driveway?", answer: "The door may not open far enough for you to turn and place both feet securely. Seat height is only one variable. When choosing a space, allow room on your exit side and consider the curb height as well as the width." },
    { question: "Does sitting sideways first mean I should ride in that position?", answer: "No. Sideways sitting is only part of entering a stationary vehicle. Once inside, face forward, adjust the seat and fasten the belt normally. If you cannot get into a safe travel position, seek individual transfer advice rather than improvising restraints." },
    { question: "What should I measure before buying an aid for getting into a car?", answer: "With the car parked on level ground, note the seat height, door opening and space between the sill and the seat. Bring those details and the vehicle model to an occupational therapist or mobility-equipment fitter before choosing an accessory." },
  ],
  sources: [{"title":"Falls: staying safe at home","publisher":"Guy's and St Thomas' NHS","url":"https://www.guysandstthomas.nhs.uk/health-information/falls/staying-safe-home"},{"title":"Patellofemoral Pain Syndrome","publisher":"OrthoInfo, American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/"}],
  content: <>
<section><h2>Prepare before approaching</h2>
<p>Check curb height, footwell clutter and whether moving the seat back creates more room. An open door can swing; do not assume it is a fixed grab rail. Use only supports designed for your vehicle and needs.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Illustration of a knee held in a bent car-seat position" /></figure></section>
<section><h2>Sit before turning if appropriate</h2>
<p>For many people it is simpler to back up until the seat is felt, lower onto it with a secure support, then move the legs into the footwell without twisting over one planted foot. Reverse the sequence to leave, with feet positioned securely before rising. Individual hip or knee precautions can change the method; follow your own therapist if you have surgical restrictions.</p>
<ArticleTable caption="Getting In and Out of a Car With Stiff Knees"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Outside</th><td>Check curb, door swing and walking-aid space.</td></tr><tr><th scope="row">Seat</th><td>Clear the footwell and set a manageable entry position.</td></tr><tr><th scope="row">Driving</th><td>Recheck pedal reach and individual clearance separately.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Passenger seated sideways at an open car door with feet on the ground" /></figure></section>
<section><h2>Do not confuse entry with fitness to drive</h2>
<p>A driver still needs safe reach to the pedals, steering wheel and controls after returning the seat to the driving position. Medication, pain, delayed braking or a brace can affect safety. If these are concerns, use the passenger seat and seek driving advice. Do not practice an emergency stop on public roads to decide for yourself.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Car seat position showing a comfortably bent knee reaching the pedals" /></figure></section>

<p>Related reading: <Link to="/guides/knee-pain-after-car-rides">Knee pain after car rides</Link>. For a closer look, see <Link to="/guides/chair-height-easier-sit-to-stand">Choosing a Chair for Easier Sit-to-Stand</Link>.</p>
</> }};
