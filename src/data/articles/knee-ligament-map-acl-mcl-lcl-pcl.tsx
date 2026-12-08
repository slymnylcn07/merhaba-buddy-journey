import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/diagram-knee-anatomy-bones-ligaments.jpg";
import photo0 from "@/assets/guide-thumbnails/winter-field/ligaments-landmarks.webp";
import photo1 from "@/assets/article-photos/winter-details/knee-ligament-map-acl-mcl-lcl-pcl.webp";
import photo2 from "@/assets/article-knee-joint-anatomy-clicking.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-ligament-map-acl-mcl-lcl-pcl",
  title: "ACL, MCL, LCL and PCL: A Plain-English Knee Ligament Map",
  metaTitle: "Knee Ligament Map: ACL, MCL, LCL and PCL",
  metaDescription: "Locate the ACL, PCL, MCL and LCL on a knee ligament map and distinguish deep crossing ligaments from the two side ligaments.",
  intro: "On a front view find the other knee first: the side toward it is medial.",
  quickAnswer: "Imagine two side restraints and two crossing restraints inside the knee. The MCL and LCL lie on the inner and outer sides. The ACL and PCL cross inside and help control motion between the shinbone and thighbone.",
  seoTags: "knee ligament map, ACL MCL LCL PCL diagram",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does inner knee pain prove an MCL injury?", answer: "No. Several structures share the region. Location, mechanism, examination and sometimes imaging are interpreted together." },
    { question: "Why are the ACL and PCL harder to see on a front-view diagram?", answer: "They cross inside the joint, between the femur and tibia. In a simplified front view one may hide the other; a cutaway is used to reveal their paths. The collateral ligaments run nearer the inner and outer edges instead." },
    { question: "Can the direction my knee twisted tell me exactly which ligament was injured?", answer: "It is useful history, not a reliable identification. Note whether your foot was planted, whether there was contact and what happened afterward. A clinician considers those details with examination findings rather than diagnosing from an arrow on a map." },
  ],
  sources: [{"title":"Common knee injuries and knee anatomy","publisher":"AAOS OrthoInfo","url":"https://www.orthoinfo.org/bodypart/kneelower-leg/common-knee-injuries/"},{"title":"About Your Knee","publisher":"American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/globalassets/pdfs/about-your-knee.pdf"}],
  content: <>
<section><h2>Orient yourself from the person's side</h2>
<p>The MCL spans the inner side between thighbone and shinbone. The LCL reaches the fibula on the outer side, not the kneecap. These names identify structures, not a home test for damage.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Front view of a left knee with the inner MCL, outer LCL and deep crossing ACL and PCL" /></figure></section>
<section><h2>Understand the crossing pair</h2>
<p>The ACL and PCL sit deep inside the joint. Anterior and posterior refer to orientation, not two tender spots you can reliably touch through the skin. The ACL helps resist forward movement of the shin relative to the thigh; the PCL helps resist backward movement. Real sports movements also combine rotation and load.</p>
<ArticleTable caption="Knee Ligament Map: ACL, MCL, LCL and PCL"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">MCL and LCL</th><td>Follow the side of the joint.</td></tr><tr><th scope="row">ACL and PCL</th><td>Cross deep between thighbone and shinbone.</td></tr><tr><th scope="row">Tendon</th><td>Joins muscle to bone, unlike a ligament joining bones.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Clinician holding a three-dimensional teaching model of the knee ligaments" /></figure></section>
<section><h2>Use the map to read, not diagnose</h2>
<p>A label in an MRI report or a clinician's drawing is easier to follow once you know inside, outside and deep. A blow or twist can involve more than one structure. Do not ask a friend to stress the knee to decide which ligament is injured. After injury, significant instability, inability to bear weight or rapid swelling warrants assessment.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Joint anatomy surrounding the knee ligaments" /></figure></section>

<p>Related reading: <Link to="/guides/knee-injury-symptom-chart">Knee injury symptom chart</Link>. For a closer look, see <Link to="/guides/where-is-knee-joint-line">Where Is the Knee Joint Line? Inner and Outer Landmarks</Link>.</p>
</> }};
