import type { ArticleData } from "./articles/types";
import { applyArticleSourceStandards } from "./article-source-standards";

const recentArticleLoaders: Record<string, () => Promise<ArticleData>> = {
  "heated-knee-massager-fit": () => import("./articles/heated-knee-massager-fit").then(module => module.guide.article),
  "arch-support-slippers-vs-recovery-slides": () => import("./articles/arch-support-slippers-vs-recovery-slides").then(module => module.guide.article),
  "where-is-knee-joint-line": () => import("./articles/where-is-knee-joint-line").then(module => module.guide.article),
  "knee-brace-ski-boot-fit": () => import("./articles/knee-brace-ski-boot-fit").then(module => module.guide.article),
  "running-shoes-flat-feet-sensitive-knees": () => import("./articles/running-shoes-flat-feet-sensitive-knees").then(module => module.guide.article),
  "knee-pain-diary-printable": () => import("./articles/knee-pain-diary-printable").then(module => module.guide.article),
  "walking-pad-vs-under-desk-bike": () => import("./articles/walking-pad-vs-under-desk-bike").then(module => module.guide.article),
  "knee-massager-modes-heat-vibration-compression": () => import("./articles/knee-massager-modes-heat-vibration-compression").then(module => module.guide.article),
  "knee-massager-limited-hand-strength": () => import("./articles/knee-massager-limited-hand-strength").then(module => module.guide.article),
  "flying-with-rechargeable-knee-massager": () => import("./articles/flying-with-rechargeable-knee-massager").then(module => module.guide.article),
  "clean-heated-knee-wrap": () => import("./articles/clean-heated-knee-wrap").then(module => module.guide.article),
  "tens-unit-vs-knee-massager": () => import("./articles/tens-unit-vs-knee-massager").then(module => module.guide.article),
  "open-vs-closed-patella-sleeves": () => import("./articles/open-vs-closed-patella-sleeves").then(module => module.guide.article),
  "unloader-vs-hinged-knee-braces": () => import("./articles/unloader-vs-hinged-knee-braces").then(module => module.guide.article),
  "compression-socks-limited-reach": () => import("./articles/compression-socks-limited-reach").then(module => module.guide.article),
  "wide-calf-compression-socks-between-sizes": () => import("./articles/wide-calf-compression-socks-between-sizes").then(module => module.guide.article),
  "closed-back-vs-open-back-slippers": () => import("./articles/closed-back-vs-open-back-slippers").then(module => module.guide.article),
  "orthotics-in-house-slippers": () => import("./articles/orthotics-in-house-slippers").then(module => module.guide.article),
  "wide-high-volume-house-slippers": () => import("./articles/wide-high-volume-house-slippers").then(module => module.guide.article),
  "bombas-vs-oofos-house-slippers": () => import("./articles/bombas-vs-oofos-house-slippers").then(module => module.guide.article),
  "rocker-sole-vs-traditional-walking-shoes": () => import("./articles/rocker-sole-vs-traditional-walking-shoes").then(module => module.guide.article),
  "max-cushion-vs-stability-running-shoes": () => import("./articles/max-cushion-vs-stability-running-shoes").then(module => module.guide.article),
  "running-shoes-with-orthotics-fit-check": () => import("./articles/running-shoes-with-orthotics-fit-check").then(module => module.guide.article),
  "running-shoe-outsole-midsole-wear": () => import("./articles/running-shoe-outsole-midsole-wear").then(module => module.guide.article),
  "kneecap-swelling-vs-whole-knee": () => import("./articles/kneecap-swelling-vs-whole-knee").then(module => module.guide.article),
  "bakers-cyst-behind-knee": () => import("./articles/bakers-cyst-behind-knee").then(module => module.guide.article),
  "knee-flexion-extension-visual-guide": () => import("./articles/knee-flexion-extension-visual-guide").then(module => module.guide.article),
  "joint-space-narrowing-knee-xray": () => import("./articles/joint-space-narrowing-knee-xray").then(module => module.guide.article),
  "knee-mri-report-glossary": () => import("./articles/knee-mri-report-glossary").then(module => module.guide.article),
  "knee-pain-appointment-checklist": () => import("./articles/knee-pain-appointment-checklist").then(module => module.guide.article),
  "knee-ligament-map-acl-mcl-lcl-pcl": () => import("./articles/knee-ligament-map-acl-mcl-lcl-pcl").then(module => module.guide.article),
  "patellar-vs-quadriceps-tendon-location": () => import("./articles/patellar-vs-quadriceps-tendon-location").then(module => module.guide.article),
  "knee-pain-body-map-printable": () => import("./articles/knee-pain-body-map-printable").then(module => module.guide.article),
  "snowshoeing-sensitive-knees": () => import("./articles/snowshoeing-sensitive-knees").then(module => module.guide.article),
  "snowboarding-front-back-knee-stance": () => import("./articles/snowboarding-front-back-knee-stance").then(module => module.guide.article),
  "cross-country-skiing-classic-vs-skate-knees": () => import("./articles/cross-country-skiing-classic-vs-skate-knees").then(module => module.guide.article),
  "ice-skating-knees-sore": () => import("./articles/ice-skating-knees-sore").then(module => module.guide.article),
  "snow-shoveling-sensitive-knees": () => import("./articles/snow-shoveling-sensitive-knees").then(module => module.guide.article),
  "ice-cleats-vs-winter-boots-sidewalks": () => import("./articles/ice-cleats-vs-winter-boots-sidewalks").then(module => module.guide.article),
  "walking-pad-belt-length-width": () => import("./articles/walking-pad-belt-length-width").then(module => module.guide.article),
  "accessible-home-cardio-corner": () => import("./articles/accessible-home-cardio-corner").then(module => module.guide.article),
  "five-times-vs-thirty-second-chair-stand": () => import("./articles/five-times-vs-thirty-second-chair-stand").then(module => module.guide.article),
  "wall-sit-vs-spanish-squat": () => import("./articles/wall-sit-vs-spanish-squat").then(module => module.guide.article),
  "forward-vs-reverse-lunge-knee": () => import("./articles/forward-vs-reverse-lunge-knee").then(module => module.guide.article),
  "leg-press-knee-pain-seat-depth": () => import("./articles/leg-press-knee-pain-seat-depth").then(module => module.guide.article),
  "elliptical-vs-stationary-bike-stiff-knees": () => import("./articles/elliptical-vs-stationary-bike-stiff-knees").then(module => module.guide.article),
  "chair-height-easier-sit-to-stand": () => import("./articles/chair-height-easier-sit-to-stand").then(module => module.guide.article),
  "car-entry-exit-stiff-knees": () => import("./articles/car-entry-exit-stiff-knees").then(module => module.guide.article),
  "gardening-kneeling-bench-stool-raised-bed": () => import("./articles/gardening-kneeling-bench-stool-raised-bed").then(module => module.guide.article),
  "trekking-poles-downhill-technique": () => import("./articles/trekking-poles-downhill-technique").then(module => module.guide.article),
  "gifts-for-parents-with-knee-pain": () => import("./articles/gifts-for-parents-with-knee-pain").then(module => module.giftsForParentsWithKneePain.article),
  "indoor-vs-outdoor-slippers-winter": () => import("./articles/indoor-vs-outdoor-slippers-winter").then(module => module.indoorVsOutdoorSlippersWinter.article),
  "knee-braces-for-skiing": () => import("./articles/knee-braces-for-skiing").then(module => module.kneeBracesForSkiing.article),
  "knee-pain-after-marathon": () => import("./articles/knee-pain-after-marathon").then(module => module.kneePainAfterMarathon.article),
  "knee-pain-after-turkey-trot": () => import("./articles/knee-pain-after-turkey-trot").then(module => module.kneePainAfterTurkeyTrot.article),
  "turkey-trot-guide-sensitive-knees": () => import("./articles/turkey-trot-guide-sensitive-knees").then(module => module.turkeyTrotGuideSensitiveKnees.article),
  "turkey-trot-run-walk-preparation": () => import("./articles/turkey-trot-run-walk-preparation").then(module => module.turkeyTrotRunWalkPreparation.article),
  "turkey-trot-warm-up": () => import("./articles/turkey-trot-warm-up").then(module => module.turkeyTrotWarmUp.article),
  "post-ride-knee-recovery": () => import("./articles/post-ride-knee-recovery").then(module => module.postRideKneeRecovery.article),
  "indoor-cycling-knee-pain": () => import("./articles/indoor-cycling-knee-pain").then(module => module.indoorCyclingKneePain.article),
  "shorter-cranks-knee-pain": () => import("./articles/shorter-cranks-knee-pain").then(module => module.shorterCranksKneePain.article),
  "cycling-knee-osteoarthritis": () => import("./articles/cycling-knee-osteoarthritis").then(module => module.cyclingKneeOsteoarthritis.article),
  "cycling-cleats-knee-pain": () => import("./articles/cycling-cleats-knee-pain").then(module => module.cyclingCleatsKneePain.article),
  "strength-training-cyclists-knees": () => import("./articles/strength-training-cyclists-knees").then(module => module.strengthTrainingCyclistsKnees.article),
  "knee-sleeves-for-cycling": () => import("./articles/knee-sleeves-for-cycling").then(module => module.kneeSleevesForCycling.article),
  "e-bikes-bad-knees": () => import("./articles/e-bikes-bad-knees").then(module => module.eBikesBadKnees.article),
  "cycling-after-knee-replacement": () => import("./articles/cycling-after-knee-replacement").then(module => module.cyclingAfterKneeReplacement.article),
  "knee-pain-after-basketball": () => import("./articles/knee-pain-after-basketball").then(module => module.kneePainAfterBasketball.article),
  "jumpers-knee-basketball": () => import("./articles/jumpers-knee-basketball").then(module => module.jumpersKneeBasketball.article),
  "knee-sleeves-for-basketball": () => import("./articles/knee-sleeves-for-basketball").then(module => module.kneeSleevesForBasketball.article),
  "basketball-shoes-knee-pain": () => import("./articles/basketball-shoes-knee-pain").then(module => module.basketballShoesKneePain.article),
  "basketball-warm-up-knees": () => import("./articles/basketball-warm-up-knees").then(module => module.basketballWarmUpKnees.article),
  "knee-pain-landing-basketball": () => import("./articles/knee-pain-landing-basketball").then(module => module.kneePainLandingBasketball.article),
  "return-to-basketball-knee-pain": () => import("./articles/return-to-basketball-knee-pain").then(module => module.returnToBasketballKneePain.article),
  "basketball-after-40-knee-recovery": () => import("./articles/basketball-after-40-knee-recovery").then(module => module.basketballAfter40KneeRecovery.article),
  "knee-sleeves-for-running": () =>
    import("./articles/knee-sleeves-for-running").then(
      (module) => module.kneeSleevesForRunning.article,
    ),
  "best-sandals-knee-pain": () =>
    import("./articles/best-sandals-knee-pain").then(
      (module) => module.bestSandalsKneePain.article,
    ),
  "best-hiking-poles-bad-knees": () =>
    import("./articles/best-hiking-poles-bad-knees").then(
      (module) => module.bestHikingPolesBadKnees.article,
    ),
  "diclofenac-gel-knee-pain": () =>
    import("./articles/diclofenac-gel-knee-pain").then(
      (module) => module.diclofenacGelKneePain.article,
    ),
  "capsaicin-cream-knee-pain": () =>
    import("./articles/capsaicin-cream-knee-pain").then(
      (module) => module.capsaicinCreamKneePain.article,
    ),
  "nordic-hamstring-curl-knee-health": () =>
    import("./articles/nordic-hamstring-curl-knee-health").then(
      (module) => module.nordicHamstringCurlKneeHealth.article,
    ),
  "cyclist-squat-knee-strength": () =>
    import("./articles/cyclist-squat-knee-strength").then(
      (module) => module.cyclistSquatKneeStrength.article,
    ),
  "knee-taping-stability-pfps": () =>
    import("./articles/knee-taping-stability-pfps").then(
      (module) => module.kneeTapingStabilityPfps.article,
    ),
  "tens-unit-knee-pain": () =>
    import("./articles/tens-unit-knee-pain").then(
      (module) => module.tensUnitKneePain.article,
    ),
  "cold-therapy-machine-knee": () =>
    import("./articles/cold-therapy-machine-knee").then(
      (module) => module.coldTherapyMachineKnee.article,
    ),
  "are-knees-over-toes-bad": () =>
    import("./articles/are-knees-over-toes-bad").then(
      (module) => module.areKneesOverToesBad.article,
    ),
  "tibialis-raises-knee-strength": () =>
    import("./articles/tibialis-raises-knee-strength").then(
      (module) => module.tibialisRaisesKneeStrength.article,
    ),
  "banded-tke-knee-exercise": () =>
    import("./articles/banded-tke-knee-exercise").then(
      (module) => module.bandedTkeKneeExercise.article,
    ),
  "spanish-squat-patellar-tendon": () =>
    import("./articles/spanish-squat-patellar-tendon").then(
      (module) => module.spanishSquatPatellarTendon.article,
    ),
  "step-down-exercise-knee-control": () =>
    import("./articles/step-down-exercise-knee-control").then(
      (module) => module.stepDownExerciseKneeControl.article,
    ),
  "stairmaster-vs-incline-treadmill-knees": () =>
    import("./articles/stairmaster-vs-incline-treadmill-knees").then(
      (module) => module.stairmasterVsInclineTreadmillKnees.article,
    ),
  "incline-walking-knee-pain": () =>
    import("./articles/incline-walking-knee-pain").then(
      (module) => module.inclineWalkingKneePain.article,
    ),
  "reformer-pilates-knee-pain": () =>
    import("./articles/reformer-pilates-knee-pain").then(
      (module) => module.reformerPilatesKneePain.article,
    ),
  "aqua-jogging-knee-pain": () =>
    import("./articles/aqua-jogging-knee-pain").then(
      (module) => module.aquaJoggingKneePain.article,
    ),
  "downhill-running-knee-pain": () =>
    import("./articles/downhill-running-knee-pain").then(
      (module) => module.downhillRunningKneePain.article,
    ),
  "hyrox-knee-pain": () =>
    import("./articles/hyrox-knee-pain").then(
      (module) => module.hyroxKneePain.article,
    ),
  "rucking-knee-pain": () =>
    import("./articles/rucking-knee-pain").then(
      (module) => module.ruckingKneePain.article,
    ),
  "padel-knee-pain": () =>
    import("./articles/padel-knee-pain").then(
      (module) => module.padelKneePain.article,
    ),
  "trail-running-knee-pain": () =>
    import("./articles/trail-running-knee-pain").then(
      (module) => module.trailRunningKneePain.article,
    ),
  "knee-xray-vs-mri-vs-ultrasound": () =>
    import("./articles/knee-xray-vs-mri-vs-ultrasound").then(
      (module) => module.kneeXrayVsMriVsUltrasound.article,
    ),
  "osgood-schlatter-adults": () =>
    import("./articles/osgood-schlatter-adults").then(
      (module) => module.osgoodSchlatterAdults.article,
    ),
  "peroneal-nerve-compression-knee": () =>
    import("./articles/peroneal-nerve-compression-knee").then(
      (module) => module.peronealNerveCompressionKnee.article,
    ),
  "saphenous-nerve-knee-pain": () =>
    import("./articles/saphenous-nerve-knee-pain").then(
      (module) => module.saphenousNerveKneePain.article,
    ),
  "knee-numbness-guide": () =>
    import("./articles/knee-numbness-guide").then(
      (module) => module.kneeNumbnessGuide.article,
    ),
  "osteochondral-lesion-knee": () =>
    import("./articles/osteochondral-lesion-knee").then(
      (module) => module.osteochondralLesionKnee.article,
    ),
  "best-low-impact-cardio-knee-pain": () =>
    import("./articles/best-low-impact-cardio-knee-pain").then(
      (module) => module.bestLowImpactCardioKneePain.article,
    ),
  "backward-walking-knee-pain": () =>
    import("./articles/backward-walking-knee-pain").then(
      (module) => module.backwardWalkingKneePain.article,
    ),
  "collagen-peptides-knee-pain": () =>
    import("./articles/collagen-peptides-knee-pain").then(
      (module) => module.collagenPeptidesKneePain.article,
    ),
  "turmeric-curcumin-knee-pain": () =>
    import("./articles/turmeric-curcumin-knee-pain").then(
      (module) => module.turmericCurcuminKneePain.article,
    ),
  "varicose-veins-knee-pain": () =>
    import("./articles/varicose-veins-knee-pain").then(
      (module) => module.varicoseVeinsKneePain.article,
    ),
  "knee-osteoarthritis-vs-rheumatoid-arthritis": () =>
    import("./articles/knee-osteoarthritis-vs-rheumatoid-arthritis").then(
      (module) => module.kneeOsteoarthritisVsRheumatoidArthritis.article,
    ),
};

export const recentArticleLoaderSlugs = Object.freeze(Object.keys(recentArticleLoaders));

export async function loadRecentArticleBySlug(slug: string): Promise<ArticleData | undefined> {
  const loader = recentArticleLoaders[slug];
  if (!loader) return undefined;
  const article = await loader();
  return article.slug === slug ? applyArticleSourceStandards(article) : undefined;
}
