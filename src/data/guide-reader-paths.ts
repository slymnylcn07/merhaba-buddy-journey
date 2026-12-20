// One editorial decision per guide. Never infer a diagnosis from a page view.
interface ReaderPath {
  headline: string;
  text: string;
  button: string;
  readingFirst?: boolean;
}

export const readerPaths: Partial<Record<string, ReaderPath>> = {
  "burning-sensation-in-knee": {
    headline: "What does a heated wrap actually do?",
    text: "A burning sensation alone is not a reason to use heat. Review the guide’s warning signs first.",
    button: "Check device specifications",
    readingFirst: true,
  },
  "meniscus-knee-pain-location-chart": {
    headline: "Looking for a sleeve or a brace?",
    text: "This flexible sleeve offers compression without rigid hinges. Check the measurements before choosing a size.",
    button: "Check sleeve fit",
  },
  "hip-to-knee-pain-location-chart": {
    headline: "Comparing inserts for everyday shoes?",
    text: "Check the space inside your shoes and compare the shape of your current insert with this one.",
    button: "Explore insole fit",
  },
  "sharp-knee-pain-guide": {
    headline: "Before considering a comfort device",
    text: "A product cannot explain sudden or sharp pain. Read the safety section before considering a purchase.",
    button: "Read product details",
    readingFirst: true,
  },
  "cycling-knee-pain-bike-fit": {
    headline: "Considering a sleeve for your ride?",
    text: "Compare the sleeve’s cut and sizing with your usual riding kit. Bike setup is a separate decision.",
    button: "Explore sleeve sizing",
  },
  "sudden-knee-pain-guide": {
    headline: "Take time to understand a new symptom",
    text: "Check the warning signs above first. This wrap is for everyday comfort and cannot assess an injury.",
    button: "Review wrap features",
    readingFirst: true,
  },
  "it-band-pain-location-diagram": {
    headline: "How much of the knee does a sleeve cover?",
    text: "See where the top and bottom edges sit and how the opening fits around the kneecap.",
    button: "See the sleeve design",
  },
  "knee-pain-locations-visual-guide": {
    headline: "See where the wrap sits on the knee",
    text: "Use the demonstration to check strap placement and coverage before comparing controls.",
    button: "View wrap and controls",
  },
  "do-knee-massagers-work": {
    headline: "See the controls in action",
    text: "Watch the wrap being fitted, then compare the heat and vibration settings with your preferences.",
    button: "Explore massager settings",
  },
  "heat-vs-ice-for-knees": {
    headline: "Already decided on warmth?",
    text: "This cordless wrap provides adjustable heat and optional vibration. It has no cooling mode.",
    button: "Compare heat settings",
  },
  "best-running-shoes-knee-pain": {
    headline: "Keeping your shoes and changing the insert?",
    text: "Compare the shape and fit with your original insert before deciding whether to switch.",
    button: "Explore sport insoles",
  },
  "best-supplements-for-knee-pain": {
    headline: "Exploring everyday comfort options?",
    text: "See the controls and fit of a wearable wrap. It contains no supplements.",
    button: "See wrap details",
    readingFirst: true,
  },
  "smart-heated-knee-braces-2026": {
    headline: "Looking for warmth without rigid hinges?",
    text: "Compare this rechargeable comfort wrap with the structural braces discussed above.",
    button: "Review the heated wrap",
  },
  "best-infrared-knee-massagers": {
    headline: "Comparing heat and vibration instead?",
    text: "Review the listed settings on this heated wrap. Infrared output is not assumed.",
    button: "Check device features",
  },
};
