import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/wave-3/knee-xray-vs-mri-vs-ultrasound.webp";
import photo0 from "@/assets/article-inline-knee-arthritis-symptoms.jpg";
import photo1 from "@/assets/article-photos/winter-details/joint-space-narrowing-knee-xray.webp";
import photo2 from "@/assets/article-kneecap-anatomy-side.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "joint-space-narrowing-knee-xray",
  title: "What Does Joint Space Narrowing Mean on a Knee X-Ray?",
  metaTitle: "Joint Space Narrowing on a Knee X-Ray: What It Means",
  metaDescription: "Read a knee X-ray report that mentions medial or patellofemoral joint space narrowing and prepare a useful question for your clinician.",
  intro: "Medial means the inner side; lateral means the outer side.",
  quickAnswer: "Joint space narrowing means the distance between bone surfaces looks reduced on that image. An X-ray shows bone well but does not display the cartilage itself as a measured strip. The phrase alone neither grades your pain nor decides treatment.",
  seoTags: "joint space narrowing knee X-ray, medial compartment narrowing meaning",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does narrowing mean surgery is next?", answer: "No. Imaging is one part of the picture alongside symptoms, examination, goals and response to appropriate care." },
    { question: "Does the dark gap on an X-ray show the cartilage itself?", answer: "No. The image shows the outline of the bones; the space between them is an indirect clue about tissues that are not directly outlined there. Ask which compartment is being described rather than reading the gap as a pain score." },
    { question: "Why does the report mention whether I was standing?", answer: "Loading and positioning can change how the joint space appears. When comparing films taken years apart, ask whether both used comparable views and positioning before interpreting a difference as progression." },
  ],
  sources: [{"title":"Arthritis and diagnostic imaging","publisher":"ACR and RSNA, RadiologyInfo","url":"https://www.radiologyinfo.org/en/info/arthritis"},{"title":"Osteoarthritis Symptoms, Causes, and Risk Factors","publisher":"National Institute of Arthritis and Musculoskeletal and Skin Diseases","url":"https://www.niams.nih.gov/health-topics/osteoarthritis"}],
  content: <>
<section><h2>Decode the location</h2>
<p>Patellofemoral refers to the joint between kneecap and thighbone. If the report describes medial compartment narrowing, it refers to a particular part of the knee, not a statement that the whole joint is worn away. Look at the side named in the report, too.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="A side-by-side visual comparison of knee osteoarthritis and rheumatoid arthritis symptoms, including load-related pain versus inflammatory joint symptoms" /></figure></section>
<section><h2>Ask which views are comparable</h2>
<p>Standing versus non-weight-bearing views, knee position and the direction of the beam can change how the space appears. A clinician comparing two studies considers the technique and the rest of the findings. Progression should not be inferred by holding two phone photographs of different views next to one another.</p>
<ArticleTable caption="Joint Space Narrowing on a Knee X-Ray: What It Means"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Medial</th><td>Inner compartment toward the other leg.</td></tr><tr><th scope="row">Patellofemoral</th><td>Kneecap and its contact with the thighbone.</td></tr><tr><th scope="row">Weight-bearing</th><td>Describes how the image was acquired.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Illustrative comparison of wider and narrower knee joint spaces, not patient X-rays" /><figcaption>Schematic comparison, not clinical X-rays or a grading scale.</figcaption></figure></section>
<section><h2>Translate it into a visit question</h2>
<p>Suppose a report notes mild medial narrowing but the main limitation is a recent inability to straighten after a fall. Tell the clinician about the sudden functional change rather than assuming the X-ray phrase explains it. Ask which findings match the examination and which may be incidental.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Side view of the kneecap relative to the thighbone" /></figure></section>

<p>Related reading: <Link to="/guides/knee-osteoarthritis-vs-rheumatoid-arthritis">Knee osteoarthritis vs rheumatoid arthritis</Link>. For a closer look, see <Link to="/guides/knee-mri-report-glossary">Knee MRI Report Glossary: Effusion, Chondrosis and More</Link>.</p>
</> }};
