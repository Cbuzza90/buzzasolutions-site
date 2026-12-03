const boeingFimUrl = "https://electronicsandbooks.com/edt/manual/Hardware/B/Boeing/757/757_GUI_FIM_D633N632_TD/PDF/FM___061.PDF";
const boeingHydraulicsUrl = "https://electronicsandbooks.com/edt/manual/Hardware/B/Boeing/757/757_GUI_AMM_D633N132_TD/PDF/29___060.pdf";

const coursePdfs = {
  1: { filename: "AMEM10033_Test3_Part1_Study_Package.pdf", sha256: "6c5bfb841e11755579d2b15e070ab59fb79d643fe121e29aa232dbd2165c9eec" },
  2: { filename: "AMEM10033_Test3_Part2_Robinson_R44_Manual.pdf", sha256: "0ec5135c94d8d76deaa95a59e251e5dce8b194474cc3dcf5e34830f05af9db95" },
};

function packagePage(part, pdfPage, document, section, printedPage, topic) {
  return {
    document,
    locator: printedPage ? `${section} · printed p. ${printedPage}` : `Part 1 PDF p. ${pdfPage}`,
    linkLabel: printedPage ? `Open page ${printedPage}` : `Open PDF page ${pdfPage}`,
    topic,
    pdfLabel: printedPage ? `Part ${part} PDF p. ${pdfPage}` : undefined,
    sourceFile: coursePdfs[part],
    pdfPage,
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

function externalPage(url, document, section, printedPage, topic, findText) {
  return {
    document,
    locator: `${section} · printed p. ${printedPage}`,
    linkLabel: "Open Boeing PDF",
    topic,
    href: `${url}#search=${encodeURIComponent(`"${findText}"`)}`,
    findText,
  };
}

export const boeingPages = {
  eicasLevels: externalPage(boeingFimUrl, "Boeing 757 FIM D633N632", "EICAS Message List", "1", "EICAS message levels A, B and C", "Level A (Warning)"),
  eicasMaintenance: externalPage(boeingFimUrl, "Boeing 757 FIM D633N632", "EICAS Message List", "2", "EICAS maintenance message level M", "Level M (maintenance)"),
  eicasHyd: externalPage(boeingFimUrl, "Boeing 757 FIM D633N632", "EICAS Message List", "9", "Center hydraulic pressure message", "C HYD SYS PRESS"),
  breakers: externalPage(boeingHydraulicsUrl, "Boeing 757 FIM / AMM Chapter 29", "29-11-00 · Figure 101, sheet 1", "101", "Hydraulic circuit breaker component index", "C4023"),
  rightExchanger: externalPage(boeingHydraulicsUrl, "Boeing 757 AMM D633N132", "29-11-26", "404", "Right hydraulic heat exchanger access panel", "641BB"),
  centerReservoir: externalPage(boeingHydraulicsUrl, "Boeing 757 AMM D633N132", "29-11-21", "401", "Center hydraulic reservoir access panel", "197KL"),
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

const coursePages = Object.fromEntries(Object.entries(lectureTopics).map(([number, title]) => {
  const pdfPage = Number(number);
  return [pdfPage, packagePage(1, pdfPage, "AMEM 10033 Test 3 Study Package", undefined, undefined, title)];
}));

export function techPubCoursePages(...pages) {
  return pages.map(number => coursePages[number]);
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
    return [{ ...coursePages[pdfPage], excerpt }];
  }
  return techPubCoursePages(...(reviewPagesByItem[id] ?? reviewPagesByItem[id.split("-")[0]]));
}

export function studyPageReferenceText(page) {
  return [page.document, page.locator, page.pdfLabel, page.topic].filter(Boolean).join(" · ");
}
