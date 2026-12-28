import { structuresSizingSections } from "./structuresSizingGuide.js";
import { electricityBoldStudyNoteSections } from "./electricityBoldStudyNotes.js";
import { hardwareQuizNoteSections } from "./structuresHardwareQuizzes.js";
import { ataNoteSections } from "./ataCodePractice.js";
import { mathTest2NoteSections, mathTest2Diagrams } from "./mathTest2.js";
import { mathTest2ExtendedNotes } from "./mathTest2Extended.js";
import { mathTest2GroupedNotes } from "./mathTest2Grouped.js";
import { electricityModule2NoteSections, electricityModule2Diagrams } from "./electricityModule2.js";
import { safetyModule2NoteSections, safetyModule2PictogramDiagram } from "./safetyModule2.js";
import { safetyEasyReviewNoteSections, safetyEasyReviewDiagrams } from "./safetyEasyReview.js";
import { safetyTest2ReviewNoteSections } from "./safetyTest2Review.js";
import { techPubWorksheetNoteSections, techPubMediumNoteSections, techPubSourceLimit } from "./techPubWorksheetPractice.js";
import { techPubModule3Diagrams, techPubModule3NoteSections, techPubModule3Path } from "./techPubModule3Notes.js";
import { studyPageReferenceText } from "./techPubModule3Pages.js";
import { cotterPinNoteSections, cotterPinSource } from "./cotterPinPractice.js";
import { resistorNoteSections } from "./resistorBands.js";
import { enginesTest3Diagrams, enginesTest3NoteSections, enginesTest3Path } from "./enginesTest3.js";
import { enginesNoteSections } from "./enginesTest2.js";
import { aerodynamicsNoteSections, aerodynamicsDiagrams } from "./aerodynamicsModule2.js";
import { aerodynamicsModule3Diagrams, aerodynamicsModule3NoteSections, aerodynamicsModule3Path } from "./aerodynamicsModule3Notes.js";
import { practiceQuestionNotes } from "./practiceQuestionNotes.js";
import { aero4Path, aero4Notes } from "./aerodynamicsModule4.js";
import { enginesTest4Path, engines4Notes } from "./enginesTest4.js";
import { safetyTest3Path, safety3Notes } from "./safetyTest3.js";
import { safetyNoteSections } from "./safetyStudyNotes.js";
import { humanFactorsHealthNoteSections, humanFactorsHealthSources } from "./humanFactorsHealth.js";
import { electricityNoteSections } from "./electricityStudyNotes.js";
import { measuringToolsNoteSections, measuringToolsDiagrams } from "./measuringToolsPractice.js";
import { structuresHardwareNoteSections, structuresModule2Diagrams } from "./structuresModule2Review.js";
import { structuresNoteSections } from "./structuresStudyNotes.js";
import { systemsNoteSections } from "./systemsStudyNotes.js";
import { systemsModule2NoteSections, systemsModule2Diagrams } from "./systemsModule2.js";
import { systemsModule3NoteSections, systemsModule3Diagrams, systemsModule3Path } from "./systemsModule3Notes.js";
import { systemsDiagrams } from "./systemsMixedTest.js";

// Register notes for the exact module. A new module must not silently inherit
// unrelated notes just because it belongs to the same course.
export const studyNotesByModule = {
  [safetyTest3Path]: { course: "Safety", sections: safety3Notes, defaultOpenId: "safety3-overview", intro: "SAFE 10094 Test 3: toxic substances, aircraft run-up, radiation, aircraft jacking, investigation, lifting and dangerous goods.", basis: "Course basis: SAFE 10094 Test 3 Review, seven lecture decks and three-page T3 worksheet. Review questions are adapted; no separate practice quiz was provided. See source checks for ambiguities." },
  [aero4Path]: {
    course: "Aerodynamics",
    sections: aero4Notes,
    defaultOpenId: "aero4-terminology",
    intro: "Weight and balance terminology, formulas, levers, documentation and weighing procedures.",
    basis: "Course basis: supplied Fall 2025 Module 4 review; presentations 39–43; and 32 practice quiz questions and screenshots. Unshown dropdown choices were reconstructed from these materials. The distinction between an amendment and addendum is retained. These are study materials, not a substitute for approved aircraft data.",
  },
  [enginesTest4Path]: {
    course: "Engines",
    sections: engines4Notes,
    defaultOpenId: "engine4-overview",
    intro: "Test 4: bearings, load directions, gaskets and seals, removal and installation, cleaning, inspection and defects.",
    basis: "Course basis: AMEM 10057 Test 4 Review (R, 47 slides), 11 Bearings B10.01 (B, 34 slides), and 12 Bearings B10.02-.03 (S, 51 slides). Slide numbers appear in the question explanations. No separate practice quiz was supplied; review questions are adapted from the slides. These are study notes, not approved aircraft maintenance instructions.",
  },
  [techPubModule3Path]: {
    course: "Technical Publications",
    sections: techPubModule3NoteSections,
    diagrams: techPubModule3Diagrams,
    defaultOpenId: "techpub3-faults",
    intro: "Review fault reporting, schematic symbols and wire identifiers. Practise locating the relevant Boeing 757, MD Helicopters and Robinson R44 manual entries, and enlarge the R44 resistance chart.",
    basis: "AMEM 10033 Test 3 Part 1 Study Package (written review, lectures and both worksheets) and Part 2 Robinson R44 Manual. The MD manual is included in Part 1. References give printed manual and PDF pages where applicable. See Source checks for the three Boeing fault-code items that need the class reference.",
    sources: [
      { title: "Boeing 757 FIM D633N632 · EICAS message list", url: "https://electronicsandbooks.com/edt/manual/Hardware/B/Boeing/757/757_GUI_FIM_D633N632_TD/PDF/FM___061.PDF" },
      { title: "Boeing 757 AMM D633N132 · Chapter 29 hydraulic power", url: "https://electronicsandbooks.com/edt/manual/Hardware/B/Boeing/757/757_GUI_AMM_D633N132_TD/PDF/29___060.pdf" },
    ],
  },
  [systemsModule3Path]: {
    course: "Systems",
    sections: systemsModule3NoteSections,
    diagrams: systemsModule3Diagrams,
    defaultOpenId: "systems3-tubing",
    intro: "Study aircraft tubing, fittings, hoses, hydraulic components and power transfer. Use the labelled course diagrams for identification and bend-chart lookup.",
    basis: "Course basis: AMEM10004 Test 3 Questions and Review (PDF pp. 1–57). Easy covers the recoverable tubing, fittings, hose and hydraulics questions within the current Test 3 scope. Each explanation cites the relevant pages.",
    sources: [
      { title: "FAA · Aircraft tubing and fitting practices (AC 43.13-1B, Chapter 9)", url: "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_43.13-1B_CHG_1_Ed_Upd_FAA.pdf" },
      { title: "FAA · Fluid lines and fittings (AC 65-9A)", url: "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_65-9A.pdf" },
    ],
  },
  "/study/math/module-2": { course: "Math", sections: [...mathTest2NoteSections, ...mathTest2ExtendedNotes, ...mathTest2GroupedNotes], diagrams: mathTest2Diagrams, defaultOpenId: "math2-guide", intro: "The 30-question test follows your breakdown; Extended practice adds 30 more questions for 60 total. Review the formulas and units, enlarge the supplied formula sheet and labelled lecture diagrams, or search any question for its worked solution. Five of each type adds 55 methods in five-question blocks (275 questions), including your extra online-review examples.", basis: "Course basis: all seven supplied Math PDFs, the newer Test Breakdown image and the ten extra online-review questions pasted on 18 November 2026. The pasted Correctsvg placeholders omit most entered answers; those keys are derived from the supplied course formulas with explicit units and rounding. PDF page numbers are cited in topics and worked answers. Source checks flag the older 25-question table, lecture typos, ambiguous partial-BDC wording and the PLANK cycle-factor conflict. Questions explicitly state assumptions, use g = 9.81 m/s² and calculator π, and round only the final answer. The tests are adapted practice sets, not reproductions of an official exam." },
  "/study/electricity/module-2": { course: "Electricity", sections: [electricityModule2NoteSections[0], ...electricityBoldStudyNoteSections, ...electricityModule2NoteSections.slice(1)], diagrams: electricityModule2Diagrams, defaultOpenId: "electricity2-overview", intro: "Batteries, magnetic devices, induction and DC generators/controls. Dedicated bold-text notes cover emphasized material from all three topics. Easy expands all 42 supplied quiz items; Medium and Hard cover the lecture concepts. Search any question, compare the chemistries, or enlarge the original source diagrams.", basis: "Course basis: five files from your SCHOOL folder: E1.04 Batteries (70 slides), E1.05 Electromagnetic Induction parts 1–42 and 43–62, E1.06 DC Generators & Controls parts 1–56 and 57–79; plus all 42 supplied quiz screenshots. References retain original slide numbering across split files. Grouped items and hidden matching descriptions use the lectures, and hotspots become image-based choice/recall questions. EMF wording, vinegar/boric-acid wording, hand-rule conventions and shield grounding are explained in Source checks. Numerical calculations, chemical first-aid claims and unverified universal servicing procedures are excluded.", sources: [{ title: "FAA AC 43.13-1B · electrical wiring and shielding (11-106)", url: "https://www.faasafety.gov/files/events/SO/SO35/2020/SO35100907/AC_43.13_Chapter_11_Electrical.pdf" }] },
  "/study/systems/module-2": { course: "Systems", sections: systemsModule2NoteSections, diagrams: systemsModule2Diagrams, defaultOpenId: "systems2-selectors", intro: "Easy follows the Test 2 review and supplied screenshot quiz. Medium and Hard also cover the 113-page Hydraulic Components (2024) material. Screenshot Review parts expand matching items and preserve original question diagrams. Search each valve role, filter type, seal and colour code, or enlarge an original labelled reference diagram.", basis: "Course basis: AMEM 10004 Review Test 2 (38 slides), Hydraulic Components (2024) compressed PowerPoint (113 slides), and its HQ PDF (113 matching pages). The 27 supplied Systems Test 2 screenshots are also covered; explanations cite matching component pages/slides and review slides where available. Missing choices and hidden matching descriptions are adapted against those sources. Numerical calculations and cure-date expiry arithmetic are excluded. Impossible dates, mixed gear-direction wording, example ratings and aircraft-specific procedures are flagged in Source checks. Seal colours are the supplied chart's labels, not authorization to select parts by colour alone." },
  "/study/safety/module-2": {course:"Safety",sections:[...safetyTest2ReviewNoteSections,...safetyEasyReviewNoteSections,...safetyModule2NoteSections],diagrams:{whmisChart:safetyModule2PictogramDiagram,...safetyEasyReviewDiagrams},defaultOpenId:"safety2-test2-review",intro:"Test 2 Review follows your worksheets, professor answer key and compressed review slides. Review each topic, enlarge the original WHMIS and fluid-line charts, or search by question wording. The existing Easy parts, Medium practice and Hard one-word recall also have searchable references here.",basis:"Course basis: WSIB WHMIS OSHA New (42 slides), Confined Space Practices (57), Flight Line Safety Pt 3 (50), Aircraft Towing and Movement (49), and Lock Out Tag Out Procedures (27). Test 2 Review uses Test 2 Review Worksheet.docx, Test 2 Review Worksheet Prof Copy.docx, and SAFE 10094 Test 2 Review (compressed, 76 slides). The two uploaded compressed PowerPoints are identical. Each question cites its slides. The full review excludes the contradictory oxygen-range item from grading. Review-specific older WHMIS classes and nine-heading MSDS material, source conflicts and aircraft-specific towing examples are explicitly labelled. Easy practice retains its earlier review sources and saved attempts.",sources:[{title:"Ontario · confined-space atmospheric hazards",url:"https://www.ontario.ca/document/guideline-working-confined-spaces/confined-spaces"},{title:"CCOHS · confined-space programs and rescue",url:"https://www.ccohs.ca/oshanswers/hsprograms/confinedspace/confinedspace_program.html"},{title:"CCOHS · WHMIS basics and SDS format",url:"https://www.ccohs.ca/teach_tools/chem_hazards/whmis_basics.html"}]},
  "/study/publications/module-2": { course:"Technical Publications", sections:[...ataNoteSections,...techPubWorksheetNoteSections,...techPubMediumNoteSections,{id:"techpub-source-limits",title:"Aircraft manual source checks",items:[["Material still needed",techPubSourceLimit]]}], defaultOpenId:"ata-overview", intro:"Easy practice follows the Test 2 review worksheet. Medium practice covers answerable worksheet and Project #2 topics. The ATA sheet and quiz cover only chapters asked on the review worksheet.", basis:"Course basis: Test 2 Material Worksheet, AMEM 10033 Project #2, and the supplied ATA, Stations and IPC slide decks. The documents define the study scope; the slides provide answers and are cited in explanations. Aircraft-specific dimensions, access-panel details and Mooney IPC lookups are excluded until the matching manuals or answer key are supplied. The separate ATA quiz covers the worksheet's 12 chapter numbers in both directions." },
  [enginesTest3Path]: {
    course: "Engines",
    sections: enginesTest3NoteSections,
    diagrams: enginesTest3Diagrams,
    defaultOpenId: "engine-cycles",
    intro: "Review reciprocating-engine cycles, timing, ignition, induction, exhaust and performance. Search any practice question for its answer and explanation, or enlarge the course diagrams.",
    basis: "AMEM 10057 Test 3 Questions 2026 (Questions), Test 3 Slides Condensed (Condensed), Test 3 Review (Review) and the supplied quiz screenshots (items 10–25). Easy Quiz Review adapts the screenshots, and the same items are also in Notes & Review Practice. See Source checks for ambiguous wording and conflicts.",
  },
  "/study/engines/module-2": { course: "Engines", sections: enginesNoteSections, defaultOpenId: "engines-fundamentals", intro: "Test 2: reciprocating-engine oil and lubrication. Start with the review, then use the lecture detail to distinguish systems, valves and indications.", basis: "Course basis: the supplied AMEM10057_Test2_Condensed_Codex.pdf, Section 1 (31 review entries) and Section 2 (Oil D13.01/D13.02 and D13.03 lecture digest). Answers cite PDF pages and review question/slide references. Engine-specific values and procedures are course examples; ambiguous expansion-space and pour-point wording is not turned into an exact numerical rule." },
  "/study/aerodynamics/module-2": { course: "Aerodynamics", sections: aerodynamicsNoteSections, diagrams: aerodynamicsDiagrams, defaultOpenId: "aero-axes", intro: "Controls, stability, stalls, loads, high-speed flight, fuselage, wings, empennage, landing gear, doors, control construction, engine compartment, coordinate datums, stress and load distribution.", basis: "Course basis: all sixteen supplied Module 2 presentations 14–29, the 60-entry Fall 2025 review and all 54 supplied practice-quiz prompts. Source page numbers are cited in each topic and explanation. The numerical Mach calculation is excluded; misleading absolute claims are qualified." },
  [aerodynamicsModule3Path]: {
    course: "Aerodynamics",
    sections: aerodynamicsModule3NoteSections,
    diagrams: aerodynamicsModule3Diagrams,
    defaultOpenId: "rotor-controls",
    intro: "Study helicopter controls, rotor aerodynamics, rotor designs, autorotation, stability and vibration. Use the labelled course diagrams and search by topic or question wording.",
    basis: "Course basis: Module 3 Combined PDF, including the Fall 2025 keyed review (PDF pp. 508–513), and pasted quiz items 1–46. Page numbers refer to the combined PDF. See Source checks for adapted or ambiguous quiz wording.",
    sources: [{ title: "FAA Helicopter Flying Handbook · Aerodynamics of Flight", url: "https://www.faa.gov/sites/faa.gov/files/regulations_policies/handbooks_manuals/aviation/helicopter_flying_handbook/hfh_ch02.pdf" }],
  },
  "/study/safety/human-factors": {
    course: "Safety",
    sections: [...safetyNoteSections.filter(section => ["pear", "dirty-dozen", "models", "disciplines"].includes(section.id)), ...humanFactorsHealthNoteSections],
    defaultOpenId: "pear",
    intro: "Review PEAR, the Dirty Dozen, fatigue, sleep, shift work, hydration, crew alcohol rules and employee responsibilities. Search for a concept or a practice question.",
    basis: "The original questions use the supplied Safety review and answer key. The added practice follows the supplied quiz topic list and the references below. Sleep questions name the scoring convention and water questions name the source and what the amount includes.",
    sources: humanFactorsHealthSources,
  },
  "/study/safety/module-1": { course: "Safety", sections: safetyNoteSections, defaultOpenId: "fire", intro: "Shop safety, fire safety and human factors from your Safety practice sets.", basis: "Course basis: the supplied Safety questions and answer key, with fire-class symbols and agents checked against CCOHS.", sources: [{ title: "CCOHS · fire extinguishers", url: "https://www.ccohs.ca/oshanswers/safety_haz/fire_extinguishers.html" }] },
  "/study/electricity/module-1": { course: "Electricity", sections: [...electricityNoteSections, ...resistorNoteSections], resistorChart: true, defaultOpenId: "meters", intro: "Electrical fundamentals from your Test 1 study aid and supplied quiz review. The separate resistor test includes band calculations.", basis: "Course basis: AMEM 10001 Test 1 Study Aid and supplied quiz results. Ambiguous original questions were clarified in the practice bank. Resistor calculation notes follow the supplied Resistor Colour chart.ppt.", sources: [{ title: "Course resistor chart - four/five bands", url: "/electricity/resistor-colour-chart-4-5.svg" }, { title: "FAA - electrical principles and variable resistors", url: "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_65-9A.pdf" }, { title: "Fluke - resolution and accuracy", url: "https://www.fluke.com/en-us/learn/blog/digital-multimeters/accuracy-precision" }] },
  "/study/structures/module-2": { course: "Structures", sections: [...structuresSizingSections, ...hardwareQuizNoteSections, ...structuresHardwareNoteSections, ...measuringToolsNoteSections, ...structuresNoteSections, ...cotterPinNoteSections], diagrams: { ...structuresModule2Diagrams, measuringMicrometerParts: measuringToolsDiagrams.parts }, defaultOpenId: "hardware-sizing-methods", torqueChart: true, intro: "Three practice tests rebuilt from your graded hardware quizzes. The dedicated sizing sections explain every tested part number; picture references enlarge for identification. Earlier course-reference notes remain available as supporting material.", basis: "Course basis: your three supplied 30-item graded hardware quiz results, the original 66 screenshots and course presentations. Every matching row is expanded. The thread diagram is corrected to B = crest and C = root. The 5/15-inch typo is corrected to 5/16 inch; unclear AN75-3 and AN392-6 values are labelled as reported key values rather than decoding rules. The separate sizing guide contains the requested worked diameter/length methods. Older standalone Structures tests have been retired; prior course notes and browser records are preserved.", sources: [{ title: "Boeing/Aviall · cotter-pin size and interchangeability chart", url: cotterPinSource }, { title: "Fluke · infrared sensing and aiming laser", url: "https://assets.fluke.com/manuals/566_____umeng0000.pdf" }, { title: "Fastener Dimensions · NAS583–590 sizes", url: "https://www.fastenerdimensions.com/upload/documentgroups/mainfiles/NAS583%20thru%20NAS590.pdf" }, { title: "Fastener Dimensions · NAS144–158 sizes", url: "https://www.fastenerdimensions.com/upload/documentgroups/mainfiles/NAS144%20thru%20NAS158.pdf" }] },
  "/study/systems/module-1": { course: "Systems", sections: systemsNoteSections, diagrams: systemsDiagrams, defaultOpenId: "fluids", intro: "Condensed from your Hydraulics practice review. Tap diagrams to enlarge them.", basis: "Course basis: AMEM 10004 Review Test #1, the Hydraulics answer key and supplied quiz screenshots. Approved aircraft specifications govern actual component and fluid selection.", sources: [{ title: "FAA · hydraulic fundamentals", url: "https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_65-15A.pdf" }, { title: "Eastman · phosphate-ester compatibility", url: "https://www.eastman.com/content/dam/eastman/corporate/en/literature/e/eas11170.pdf" }, { title: "NASA · gas-law relationships", url: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/equation-of-state/" }] }
};

for (const [basePath, notes] of Object.entries(studyNotesByModule)) {
  notes.sections = [...notes.sections, ...practiceQuestionNotes(basePath)];
}

function searchWords(text) {
  return text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().split(/\s+/).filter(Boolean);
}

const searchCache = new WeakMap();
function sectionSearchText(section) {
  if (!searchCache.has(section)) {
    const items = section.items.map(([label, text, , , pages]) => searchWords([label, text, ...(pages ?? []).map(studyPageReferenceText)].join(" ")).join(" "));
    const title = searchWords(section.title).join(" ");
    searchCache.set(section, { title, items, all: `${title} ${items.join(" ")}` });
  }
  return searchCache.get(section);
}

export function findNoteSections(sections, query) {
  const words = searchWords(query);
  if (!words.length) return sections;
  const matches = text => words.every(word => text.includes(word));
  return sections.flatMap(section => {
    const search = sectionSearchText(section);
    if (section.questionReference) {
      const items = matches(search.title) ? section.items : section.items.filter((_, index) => matches(search.items[index]));
      return items.length ? [{ ...section, items }] : [];
    }
    return matches(search.all) ? [section] : [];
  });
}
