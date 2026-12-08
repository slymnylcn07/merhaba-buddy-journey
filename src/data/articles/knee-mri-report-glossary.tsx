import type { ArticleExport } from "./types";
import { Link } from "react-router-dom";
import { ArticleTable } from "@/components/ArticleTable";
import heroImage from "@/assets/guide-thumbnails/wave-3/knee-xray-vs-mri-vs-ultrasound.webp";
import photo0 from "@/assets/guide-thumbnails/wave-3/knee-xray-vs-mri-vs-ultrasound.webp";
import photo1 from "@/assets/article-photos/winter-details/knee-mri-report-glossary.webp";
import photo2 from "@/assets/article-photos/wave-3-61-65/knee-injury-urgency-pathways.jpg";

export const guide: ArticleExport = {cta: "", article: {
  slug: "knee-mri-report-glossary",
  title: "Knee MRI Report Glossary: Effusion, Chondrosis and Other Common Terms",
  metaTitle: "Knee MRI Report Glossary: Effusion, Chondrosis and More",
  metaDescription: "Look up knee MRI terms such as effusion, chondrosis and marrow edema, then connect the radiologist's impression to questions for your visit.",
  intro: "The findings section works through individual structures.",
  quickAnswer: "Start with the impression, then look up the structure and the descriptor separately. Effusion describes fluid in the joint; chondrosis describes cartilage changes. Neither word, alone, tells you what is causing your symptoms.",
  seoTags: "knee MRI report glossary, chondrosis meaning, joint effusion knee MRI",
  publishedDate: "December 8, 2026",
  lastUpdated: "December 8, 2026",
  medicalReviewPending: true, heroImage,
  faqs: [
    { question: "Does degenerative mean the finding is causing pain today?", answer: "Not necessarily. The timing and examination help a clinician decide its relevance." },
    { question: "Which part of my MRI report should I bring questions about?", answer: "Start with the impression, where the radiologist summarizes the key findings, then look up any matching detail in the findings section. Bring the complete report, not just an isolated phrase, and say which activity or symptom prompted the scan." },
    { question: "Does “correlate clinically” mean the radiologist is unsure the scan worked?", answer: "Usually it means the imaging finding needs to be interpreted alongside the history and physical examination. Ask whether the location and timing match your symptoms and whether the finding changes the plan. It is not itself a diagnosis or an instruction to stop activity." },
  ],
  sources: [{"title":"Discussing radiology report results with your doctor","publisher":"ACR and RSNA, RadiologyInfo","url":"https://www.radiologyinfo.org/en/info/article-discussing-report-results"},{"title":"MRI of the knee","publisher":"ACR and RSNA, RadiologyInfo","url":"https://www.radiologyinfo.org/en/info/kneemr"},{"title":"Arthritis and diagnostic imaging","publisher":"ACR and RSNA, RadiologyInfo","url":"https://www.radiologyinfo.org/en/info/arthritis"},{"title":"About Your Knee","publisher":"American Academy of Orthopaedic Surgeons","url":"https://orthoinfo.aaos.org/globalassets/pdfs/about-your-knee.pdf"}],
  content: <>
<section><h2>Separate finding from conclusion</h2>
<p>The impression summarizes what the radiologist considers important in context. No acute osseous abnormality concerns a recent bone finding; it does not say every soft tissue is normal. Intact generally describes the particular structure in that sentence, not the whole knee.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo0} alt="Knee imaging in the context of a radiology report" /></figure></section>
<section><h2>Read three words in context</h2>
<p>Effusion describes joint fluid beyond what is expected. Chondral refers to articular cartilage, the surface covering the ends of bones. Marrow edema describes a signal pattern within bone, not a diagnosis that can be settled without clinical context. Note the location and accompanying words; do not strip a term out of a sentence that says no evidence of it.</p>
<ArticleTable caption="Knee MRI Report Glossary: Effusion, Chondrosis and More"><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th></tr></thead><tbody><tr><th scope="row">Effusion</th><td>Extra joint fluid; cause not specified.</td></tr><tr><th scope="row">Chondrosis</th><td>Cartilage changes; location matters.</td></tr><tr><th scope="row">Impression</th><td>The radiologist's summary, not a personalized activity prescription.</td></tr></tbody></ArticleTable>
<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo1} alt="Clinician reviewing images of a knee on a radiology monitor" /><figcaption>Illustrative reading-room scene, not an image from a patient report.</figcaption></figure></section>
<section><h2>Prepare a better follow-up</h2>
<p>Take the report and the symptom that matters most: for instance, catching after a twist or difficulty descending stairs. Ask which findings correlate with the examination, which require follow-up and whether the plan would change if the finding were absent. Instructions from the ordering clinician about urgent results should not wait for an online interpretation.</p>

<figure><img loading="lazy" decoding="async" className="w-full rounded-xl" src={photo2} alt="Three realistic care pathways after knee injury showing urgent trauma, prompt assessment for swelling and a milder improving pattern being monitored" /></figure></section>

<p>Related reading: <Link to="/guides/knee-injury-symptom-chart">Knee injury symptom chart</Link>; <Link to="/guides/knee-osteoarthritis-vs-rheumatoid-arthritis">Knee Osteoarthritis vs. Rheumatoid Arthritis: Symptoms, Tests, and Treatment Differences</Link>.</p>
</> }};
