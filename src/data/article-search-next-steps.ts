export interface ArticleSearchNextStep {
  href: string;
  headline: string;
  text: string;
}

/**
 * A single editorial next step for search visitors landing on established guides.
 * These are intentionally informational and live directly after the quick answer.
 */
export const articleSearchNextSteps: Record<string, ArticleSearchNextStep> = {
  "can-running-shoes-cause-knee-pain": {
    href: "/guides/best-running-shoes-knee-pain",
    headline: "Choose the next shoe by the feature that failed",
    text: "Compare fit, cushioning, stability, and surface after the current pair has passed or failed a controlled test.",
  },
  "knee-pain-after-flights": {
    href: "/guides/knee-pain-getting-up-after-sitting",
    headline: "Compare the first steps after prolonged sitting",
    text: "Use the sitting guide to separate brief start-up stiffness from a pattern that keeps limiting ordinary walking.",
  },
  "best-running-shoes-knee-pain": {
    href: "/guides/running-knee-pain-guide",
    headline: "Match the shoe decision to your running pattern",
    text: "Compare load, terrain, cadence and pain location before changing footwear again.",
  },
  "knee-pain-after-exercise": {
    href: "/guides/knee-recovery-exercises-after-workout",
    headline: "Build the next 24 hours into a simple recovery plan",
    text: "Use the recovery sequence to adjust movement, workload and the next-morning check without changing every variable at once.",
  },
  "infrared-knee-massager-guide-2026": {
    href: "/guides/do-knee-massagers-work",
    headline: "Check what knee massagers can realistically do",
    text: "Compare warmth, vibration and red light claims before treating any feature list as proof of a medical result.",
  },
  "knee-compression-sleeve-sizing-guide": {
    href: "/guides/knee-brace-vs-compression-sleeve",
    headline: "Choose the support category before choosing a size",
    text: "Compare sleeves, braces and straps so the fit check matches the kind of support you actually need.",
  },
  "burning-sensation-in-knee": {
    href: "/guides/knee-pain-locations-visual-guide",
    headline: "Map the area that feels different",
    text: "Use the front, back and side views to describe the location more precisely.",
  },
  "meniscus-knee-pain-location-chart": {
    href: "/guides/knee-brace-vs-compression-sleeve",
    headline: "Compare sleeves with hinged braces",
    text: "See the differences in coverage and structure before looking at sizing.",
  },
  "hip-to-knee-pain-location-chart": {
    href: "/guides/knee-discomfort-lower-back-hips",
    headline: "Look beyond the knee diagram",
    text: "Explore how the hip and lower back fit into a wider description of discomfort.",
  },
  "sharp-knee-pain-guide": {
    href: "/guides/sudden-knee-pain-guide",
    headline: "Did it start unexpectedly?",
    text: "Read the sudden-onset guide for warning signs and questions to take to an appointment.",
  },
  "cycling-knee-pain-bike-fit": {
    href: "/guides/knee-sleeves-for-cycling",
    headline: "Check fit with a bent knee",
    text: "Compare sleeves, warmers and braces in a riding position.",
  },
  "sudden-knee-pain-guide": {
    href: "/guides/knee-pain-locations-visual-guide",
    headline: "Describe where it started",
    text: "Use a visual map to record the location for your appointment.",
  },
  "it-band-pain-location-diagram": {
    href: "/guides/side-knee-pain-comfort-guide",
    headline: "Compare inner and outer knee locations",
    text: "Use the side view to describe the area without guessing the cause.",
  },
  "knee-pain-locations-visual-guide": {
    href: "/guides/meniscus-knee-pain-location-chart",
    headline: "Zoom in on the joint line",
    text: "Compare the inner and outer joint line on a more detailed chart.",
  },
  "do-knee-massagers-work": {
    href: "/guides/best-infrared-knee-massagers",
    headline: "Compare device specifications",
    text: "Look at fit, controls and documented light output before comparing models.",
  },
  "heat-vs-ice-for-knees": {
    href: "/guides/smart-heated-knee-braces-2026",
    headline: "What does a heated knee brace offer?",
    text: "Compare cordless wraps and structured supports by fit, power and controls.",
  },
};
