import { Link } from "react-router-dom";
import { InfoBox, TipsList } from "@/components/ArticleCallouts";

import heroImage from "@/assets/hero-knee-clicking-v2.svg";
import sectionBendingSquatting from "@/assets/article-section-bending-squatting-motion.jpg";
import sectionClickingStairs from "@/assets/article-knee-clicking-stairs-up-down.webp";
import sectionStraighteningLeg from "@/assets/article-knee-clicking-straightening-leg.webp";
import sectionReduceClickingTips from "@/assets/article-section-reduce-clicking-tips.jpg";

export const kneeClickingWhenWalking = {
  article: {
    slug: "knee-clicking-when-walking",
    title: "Knee Clicking When Walking or Bending: Why It Happens & What It Means",
    subtitle: "Separate clicking during walking, bending, straightening, squatting, and stairs by the symptoms that accompany it",
    intro: "A knee may click when walking, bending, straightening, squatting, or using stairs for several reasons, and the sound alone cannot identify one cause. This guide separates each movement pattern, explains why pain and swelling matter more than the noise, and shows when clicking deserves an assessment.",
    metaTitle: "Knee Clicking When Walking or Squatting: Why It Happens",
    metaDescription: "Does your knee click with every step or only as you rise from a squat? Compare painless sounds with painful clicking, swelling and locking.",
    heroImage: heroImage,
    publishedDate: "March 3, 2026",
    lastUpdated: "December 21, 2026",
    nextSlug: "why-do-my-knees-crack-or-pop",
    nextTitle: "Why Do My Knees Crack or Pop?",
    content: (
      <>
        <InfoBox title="Quick answer">
          <p>
            <strong>Knee clicking during walking, bending, or squatting is common</strong>, and the sound alone does not prove damage. Pay more attention to the pattern around it. Clicking without pain, swelling, catching, or loss of function often needs no treatment. Clicking with <strong>pain, swelling, true locking, instability, reduced movement, or a recent injury</strong> deserves an assessment.
          </p>
        </InfoBox>

        <p>
          Knee clicking during everyday movement is common and often misunderstood. A sound does not confirm that something is damaged, but it also cannot identify one harmless mechanism with certainty. If your knee clicks without pain or loss of function, our guide on <Link to="/guides/why-do-my-knees-crack-or-pop" className="text-primary hover:underline">clicking knee without pain</Link> explains how to monitor the pattern.
        </p>
        <p>
          Whether you notice a <strong>clicking sound in knee when walking</strong>, a pop when you bend down, or a snap on the stairs, these sounds usually come from normal joint mechanics. This guide focuses specifically on <strong>knee clicking that happens during movement</strong>: walking, bending, squatting, climbing stairs, and standing up. If you're looking for a broader overview of cracking and popping, our <Link to="/guides/why-do-my-knees-crack-or-pop" className="text-primary hover:underline">complete guide to knee cracking and crepitus</Link> covers the general topic in depth.
        </p>

        {/* ── Section 1: Why Knees Click During Movement ── */}
        <h2>Why Do Knees Click During Movement?</h2>
        <p>
          Your knee is one of the most complex joints in the body. It involves three bones (femur, tibia, and patella), layers of cartilage, synovial fluid, ligaments, tendons, and muscles, all working together every time you take a step or bend your leg.
        </p>
        <p>
          When you move, several things happen simultaneously that can create sounds:
        </p>
        <ul>
          <li><strong>Changes in joint-fluid pressure:</strong> Cavitation is one possible explanation for an isolated pop, although a sound alone cannot prove the exact source.</li>
          <li><strong>Tendon or ligament movement:</strong> Tendons and ligaments can shift slightly over bony surfaces as your knee bends and straightens, producing a quiet snap or click.</li>
          <li><strong>Cartilage surface contact:</strong> As your kneecap (patella) tracks over the front of your knee joint, slight variations in the cartilage surface can create subtle clicking sensations.</li>
          <li><strong>Muscle tightness:</strong> Tight quadriceps, hamstrings, or IT band can pull on the kneecap slightly off-center, increasing the likelihood of clicking during movement.</li>
        </ul>

        <figure className="my-8">
          <svg
            viewBox="0 0 720 250"
            className="w-full h-auto rounded-xl shadow-sm"
            role="img"
            aria-label="Parts of the knee that can make sounds: the kneecap glides in a groove, cartilage surfaces can catch slightly, and synovial fluid can release tiny bubbles."
            xmlns="http://www.w3.org/2000/svg"
            style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
          >
            <rect x="0.5" y="0.5" width="719" height="249" rx="16" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="360" y="42" textAnchor="middle" fontSize="21" fontWeight="700" fill="#0F172A">
              Parts of the Knee That Can Make Sounds
            </text>
            <line x1="70" y1="60" x2="650" y2="60" stroke="#E2E8F0" strokeWidth="1" />
            <ellipse cx="140" cy="100" rx="17" ry="23" fill="#FDBA74" stroke="#F97316" strokeWidth="2.5" />
            <text x="140" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">KNEECAP</text>
            <text x="140" y="176" textAnchor="middle" fontSize="13" fill="#64748B">Glides in a groove</text>
            <text x="140" y="194" textAnchor="middle" fontSize="13" fill="#64748B">as the knee bends</text>
            <path d="M335 104 Q360 84 385 104 Q360 116 335 104 Z" fill="#FDBA74" stroke="#F97316" strokeWidth="2.5" />
            <text x="360" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">CARTILAGE</text>
            <text x="360" y="176" textAnchor="middle" fontSize="13" fill="#64748B">Smooth surfaces that</text>
            <text x="360" y="194" textAnchor="middle" fontSize="13" fill="#64748B">can catch slightly</text>
            <path d="M580 76 Q596 104 580 118 Q564 104 580 76 Z" fill="#F97316" />
            <text x="580" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">SYNOVIAL FLUID</text>
            <text x="580" y="176" textAnchor="middle" fontSize="13" fill="#64748B">Lubricates; tiny</text>
            <text x="580" y="194" textAnchor="middle" fontSize="13" fill="#64748B">bubbles can pop</text>
          </svg>
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            The knee joint involves multiple moving parts that can create sounds during everyday movement
          </figcaption>
        </figure>

        <InfoBox title="Key Insight">
          <p>Knee clicking during movement is usually a mechanical event, not a sign of damage. The sounds come from normal interactions between bones, cartilage, tendons, and fluid as your joint goes through its range of motion.</p>
        </InfoBox>

        {/* ── Section 2: Clicking When Walking ── */}
        <h3>Why does my knee click when squatting but not walking?</h3>
        <p>A squat takes the knee through a deeper bend than an ordinary step. Describe when the sound happens: going down, near the bottom or on the way up. If it happened with a weight, note the load and depth rather than doing another set to reproduce it.</p>

        <h3>What if the knee clicks with every step?</h3>
        <p>Separate the sound from what happens to your stride. A regular painless click with uninterrupted movement is different from a painful catch that makes you stop. Note any swelling or giving way. Seek urgent advice for painful clicking, locking or inability to bear weight.</p>
        <p>Further reading: <a href="https://www.nhs.uk/symptoms/knee-pain/">NHS guidance on knee pain</a>.</p>

        <h2>Knee Clicking When Walking: What Does It Mean?</h2>
        <p>
          Walking is a repetitive, rhythmic movement that puts your knee through a consistent range of motion. If you notice a quiet click with each step, or only at certain points in your stride, here's what's likely happening:
        </p>
        <ul>
          <li><strong>Heel-strike phase:</strong> As your heel lands and weight transfers, the knee absorbs impact. Gas bubbles in the joint fluid may release, creating a subtle pop.</li>
          <li><strong>Mid-stance phase:</strong> Your kneecap tracks over the femoral groove. If the tracking isn't perfectly centered (which is common), a quiet click may occur.</li>
          <li><strong>Push-off phase:</strong> As you push forward, tendons around the knee can glide over bony prominences, producing a snapping sensation.</li>
        </ul>
        <p>
          <strong>When it's normal:</strong> The clicking is painless, doesn't limit your walking ability, and doesn't come with swelling or instability. If your <strong>knees click when walking</strong> but everything else feels fine, it's very likely just normal joint mechanics at work.
        </p>
        <p>
          <strong>When to pay attention:</strong> If <strong>knee clicking when I walk</strong> is accompanied by a catching or locking sensation, pain on the inside or outside of the knee, or a feeling that the knee might "give way," it's worth monitoring more closely.
        </p>
        <p>
          For those who notice walking-related knee discomfort, our guide on <Link to="/guides/knee-pain-after-long-walks" className="text-primary hover:underline">knee pain after long walks</Link> explores how daily walking distance affects comfort.
        </p>

        {/* ── Section 3: Clicking When Bending or Squatting ── */}
        <h2>Knee Clicking When Squatting: With Pain vs Without Pain</h2>
        <p>
          Squatting takes the knee through a deeper loaded range than ordinary walking, so a click that is barely noticeable during a step may become obvious near the bottom of a squat. The sound alone is a weak clue. The more useful question is whether the knee clicks <strong>without pain</strong> or whether the click arrives with pain, swelling, catching, locking, or instability.
        </p>

        <figure className="my-8">
          <img
            src={sectionBendingSquatting}
            alt="Three panels showing squatting, bending, and kneeling positions that commonly trigger knee clicking"
            className="w-full h-auto rounded-xl shadow-sm"
            loading="lazy"
          />
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            Common bending movements that can trigger knee clicking sounds
          </figcaption>
        </figure>

        <h3>Clicking Without Pain</h3>
        <p>
          A painless click, pop, or crackle that occurs at a repeatable depth and does not change strength, control, or next-day comfort is often part of normal joint movement. Gas cavitation, a tendon changing position, and contact between the kneecap and its groove can all become easier to hear as the knee bends. Sound does not automatically mean cartilage is being damaged.
        </p>
        <p>
          Watch the whole response rather than trying to silence the knee. If you can squat through a comfortable range, rise without hesitation, and continue ordinary activity without swelling, a painless sound usually needs observation rather than treatment. A slower warm-up or slightly different stance may change the sound, but it is not necessary to chase a silent squat.
        </p>

        <h3>Clicking With Pain</h3>
        <p>
          Pain changes the interpretation because it adds information about location, phase, and load tolerance. Pain around or behind the kneecap during the descent or rise can fit a patellofemoral pattern. A sharp joint-line catch during twisting or deep flexion can point toward a different structure, including the meniscus. The <Link to="/guides/meniscus-knee-pain-location-chart" className="text-primary hover:underline">meniscus pain location chart</Link> explains medial and lateral joint-line clues without treating a click as a diagnosis. A click followed by swelling, loss of motion, or giving way after an injury deserves assessment rather than a technique experiment.
        </p>
        <p>
          The click still cannot diagnose the cause. Describe whether pain is at the front, inner side, outer side, back, or tendon below the kneecap; whether it occurs going down, at the bottom, or rising; and whether symptoms persist later that day. Our <Link to="/guides/knee-pain-when-squatting" className="text-primary hover:underline">knee pain when squatting guide</Link> uses those details to separate load, depth, mobility, and warning-sign patterns.
        </p>

        <div className="my-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-5 py-4 font-semibold">Squat pattern</th>
                <th className="px-5 py-4 font-semibold">What matters most</th>
                <th className="px-5 py-4 font-semibold">Reasonable next step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-5 py-4 font-semibold">Painless, repeatable click</td><td className="px-5 py-4">No swelling, catching, weakness, or loss of range</td><td className="px-5 py-4">Continue a comfortable, controlled range</td></tr>
              <tr><td className="px-5 py-4 font-semibold">Front knee pain and crackle</td><td className="px-5 py-4">Depth, load, stairs, sitting, and kneecap-area symptoms</td><td className="px-5 py-4">Reduce the provoking dose and assess the pattern</td></tr>
              <tr><td className="px-5 py-4 font-semibold">Sharp joint-line catch</td><td className="px-5 py-4">Twisting, true locking, swelling, or blocked movement</td><td className="px-5 py-4">Stop forcing depth and arrange assessment</td></tr>
              <tr><td className="px-5 py-4 font-semibold">Pop after injury</td><td className="px-5 py-4">Rapid swelling, giving way, inability to bear weight</td><td className="px-5 py-4">Seek prompt medical guidance</td></tr>
            </tbody>
          </table>
        </div>

        <h3>Why Squat Depth and Phase Matter</h3>
        <p>
          A click early in the descent is not the same pattern as a painful catch only at the deepest point. Deeper flexion changes kneecap contact and compresses the back of the joint more than a shallow bend. Rising adds quadriceps demand. Record the phase instead of repeating a painful squat to make the noise happen.
        </p>
        <ul>
          <li><strong>During descent:</strong> Check whether speed, control, or front knee load changes the symptom.</li>
          <li><strong>At the bottom:</strong> Note whether deep flexion creates pressure, a joint-line catch, or a blocked feeling.</li>
          <li><strong>During ascent:</strong> Note whether the click comes with front knee pain, weakness, or a shift to one side.</li>
          <li><strong>After the set:</strong> Check for swelling, lingering pain, or a worse response the next morning.</li>
        </ul>
        <p>
          Knees moving beyond the toes can be normal when ankle motion, balance, and load are appropriate. The <Link to="/guides/are-knees-over-toes-bad" className="text-primary hover:underline">knees-over-toes guide</Link> explains why that visible position is not a diagnosis or an automatic reason for clicking.
        </p>

        <p>
          Common mechanical contributors during deep bends include:
        </p>
        <ul>
          <li><strong>Patellofemoral contact:</strong> As the knee bends past 90 degrees, the kneecap presses harder against the femur. Slight irregularities in the cartilage surface can create grinding or clicking sensations.</li>
          <li><strong>Meniscus interaction:</strong> The meniscus (the C-shaped cartilage between your shin and thigh bones) can shift slightly during deep bending, sometimes producing a click.</li>
          <li><strong>Tight or weak muscles:</strong> Weak quadriceps or tight hamstrings can affect how smoothly the kneecap moves, increasing clicking during squats.</li>
        </ul>
        <p>
          If you experience clicking every time you squat but feel no pain, stiffness, or limitation, it may be a normal mechanical event. A painful sharp catch, true locking, new swelling, or a sense that the knee may buckle deserves closer attention. Use our <Link to="/guides/sharp-knee-pain-guide" className="text-primary hover:underline">sharp and stabbing knee pain guide</Link> to record the pattern and check warning signs rather than assuming the sound identifies one cause.
        </p>
        <p>
          People who notice stiffness along with clicking after sitting may find our guide on <Link to="/guides/knee-pain-getting-up-after-sitting" className="text-primary hover:underline">knee pain when getting up after sitting</Link> helpful.
        </p>

        {/* Section 4: Clicking on Stairs */}
        <h2>Knee Clicking on Stairs: Going Up vs Going Down</h2>
        <p>
          Stairs combine knee bending, body-weight support, and muscle control. That combination can make a quiet click easier to notice than it is on level ground. The direction matters because stepping up and lowering down ask the knee to do different jobs, but neither pattern identifies a diagnosis by sound alone.
        </p>

        <figure className="my-8">
          <img
            src={sectionClickingStairs}
            alt="Side-by-side view of an adult walking up stairs and walking down stairs with both knees clearly visible"
            className="w-full h-auto rounded-xl shadow-sm"
            loading="lazy"
          />
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            Going up requires a strong push to rise, while going down requires controlled lowering on the supporting leg.
          </figcaption>
        </figure>

        <h3>Knee Clicking When Going Up Stairs</h3>
        <p>
          On the way up, the quadriceps straighten the supporting knee and lift the body onto the next step. The kneecap moves through its groove while the knee changes from a bent position toward a straighter one. A repeatable click may become noticeable at one point in that motion, especially on a taller step or after the knee has been still.
        </p>
        <p>
          A painless click that does not change your strength, balance, range of motion, or next-day comfort is usually less important than the sound suggests. If the click comes with pain around or behind the kneecap, note whether it begins as you push upward, whether step height changes it, and whether the same discomfort appears during squats or when rising from a chair.
        </p>

        <h3>Knee Clicking When Going Down Stairs</h3>
        <p>
          On the way down, the supporting leg bends while the quadriceps control the lowering phase. The task also asks for single-leg balance and coordination at the hip, knee, and foot. That is why clicking may appear during descent even when level walking is quiet.
        </p>
        <p>
          Sound without pain, swelling, catching, or giving way can still be a normal movement finding. Clicking plus front knee pain, hesitation, or reduced control is a different pattern. Record which leg is supporting you when the click occurs and whether the symptom happens as the foot reaches for the next step or as weight settles onto it. Our <Link to="/guides/knee-pain-going-down-stairs" className="text-primary hover:underline">knee pain going down stairs guide</Link> examines that loaded descent in more detail.
        </p>

        <div className="my-8 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-5 py-4 font-semibold">Stair pattern</th>
                <th className="px-5 py-4 font-semibold">When the click may appear</th>
                <th className="px-5 py-4 font-semibold">Clues worth recording</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr><td className="px-5 py-4 font-semibold">Going up</td><td className="px-5 py-4">As the supporting knee straightens to lift the body</td><td className="px-5 py-4">Step height, front knee pain, weakness, or a recent load increase</td></tr>
              <tr><td className="px-5 py-4 font-semibold">Going down</td><td className="px-5 py-4">As the supporting knee bends to control lowering</td><td className="px-5 py-4">Pain location, hesitation, swelling, catching, or giving way</td></tr>
              <tr><td className="px-5 py-4 font-semibold">Both directions</td><td className="px-5 py-4">At the same knee angle on each repetition</td><td className="px-5 py-4">Whether the sound is painless and function remains unchanged</td></tr>
            </tbody>
          </table>
        </div>

        <p>
          Do not repeatedly climb stairs just to reproduce a painful click. A handrail, a lower step, or a slower pace can help you observe the pattern with less demand. Arrange an assessment when clicking is joined by persistent pain, recurrent swelling, true locking, or instability.
        </p>

        {/* ── Section 5: Clicking vs Popping vs Snapping ── */}
        <h2>Clicking vs Popping vs Snapping: What's the Difference?</h2>
        <p>
          Not all knee sounds are the same. Understanding the differences can help you recognize what's happening:
        </p>

        <figure className="my-8">
          <svg
            viewBox="0 0 720 250"
            className="w-full h-auto rounded-xl shadow-sm"
            role="img"
            aria-label="Comparison of three types of knee sounds: clicking is quiet, repetitive and rhythmic; popping is louder and usually a single event; snapping is a snapping sensation, often a tendon gliding over bone."
            xmlns="http://www.w3.org/2000/svg"
            style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
          >
            <rect x="0.5" y="0.5" width="719" height="249" rx="16" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="360" y="42" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F172A">
              Three Types of Knee Sounds
            </text>
            <line x1="90" y1="60" x2="630" y2="60" stroke="#E2E8F0" strokeWidth="1" />

            {/* CLICKING */}
            <circle cx="116" cy="100" r="7" fill="#F97316" />
            <circle cx="140" cy="100" r="7" fill="#F97316" />
            <circle cx="164" cy="100" r="7" fill="#F97316" />
            <text x="140" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">CLICKING</text>
            <text x="140" y="176" textAnchor="middle" fontSize="13" fill="#64748B">Quiet, repetitive and</text>
            <text x="140" y="194" textAnchor="middle" fontSize="13" fill="#64748B">rhythmic, often with</text>
            <text x="140" y="212" textAnchor="middle" fontSize="13" fill="#64748B">each step or bend</text>

            {/* POPPING */}
            <g stroke="#F97316" strokeWidth="3.5" strokeLinecap="round">
              <line x1="360" y1="77" x2="360" y2="89" />
              <line x1="360" y1="111" x2="360" y2="123" />
              <line x1="337" y1="100" x2="349" y2="100" />
              <line x1="371" y1="100" x2="383" y2="100" />
              <line x1="343.6" y1="83.6" x2="352.1" y2="92.1" />
              <line x1="367.9" y1="107.9" x2="376.4" y2="116.4" />
              <line x1="376.4" y1="83.6" x2="367.9" y2="92.1" />
              <line x1="352.1" y1="107.9" x2="343.6" y2="116.4" />
            </g>
            <circle cx="360" cy="100" r="5" fill="#F97316" />
            <text x="360" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">POPPING</text>
            <text x="360" y="176" textAnchor="middle" fontSize="13" fill="#64748B">Louder, usually a</text>
            <text x="360" y="194" textAnchor="middle" fontSize="13" fill="#64748B">single one-off “pop”</text>

            {/* SNAPPING */}
            <polygon points="585,80 569,103 580,103 575,120 593,95 582,95" fill="#F97316" />
            <text x="580" y="150" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">SNAPPING</text>
            <text x="580" y="176" textAnchor="middle" fontSize="13" fill="#64748B">A snapping feeling,</text>
            <text x="580" y="194" textAnchor="middle" fontSize="13" fill="#64748B">often a tendon</text>
            <text x="580" y="212" textAnchor="middle" fontSize="13" fill="#64748B">gliding over bone</text>
          </svg>
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            Three distinct types of knee sounds and their typical characteristics
          </figcaption>
        </figure>

        <h3>Clicking</h3>
        <p>
          A quiet, repetitive sound that occurs consistently during the same movement. Clicking is usually caused by tendons gliding over bone, gas bubbles in the synovial fluid, or slight kneecap tracking variations. It's the most common knee sound and is rarely a cause for concern on its own.
        </p>

        <h3>Popping</h3>
        <p>
          A louder, more distinct sound that often happens as a single event rather than continuously. Popping is commonly caused by gas bubble release (cavitation) in the joint fluid. You might notice it when you first stand up after sitting for a long time, or when you fully extend your knee after it's been bent.
        </p>

        <h3>Snapping</h3>
        <p>
          A sharp, sudden sensation (sometimes more felt than heard) where something seems to "catch and release." Snapping is often caused by a tendon or ligament moving over a bony prominence. The IT band snapping over the outer knee is a common example, especially in active people.
        </p>
        <p>
          For a deeper look at how IT band movement creates outer knee sounds, see our <Link to="/guides/it-band-pain-location-diagram" className="text-primary hover:underline">IT band syndrome guide</Link>.
        </p>

        {/* ── NEW Section: Knee Clicking When Bending ── */}
        <h2>Knee Clicking When Bending</h2>
        <p>
          When you bend your knee, the joint compresses and the kneecap presses more firmly into the groove on the thigh bone. This compression, combined with shifting tendons and changing fluid pressure, is the most common reason people notice <strong>knee clicking when bending</strong>.
        </p>
        <p>
          Think about simple daily movements: picking something up from the floor, sitting down on a low chair, or crouching to tie your shoes. Each of these actions takes the knee through a significant range of motion. As the angle increases, the contact pressure between the kneecap and the femur rises, and even minor surface irregularities on the cartilage can produce an audible click.
        </p>
        <p>
          If <strong>my knee pops when I bend it</strong> is something you've noticed, you're in good company. This is one of the most frequently reported joint sounds. As long as there's no pain, catching, or swelling, <strong>knee pops when bending</strong> is typically a harmless part of how the joint functions under load.
        </p>

        {/* Section: Knee Clicking When Straightening the Leg */}
        <h2>Knee Clicking When Straightening the Leg</h2>
        <p>
          Straightening the leg moves the knee from flexion toward extension. The quadriceps contract, the patellar tendon transmits that force, and the kneecap changes position within its groove. A click may be heard or felt at one angle during this sequence, but the sound cannot show which tissue produced it.
        </p>

        <figure className="my-8">
          <img
            src={sectionStraighteningLeg}
            alt="Two-step sequence showing an adult seated with the knee bent and then straightening the lower leg"
            className="w-full h-auto rounded-xl shadow-sm"
            loading="lazy"
          />
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            Note whether the click happens only on the first extension or at the same angle every time.
          </figcaption>
        </figure>

        <h3>A Single Click After Sitting</h3>
        <p>
          Some people notice one click when they first straighten the knee after a car ride, desk session, or period on the sofa. Changes in joint pressure or soft-tissue position may contribute, but it is not possible to confirm the source from the noise. If the knee then moves normally and there is no pain, swelling, catching, or loss of function, the isolated click is usually monitored rather than treated.
        </p>

        <h3>Clicking at the Same Angle on Every Extension</h3>
        <p>
          A repeatable click provides useful timing information. Notice whether it occurs early in the movement, near the final few degrees, or only when the leg straightens against resistance. Also record whether the sensation is at the front, joint line, outer side, or back of the knee. These details are more useful than trying to judge the sound as loud or quiet.
        </p>
        <ul>
          <li><strong>Painless and unrestricted:</strong> Monitor the pattern if strength, motion, and everyday function remain unchanged.</li>
          <li><strong>Front knee pain:</strong> Note whether stairs, squats, or prolonged sitting reproduce the same kneecap-area discomfort.</li>
          <li><strong>Sharp catch or blocked movement:</strong> Stop forcing the final range and arrange an assessment, especially after a twist or injury.</li>
          <li><strong>Swelling or giving way:</strong> Treat these accompanying symptoms as more important than the click itself.</li>
        </ul>
        <p>
          If the first few movements after rest are stiff or painful, compare the pattern with our guide to <Link to="/guides/knee-pain-getting-up-after-sitting" className="text-primary hover:underline">knee pain when getting up after sitting</Link>. A new click after injury, rapid swelling, or inability to fully straighten the knee needs clinical guidance rather than repeated self-testing.
        </p>

        {/* ── NEW Section: Knee Popping When Walking ── */}
        <h2>Knee Popping When Walking</h2>
        <p>
          Walking involves thousands of repetitive knee cycles every day. With each step, your knee flexes slightly during the swing phase and then extends as your foot strikes the ground. This constant back-and-forth creates many small opportunities for sounds to occur.
        </p>
        <p>
          <strong>Knee popping when walking</strong> often happens at the same point in the stride, usually as weight transfers to the leg or as the knee straightens during push-off. This consistency can feel concerning, but it usually just means a specific tendon or tracking pattern produces a sound at that particular angle.
        </p>
        <p>
          If you have wondered <strong>why does my knee pop when I walk</strong>, note where in the stride it occurs and whether it is painful. Repetition makes a sound easier to notice, but the sound cannot confirm whether it comes from joint-fluid pressure, a tendon, the kneecap, or another structure.
        </p>
        <p>
          A helpful test: if the popping disappears after a few minutes of walking (as the joint warms up and fluid distributes), it's very likely a normal warm-up phenomenon. If it persists but remains painless, it's still generally considered harmless.
        </p>

        {/* ── NEW Section: Why Does My Knee Pop When I Bend It? ── */}
        <h2>Why Does My Knee Pop When I Bend It?</h2>
        <p>
          This is one of the most commonly searched questions about knee sounds, and the answer is straightforward. When you bend your knee, the joint goes through a series of mechanical changes: the kneecap slides downward, pressure inside the joint capsule shifts, tendons adjust their position, and the cartilage surfaces come into closer contact.
        </p>
        <p>
          Any one of these changes can produce an audible pop or click. The most common causes are:
        </p>
        <ul>
          <li><strong>Gas bubble collapse:</strong> Dissolved gases in the synovial fluid form tiny bubbles that pop as joint pressure changes during bending.</li>
          <li><strong>Tendon snapping:</strong> The quadriceps or hamstring tendons may glide over a bony ridge as the knee flexes.</li>
          <li><strong>Kneecap movement:</strong> The patella shifts within its groove, and even small tracking variations can create a click.</li>
        </ul>
        <p>
          <strong>Why does my knee pop when I bend it</strong> without pain? Because these are normal mechanical events that happen in healthy joints. Pain-free popping during bending is one of the most common joint experiences reported by adults of all ages.
        </p>
        <p>
          If the popping is accompanied by discomfort, you may want to explore our guide on <Link to="/guides/knee-pain-when-squatting" className="text-primary hover:underline">knee discomfort when squatting</Link> for more targeted information.
        </p>

        {/* ── Section 6: Clicking WITHOUT Pain ── */}
        <h2>Knee Clicking Without Pain: Normal Reasons</h2>
        <p>
          If your knee clicks but you feel absolutely no pain, stiffness, swelling, or instability, you're very likely experiencing one of these harmless causes:
        </p>
        <TipsList tips={[
          "Gas bubble release (cavitation) in synovial fluid, the most common cause",
          "Tendons gliding over bony surfaces during movement",
          "Slight variations in kneecap tracking that create friction-free clicks",
          "Normal age-related changes in cartilage texture (especially after 40)",
          "Temporary muscle tightness after exercise or prolonged sitting",
        ]} />

        <InfoBox title="Important to Know">
          <p>Painless knee clicking is so common that most joint health professionals consider it a normal variation of joint movement. It does not mean your cartilage is wearing out or that arthritis is developing. As long as there's no pain, swelling, or functional limitation, painless clicking typically requires no action.</p>
        </InfoBox>

        <p>
          That said, adults over 40 may notice their knees clicking more often than they used to. This is usually related to natural changes in cartilage smoothness and synovial fluid composition, not damage. Our guide on <Link to="/guides/knee-pain-after-40" className="text-primary hover:underline">knee discomfort after 40</Link> explains how aging affects joints.
        </p>

        {/* ── Section 7: Clicking WITH Stiffness ── */}
        <h2>Knee Clicking With Stiffness or Mild Discomfort</h2>
        <p>
          When clicking is accompanied by stiffness (especially in the morning or after sitting), the picture shifts slightly. This combination often indicates:
        </p>
        <ul>
          <li><strong>Reduced synovial fluid distribution:</strong> After rest, the joint fluid settles. Your first few movements redistribute it, causing clicks that fade as you "warm up."</li>
          <li><strong>Early cartilage surface changes:</strong> Rough patches on the cartilage surface (mild chondromalacia) can create both clicking and a sensation of stiffness during initial movement.</li>
          <li><strong>Muscle imbalance:</strong> Tight IT band or weak vastus medialis (the inner thigh muscle) can pull the kneecap off-track, causing both clicking and a sense of tightness.</li>
        </ul>

        <figure className="my-8">
          <svg
            viewBox="0 0 720 275"
            className="w-full h-auto rounded-xl shadow-sm"
            role="img"
            aria-label="Kneecap tracking and clicking: with normal tracking the kneecap stays centered in its groove and moves quietly; with misaligned tracking it pulls off-center and is more likely to click."
            xmlns="http://www.w3.org/2000/svg"
            style={{ fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif" }}
          >
            <rect x="0.5" y="0.5" width="719" height="274" rx="16" fill="#F8FAFC" stroke="#E2E8F0" />
            <text x="360" y="40" textAnchor="middle" fontSize="21" fontWeight="700" fill="#0F172A">
              Kneecap Tracking and Clicking
            </text>
            <line x1="360" y1="60" x2="360" y2="230" stroke="#E2E8F0" strokeWidth="1" />
            <rect x="156" y="86" width="8" height="92" rx="4" fill="#CBD5E1" />
            <rect x="236" y="86" width="8" height="92" rx="4" fill="#CBD5E1" />
            <ellipse cx="200" cy="132" rx="26" ry="21" fill="#FDBA74" stroke="#F97316" strokeWidth="2.5" />
            <path d="M200 66 L200 82 M194 76 L200 82 L206 76" fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="200" y="208" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">NORMAL TRACKING</text>
            <text x="200" y="232" textAnchor="middle" fontSize="13" fill="#64748B">Kneecap stays centered,</text>
            <text x="200" y="250" textAnchor="middle" fontSize="13" fill="#64748B">quiet and smooth</text>
            <rect x="476" y="86" width="8" height="92" rx="4" fill="#CBD5E1" />
            <rect x="556" y="86" width="8" height="92" rx="4" fill="#CBD5E1" />
            <ellipse cx="542" cy="132" rx="26" ry="21" fill="#FDBA74" stroke="#F97316" strokeWidth="2.5" />
            <path d="M520 66 L532 80 M524 68 L532 80 L522 78" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="520" y="208" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0F172A" letterSpacing="0.5">MISALIGNED TRACKING</text>
            <text x="520" y="232" textAnchor="middle" fontSize="13" fill="#64748B">Kneecap moves off-center,</text>
            <text x="520" y="250" textAnchor="middle" fontSize="13" fill="#64748B">more likely to click</text>
          </svg>
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            How kneecap tracking affects clicking: normal alignment vs misaligned tracking patterns
          </figcaption>
        </figure>

        <p>
          The key distinction is the direction of change. Clicking with mild start-up stiffness that returns toward baseline is different from stiffness that persists, worsens with activity, or is joined by swelling and reduced movement.
        </p>
        <p>
          Our guide on <Link to="/guides/knee-pain-getting-up-after-sitting" className="text-primary hover:underline">knee stiffness after resting</Link> covers warm-up patterns and what they mean.
        </p>

        {/* ── Section 8: Sudden Loud Pop vs Repetitive Clicking ── */}
        <h2>Sudden Loud Pop (No Injury) vs Repetitive Quiet Clicking</h2>
        <p>
          There's an important difference between a single, loud pop and ongoing quiet clicking:
        </p>
        <h3>Single Loud Pop Without Injury</h3>
        <p>
          A sudden loud pop without a clear injury may occur without lasting symptoms, but the sound alone cannot prove that it was only cavitation. Check whether pain, swelling, instability, loss of movement, or difficulty bearing weight appears afterward.
        </p>
        <p>
          After the pop, you may notice the knee feels slightly looser or more mobile for a few minutes before the gas reforms in the joint fluid. This is normal and not a sign of instability.
        </p>

        <h3>Repetitive Quiet Clicking</h3>
        <p>
          Ongoing, rhythmic clicking that happens with every repetition of a movement (every step, every stair, every squat) is more likely related to mechanical tracking: the kneecap gliding, tendons shifting, or cartilage surfaces interacting. This type of clicking is usually harmless but tends to concern people more because of its consistency.
        </p>
        <p>
          For more on sudden knee events, our <Link to="/guides/sudden-knee-pain-guide" className="text-primary hover:underline">sudden knee pain guide</Link> explains how to distinguish normal events from those needing attention.
        </p>

        {/* ── Section 9: Daily Movement Adjustments ── */}
        <h2>What to Do About Knee Clicking During Movement</h2>
        <p>
          Painless clicking does not need to be silenced. If clicking comes with stiffness or discomfort, focus on the movement and symptoms rather than promising to eliminate the sound.
        </p>

        <figure className="my-8">
          <img
            src={sectionReduceClickingTips}
            alt="Four-quadrant infographic showing a warm-up, leg strengthening, movement breaks, and symptom monitoring"
            className="w-full h-auto rounded-xl shadow-sm"
            loading="lazy"
          />
          <figcaption className="text-sm text-muted-foreground mt-3 text-center">
            Movement habits may improve comfort even when the sound itself does not disappear.
          </figcaption>
        </figure>

        <h3>1. Begin With Comfortable Movement</h3>
        <p>
          Start a walk, workout, or squat session gradually and notice whether the movement becomes more comfortable. A warm-up is useful preparation, but it cannot guarantee that clicking will stop.
        </p>

        <h3>2. Build Leg Capacity Gradually</h3>
        <p>
          Knee-targeted and hip-targeted exercise may help when pain or limited capacity is part of the pattern. Choose a tolerable starting level and progress one variable at a time. Our <Link to="/guides/knee-pain-exercises-guide" className="text-primary hover:underline">knee exercise guide</Link> provides general examples.
        </p>

        <h3>3. Change Sustained Positions</h3>
        <p>
          If the knee feels stiff after sitting, change position and take a comfortable movement break. Use an interval that fits your day instead of relying on a rigid timer or claiming that movement lubricates away every sound.
        </p>

        <h3>4. Review Footwear Only When Walking Is the Trigger</h3>
        <p>
          A worn or uncomfortable shoe can change how walking feels, but no shoe can guarantee that a knee stops clicking. If symptoms occur mainly during walking or running, compare fit, comfort, surface, and shoe wear using our <Link to="/guides/best-running-shoes-knee-pain" className="text-primary hover:underline">running shoes and knee pain guide</Link>.
        </p>

        {/* ── Knee Clicking When Bending and Straightening ── */}
        <h2>Knee Clicking When Bending and Straightening</h2>
        <p>
          Some people notice clicking in both directions: when bending the knee and when straightening it. A painless sound may occur at different points in the range of motion, but the noise alone cannot identify its source.
        </p>
        <p>
          <strong>Knee clicking when bending and straightening</strong> can happen because the mechanisms are slightly different in each direction. During bending, the kneecap slides downward and compression increases. During straightening, the kneecap moves upward and the quadriceps tendon tightens. Each direction creates its own set of pressure changes, tendon adjustments, and cartilage contact patterns.
        </p>
        <p>
          If clicking occurs in both directions without pain, it simply reflects the complex mechanics of a joint that moves through a wide range of motion thousands of times per day.
        </p>

        {/* ── NEW: Real-World Movement Scenarios ── */}
        <h2>Everyday Situations Where Knee Clicking Is Most Noticeable</h2>
        <p>
          Understanding when and where knee clicking tends to happen can help you feel more confident about these sounds. Many people first notice their knees clicking during specific daily activities rather than during exercise.
        </p>
        <p>
          <strong>Getting out of a car:</strong> The transition from a seated position with bent knees to standing involves a full range of motion that often produces a pop or click. After sitting in a fixed position, the joint fluid has settled and the first extension redistributes everything. This is one of the most common moments people notice knee sounds, especially after long drives. If car rides consistently leave your knees feeling stiff, our guide on <Link to="/guides/knee-pain-after-car-rides" className="text-primary hover:underline">knee discomfort after car rides</Link> explores this pattern.
        </p>
        <p>
          <strong>First steps in the morning:</strong> Overnight rest means several hours without knee movement. Synovial fluid thickens slightly, muscles cool down, and joint surfaces are in prolonged contact. The first few steps of the day often produce more clicking than any other time, which typically fades within a few minutes as the joint warms up. People over 40 may notice this pattern becoming more consistent over time, as described in our guide on <Link to="/guides/morning-knee-stiffness-after-40" className="text-primary hover:underline">morning knee stiffness after 40</Link>.
        </p>
        <p>
          <strong>During exercise transitions:</strong> Switching between exercises, such as moving from a seated leg press to standing lunges, can produce noticeable clicking as the knee adjusts to a different range of motion and loading pattern. This is common and typically resolves within the first few repetitions. If you also notice soreness developing hours after your workout, our guide on <Link to="/guides/knee-pain-after-exercise" className="text-primary hover:underline">knee pain after exercise</Link> explains the delayed response mechanism.
        </p>

        {/* ── When to Pay Attention ── */}
        <InfoBox title="When to Get Medical Help">
          <p>
            Arrange an assessment when clicking comes with persistent pain, swelling, catching, true locking, giving way, reduced movement, or begins after an injury. Seek urgent care when you cannot bear weight, the knee is badly swollen or deformed, or a hot red knee is accompanied by fever or feeling unwell.
          </p>
        </InfoBox>
      </>
    ),
    faqs: [
      {
        question: "Why does my knee click when I walk?",
        answer: "Knee clicking during walking is usually caused by gas bubbles releasing in the joint fluid, tendons gliding over bony surfaces, or slight kneecap tracking variations. If there's no pain or swelling, it's generally considered a normal mechanical event.",
      },
      {
        question: "Why does my knee keep popping when I bend it?",
        answer: "When you bend your knee, the kneecap slides downward, pressure inside the joint changes, and tendons shift position. Any of these normal mechanical events can produce a pop or click. If there's no pain or catching sensation, it's typically harmless.",
      },
      {
        question: "Is knee clicking normal?",
        answer: "Knee clicking and crepitus are common in both pain-free people and people with knee conditions. The sound should be interpreted with symptoms and function. Clicking without pain, swelling, locking, or instability often needs no treatment.",
      },
      {
        question: "When should I be concerned about knee clicking?",
        answer: "Knee clicking becomes worth monitoring if it's accompanied by pain, swelling, a catching or locking sensation, a feeling of the knee giving way, or if it starts suddenly after an injury. Painless clicking on its own is rarely a concern.",
      },
      {
        question: "Why does my knee click when walking up stairs?",
        answer: "Stepping up combines a bent knee with a strong quadriceps contraction as the supporting leg lifts your body. That can make a repeatable click easier to notice than it is on level ground. A painless click with normal function is usually less concerning than clicking accompanied by pain, swelling, catching, or weakness.",
      },
      {
        question: "Why does my knee click when going down stairs?",
        answer: "Going down stairs asks the supporting knee to bend while the quadriceps control your lowering speed. Clicking may become noticeable during that loaded descent even when level walking is quiet. Note pain location, hesitation, swelling, catching, or giving way rather than using the sound alone to identify a cause.",
      },
      {
        question: "Why does my knee click when I straighten my leg?",
        answer: "As the leg straightens, the quadriceps contract and the kneecap changes position within its groove. Joint-pressure changes or soft-tissue movement may produce a click, but the noise cannot identify the exact source. A painless click without swelling, locking, or lost motion can usually be monitored.",
      },
      {
        question: "Why does my knee pop when I straighten it after sitting?",
        answer: "One pop on the first extension after sitting may reflect a change in joint pressure or soft-tissue position. Check what happens next. If movement is comfortable and normal, observation may be enough; pain, swelling, a blocked range, or repeated catching deserves assessment.",
      },
      {
        question: "Why does my knee click when I squat?",
        answer: "Squatting bends the knee deeply under load, which changes kneecap contact and can make gas release or tendon movement easier to hear. A painless, repeatable click without swelling, catching, instability, or lost motion is commonly a mechanical sound. Pain, true locking, rapid swelling, or giving way makes the pattern more important.",
      },
      {
        question: "Why does my knee click when squatting but not hurt?",
        answer: "A painless click can come from gas cavitation, a tendon shifting position, or the kneecap moving through its groove as joint pressure changes. If squat control, range, daily function, and next-day comfort remain normal, the sound alone usually does not indicate damage or require treatment.",
      },
      {
        question: "Why does my knee click and hurt when I squat?",
        answer: "The cause cannot be identified from the click alone. Front knee pain may fit a patellofemoral load pattern, focal tendon pain below the kneecap may fit a patellar tendon pattern, and a sharp joint-line catch can suggest a different structure. Note pain location, squat phase, swelling, locking, and injury history, then seek assessment if symptoms persist or function changes.",
      },
      {
        question: "Does squat depth make knee clicking worse?",
        answer: "It can make a click or crackle more noticeable because deeper bending changes kneecap contact and loads the joint differently. Depth is not automatically harmful, but do not force through a painful catch, blocked feeling, swelling, or instability. Use the deepest range that remains controlled and tolerable.",
      },
      {
        question: "Is knee clicking when bending down something to worry about?",
        answer: "In most cases, no. Clicking during bending or squatting is common because the kneecap presses harder against the femur during deep bends. It becomes more relevant if accompanied by pain, catching, or locking sensations.",
      },
      {
        question: "Why do my knees pop when going up stairs?",
        answer: "Stair climbing generates significantly more force through the kneecap joint than flat walking. This increased load can amplify normal clicking sounds. If there's no pain, it's usually related to kneecap tracking or gas bubble release.",
      },
      {
        question: "Is it normal for knees to click without pain?",
        answer: "Yes, painless knee clicking is very common and is considered a normal variation of joint movement. It can happen at any age and doesn't indicate cartilage damage or developing arthritis.",
      },
      {
        question: "What's the difference between knee clicking and popping?",
        answer: "Clicking is typically quiet, repetitive, and rhythmic, happening with each movement. Popping is usually louder, occurs as a single event, and is often caused by gas bubble release (cavitation) in the joint fluid.",
      },
      {
        question: "I heard a sudden loud pop in my knee but wasn't injured. Is that serious?",
        answer: "A loud pop can occur without lasting symptoms, but the sound alone cannot confirm the source. Check what follows. Pain, swelling, instability, loss of movement, or difficulty bearing weight deserves prompt assessment.",
      },
      {
        question: "Does knee clicking mean cartilage damage?",
        answer: "Not necessarily. While cartilage surface changes can contribute to clicking, the sound itself doesn't confirm damage. Most knee clicking is caused by harmless mechanisms like gas bubbles, tendon movement, or slight tracking variations.",
      },
      {
        question: "How can I reduce knee clicking during everyday movement?",
        answer: "Painless clicking does not need treatment. If stiffness or discomfort accompanies it, start activity gradually, change sustained sitting positions, and build knee and hip capacity at a tolerable level. These steps may improve comfort even if the sound remains.",
      },
      {
        question: "Can knee clicking happen more after exercise?",
        answer: "Yes. After exercise, temporary muscle fatigue can change how the kneecap tracks, and increased fluid in the joint can alter pressure dynamics. Both factors can make clicking more noticeable in the hours following a workout.",
      },
      {
        question: "Does cold weather make knee clicking worse?",
        answer: "Cold temperatures can thicken synovial fluid and tighten muscles around the knee, both of which can increase clicking frequency. Warming up before activity and keeping the knee area warm during cold weather can help reduce this effect.",
      },
      {
        question: "Should I use a knee massager for clicking knees?",
        answer: "Clicking itself does not require a massager. Gentle warmth or vibration may feel soothing when stiffness is present and the knee is not hot or swollen, but a device has not proven that it can correct tracking or make joint sounds disappear.",
      },
    ],
    seoTags: "knee clicking when walking,knee clicking when bending,knee clicking when straightening leg,knee popping when walking,knees click when walking,knee popping when extending,knee clicking on stairs,knee clicking going up stairs,knee clicking going down stairs,knee clicks when walking up stairs,knee pops when bending,knee pain clicking,why does my knee pop when i walk,why does my knee pop when i bend it,knee clicking when i walk,why does my knee click when i walk up stairs,why does my knee click when going down stairs,why does my knee click when i straighten my leg,knee clicking when bending and straightening,clicking sound in knee when walking,knee clicking squatting,knee popping sound,movement-related knee sounds",
    sources: [
      {
        title: "Noisy Knees: Crepitus Prevalence and Association With Structural Pathology",
        publisher: "British Journal of Sports Medicine via PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/39375004/",
      },
      {
        title: "Knee Crepitus and Patellofemoral Pain, Function, and Activity",
        publisher: "Physical Therapy in Sport via PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/29890402/",
      },
      {
        title: "Women With Patellofemoral Pain and Knee Crepitus Have Reduced Knee Flexion Angle During Stair Ascent",
        publisher: "Physical Therapy in Sport via PubMed",
        url: "https://pubmed.ncbi.nlm.nih.gov/33373904/",
      },
      {
        title: "Patellofemoral Pain Syndrome",
        publisher: "American Academy of Orthopaedic Surgeons",
        url: "https://orthoinfo.aaos.org/en/diseases--conditions/patellofemoral-pain-syndrome/",
      },
      {
        title: "Knee pain: causes, self-care and when to get help",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/knee-pain/",
      },
      {
        title: "Knee Pain: What It Is, Causes, Treatment & Relief",
        publisher: "Cleveland Clinic",
        url: "https://my.clevelandclinic.org/health/symptoms/21207-knee-pain",
      },
    ],
  },
  cta: "knee-clicking-when-walking",
};
