import previewSizes from "./techPubModule3PreviewSizes.json" with { type: "json" };

function packagePage(part, pdfPage, document, section, printedPage, topic) {
  const [width, height] = previewSizes[`${part}-${pdfPage}`];
  const locator = printedPage ? `${section} · printed p. ${printedPage}` : `Part ${part} PDF p. ${pdfPage}`;
  return {
    document,
    locator,
    linkLabel: printedPage ? `Open page ${printedPage}` : `Open PDF page ${pdfPage}`,
    topic,
    pdfLabel: printedPage ? `Part ${part} PDF p. ${pdfPage}` : undefined,
    pdfPage,
    preview: {
      src: `/publications/module-3/page-previews/part-${part}-p${pdfPage}.webp`,
      alt: `${topic} · ${document} · ${locator}`,
      crop: { x: 0, y: 0, width, height, imageWidth: width, imageHeight: height },
    },
  };
}

const md = (section, printedPage, pdfPage, topic) => packagePage(1, pdfPage, "MD Helicopters CSP-HMI-3", section, printedPage, topic);
const r44 = (section, printedPage, pdfPage, topic) => packagePage(2, pdfPage, "Robinson R44 Maintenance Manual", section, printedPage, topic);

export const mdPages = {
  heatedPitot: md("95-10-10 · Table 201", "210", 189, "Heated pitot-static troubleshooting"),
  standardPitot: md("95-10-00 · Table 201", "207", 177, "Standard pitot-static troubleshooting"),
  verticalSpeed: md("95-10-30 · Table 201", "205", 216, "Vertical speed indicator troubleshooting"),
  positionLights: md("96-40-00 · Table 201", "201", 563, "Night lighting system troubleshooting"),
  collinsTrouble: md("97-02-00 · Table 101", "102", 649, "Collins intercom troubleshooting"),
  thermocouple: md("95-30-00", "401", 248, "Thermocouple wiring harness maintenance"),
  totCalibration: md("95-30-00 · §3", "501", 257, "TOT indicating system calibration"),
  totExceedance: md("95-30-00 · Table 503", "506", 262, "C47M TOT indicator data"),
  collinsInstall: md("97-02-00", "901", 659, "Collins footswitch installation text"),
  collinsBalance: md("97-02-00 · Table 901", "902", 660, "Collins weight and balance"),
  collinsCable: md("97-02-00 · Figure 901", "903", 661, "Footswitch cable drawing"),
  collinsDoubler: md("97-02-00 · Figure 902", "904", 662, "Footswitch doubler drawing"),
};

export const r44Pages = {
  fuelGauge: r44("13.344", "13.4", 479, "Fuel quantity gauge"),
  ammeter: r44("13.345", "13.5", 480, "Ammeter and shunt"),
  airspeed: r44("13.400 · Troubleshooting chart", "13.5", 480, "Airspeed indicator troubleshooting"),
  starterSlow: r44("14.410 · Item 6", "14.7", 491, "Low starter cranking speed"),
  starterCauses: r44("14.410 · Item 4", "14.5", 489, "Starter causes and remedies referenced by item 6"),
  battery: r44("14.410 · Item 10", "14.7", 491, "Battery water consumption"),
  trimAdjust: r44("14.710", "14.21", 515, "Trim controller adjustment"),
  trimMultimeter: r44("14.710 · Continued", "14.22", 516, "Trim adjustment test equipment"),
  trimChart: r44("14.720 · Item 1", "14.22C", 519, "Trim strain gage bridge resistance chart"),
};

function boeingStudyPage(file, document, section, printedPage, topic, summary) {
  return {
    document,
    locator: `${section} · printed p. ${printedPage}`,
    linkLabel: "Open study PDF",
    topic,
    href: `/publications/module-3/boeing-study/${file}.pdf`,
    summary,
  };
}

const boeingFim = "Boeing 757 FIM D633N632";
const boeingAmm = "Boeing 757 AMM D633N132";

export const boeingPages = {
  eicasLevels: boeingStudyPage("eicas-levels", boeingFim, "EICAS Message List", "1", "EICAS message levels A, B and C",
    "A is warning, B is caution, and C is advisory."),
  eicasMaintenance: boeingStudyPage("eicas-maintenance", boeingFim, "EICAS Message List", "2", "EICAS maintenance message level M",
    "M is the maintenance level. Look for it on the maintenance display’s ECS/MSG page."),
  eicasHyd: boeingStudyPage("eicas-hydraulic-pressure", boeingFim, "EICAS Message List", "9", "Center hydraulic pressure message",
    "C HYD SYS PRESS indicates low center hydraulic system pressure. It is a level B caution under ATA 29."),
  breakers: boeingStudyPage("hydraulic-breakers", boeingAmm, "29-11-00 · Figure 101, sheet 1", "101", "Hydraulic circuit breaker component index",
    "On panel P11, C4023 is at 11D28 and C4014 is at 11K24."),
  rightExchanger: boeingStudyPage("heat-exchanger-access", boeingAmm, "29-11-26 · Access", "401", "Right hydraulic heat exchanger access panel",
    "The right main tank access panel is 641BB. The left main tank access panel is 541BB."),
  centerReservoir: boeingStudyPage("reservoir-access", boeingAmm, "29-11-21 · Access", "401", "Center hydraulic system reservoir",
    "The access panel for the central hydraulic service center in zone 197 is 197KL."),
};

const lectureTopics = {
  2: "Written review · Equipment identifier example",
  8: "FRM, FIM, WDM, SSM and AWL abbreviations",
  9: "Aircraft equipment abbreviations",
  10: "FRM and FIM workflow",
  11: "Fuel fault-code example",
  12: "EICAS messages and observed faults",
  13: "EICAS purpose",
  15: "Observed fault groups",
  16: "Pilot observations",
  17: "Cabin faults",
  18: "Ground crew reports",
  19: "Maintenance findings and log entries",
  21: "BITE information and inputs",
  22: "Generator discrepancy and FRM code",
  23: "Generator FIM task and AMM references",
  24: "Generator example outcome",
  31: "Wiring publication abbreviations",
  32: "Component box and wiring diagram reference",
  35: "Wiring diagram identifiers and connections",
  37: "Schematic purpose",
  41: "Piper PA-28-181 wire-code example",
  44: "ASM, AWM and AWL volumes",
  46: "Block schematic",
  49: "Simplified schematic",
  52: "Comprehensive schematic",
  55: "Schematic layout",
  57: "Normal SSM aircraft configuration",
  58: "Normal SSM electrical configuration and exceptions",
  59: "Nominal values and AMM limits",
  60: "Equipment numbers",
  62: "Equipment nomenclature",
  64: "LRU and non-LRU outlines",
  65: "Home schematic and continuation break",
  66: "Line Replaceable Unit definition",
  68: "Physical location labels",
  71: "Data bus convention",
  72: "Air-data schematic example",
  76: "Boeing 757 worksheet scenarios",
};

function coursePage(pdfPage) {
  return packagePage(1, pdfPage, "AMEM 10033 Test 3 Study Package", undefined, undefined, lectureTopics[pdfPage]);
}

export function techPubCoursePages(...pages) {
  return pages.map(coursePage);
}

const reviewPagesByItem = {
  1: [41], 2: [10], 3: [32], 5: [21], 6: [19], 7: [9], 8: [2, 32],
  9: [32], 10: [35], 11: [35], 12: [37], 13: [44], 14: [46, 49, 52], 15: [66], 16: [64],
  17: [71, 72], 18: [10, 11], 19: [13], 20: [15], 21: [46], 22: [52], 23: [55], 24: [65],
  "7-ssm": [8, 31], "7-wdm": [8], "7-fim": [8], "7-frm": [8], "7-awl": [8], "7-asm": [44],
  "14-block": [46], "14-simplified": [49], "14-comprehensive": [52],
  "20-pilot": [16], "20-cabin": [17], "20-ground": [18], "20-maintenance": [19],
};

const ssmConfigurationSources = {
  "4-engines": [57, "Engines shut down, thrust reversers locked and closed"],
  "4-flight-controls": [57, "Flaps, slats and speed brakes retracted"],
  "4-reversers": [57, "Engines shut down, thrust reversers locked and closed"],
  "4-doors": [57, "Doors and gear doors closed"],
  "4-brake": [58, "Parking brake applied"],
  "4-electrical": [58, "Aircraft electrical network de-energized"],
  "4-switches": [58, "All controls in normal, AUTO or OFF position."],
};

export function techPubReviewPages(id) {
  const configuration = ssmConfigurationSources[id];
  if (configuration) {
    const [pdfPage, excerpt] = configuration;
    return [{ ...coursePage(pdfPage), excerpt }];
  }
  return techPubCoursePages(...(reviewPagesByItem[id] ?? reviewPagesByItem[id.split("-")[0]]));
}

export function studyPageReferenceText(page) {
  return [page.document, page.locator, page.pdfLabel, page.topic, page.summary].filter(Boolean).join(" · ");
}
