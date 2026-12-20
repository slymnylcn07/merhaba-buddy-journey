// Product copy is editorially matched to the guide topic and placement.
interface ReaderPath {
  midLabel: string;
  endLabel: string;
  text: string;
  button: string;
  end?: { text: string; button: string };
}

export const readerPaths: Partial<Record<string, ReaderPath>> = {
  "burning-sensation-in-knee": {
    midLabel: "Heat and vibration, explained",
    endLabel: "A closer look at cordless wraps",
    text: "Three vibration settings are available from the touch panel.",
    button: "View massager and price",
    end: {
      text: "The rechargeable wrap runs cordlessly and adjusts with wraparound straps.",
      button: "Shop the FlexiKnee massager",
    },
  },
  "meniscus-knee-pain-location-chart": {
    midLabel: "Sleeve or brace?",
    endLabel: "Before you choose a size",
    text: "This flexible sleeve offers compression without rigid hinges. Check the measurements before choosing a size.",
    button: "Check sleeve fit",
  },
  "hip-to-knee-pain-location-chart": {
    midLabel: "How an insert fits in your shoe",
    endLabel: "Compare shape and fit",
    text: "Check the space inside your shoes and compare the shape of your current insert with this one.",
    button: "Explore insole fit",
  },
  "sharp-knee-pain-guide": {
    midLabel: "How the wrap fits",
    endLabel: "Inside the control panel",
    text: "Adjustable straps let you position the wrap and keep the touch panel within reach.",
    button: "View massager and price",
    end: {
      text: "The touch panel puts vibration and red light settings in one place.",
      button: "Shop the FlexiKnee massager",
    },
  },
  "cycling-knee-pain-bike-fit": {
    midLabel: "Fit in a riding position",
    endLabel: "Compare sleeve measurements",
    text: "Compare the sleeve’s cut and sizing with your usual riding kit. Bike setup is a separate decision.",
    button: "Explore sleeve sizing",
  },
  "sudden-knee-pain-guide": {
    midLabel: "What a knee massager looks like",
    endLabel: "A closer look at fit and controls",
    text: "A cordless battery sits inside the wrap, with the controls on top.",
    button: "View massager and price",
    end: {
      text: "The wrap has adjustable straps and three vibration settings.",
      button: "Shop the FlexiKnee massager",
    },
  },
  "it-band-pain-location-diagram": {
    midLabel: "Where the sleeve sits",
    endLabel: "Check coverage at the edges",
    text: "See where the top and bottom edges sit and how the opening fits around the kneecap.",
    button: "See the sleeve design",
  },
  "knee-pain-locations-visual-guide": {
    midLabel: "Where a wrap sits on the knee",
    endLabel: "A closer look at wrap coverage",
    text: "Use the demonstration to check strap placement and coverage before comparing controls.",
    button: "View wrap and controls",
  },
  "do-knee-massagers-work": {
    midLabel: "Watch a knee massager in use",
    endLabel: "Compare the massage modes",
    text: "Watch the wrap being fitted, then compare the heat and vibration settings with your preferences.",
    button: "Explore massager settings",
  },
  "heat-vs-ice-for-knees": {
    midLabel: "How adjustable warmth works",
    endLabel: "Compare the heat settings",
    text: "This cordless wrap provides adjustable heat and optional vibration. It has no cooling mode.",
    button: "Compare heat settings",
  },
  "best-running-shoes-knee-pain": {
    midLabel: "Fit inside a running shoe",
    endLabel: "Check the insole sizing",
    text: "Compare the shape and fit with your original insert before deciding whether to switch.",
    button: "Explore sport insoles",
  },
  "best-supplements-for-knee-pain": {
    midLabel: "A wearable comfort option",
    endLabel: "A closer look at the at-home setup",
    text: "This wearable wrap combines adjustable warmth and three vibration settings for everyday comfort.",
    button: "View massager and price",
    end: {
      text: "The rechargeable battery and adjustable straps make it easy to set up a session at home.",
      button: "Shop the FlexiKnee massager",
    },
  },
  "smart-heated-knee-braces-2026": {
    midLabel: "How a soft heated wrap fits",
    endLabel: "Compare power and fit",
    text: "Compare this rechargeable comfort wrap with the structural braces discussed above.",
    button: "Review the heated wrap",
  },
  "infrared-knee-massager-guide-2026": {
    midLabel: "Match the features to the checklist",
    endLabel: "Check the device specifications",
    text: "Compare adjustable heat, red light and vibration with the device checklist in this guide.",
    button: "View device features",
  },
  "best-infrared-knee-massagers": {
    midLabel: "Compare heat and vibration",
    endLabel: "A closer look at the specifications",
    text: "Review the listed settings on this heated wrap. Infrared output is not assumed.",
    button: "Check device features",
  },
};
