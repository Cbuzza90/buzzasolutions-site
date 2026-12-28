import { electricityBoldPractice } from "./electricityBoldPractice.js";
import { structuresHardwareQuizParts } from "./structuresHardwareQuizzes.js";
import { ataCodeQuestions, ataProgressKey } from "./ataCodePractice.js";
import { mathTest2 } from "./mathTest2.js";
import { mathTest2Extended } from "./mathTest2Extended.js";
import { mathTest2Grouped } from "./mathTest2Grouped.js";
import { safety3Review, safety3Medium, safety3Hard, safety3ReviewTitle, safety3MediumTitle, safety3HardTitle } from "./safetyTest3.js";
import { safetyModule2Parts } from "./safetyModule2.js";
import { safetyEasyReviewParts } from "./safetyEasyReview.js";
import { safetyTest2Review } from "./safetyTest2Review.js";
import { techPubWorksheetQuestions, techPubMediumQuestions, techPubMediumProgressKey } from "./techPubWorksheetPractice.js";
import { techPubModule3Parts } from "./techPubModule3.js";
import { aerodynamicsTestParts } from "./aerodynamicsTestParts.js";
import { aerodynamicsModule3Parts } from "./aerodynamicsModule3.js";
import { aero4QuizBank, aero4Choice, aero4Typed } from "./aerodynamicsModule4.js";
import { engines4Review, engines4Medium, engines4Hard, engines4ReviewTitle, engines4MediumTitle, engines4HardTitle } from "./enginesTest4.js";
import electricity from "./electricity-module1-test1.json" with { type: "json" };
import { electricityEasyQuestions } from "./electricityEasyReview.js";
import { electricityModule2Parts } from "./electricityModule2.js";
import { enginesTest3EasyQuestions, enginesTest3EasyTitle, enginesTest3MediumTitle, enginesTest3Questions } from "./enginesTest3.js";
import { enginesReviewQuestions, enginesAllNotesQuestions } from "./enginesTest2.js";
import { humanFactorsQuestions, humanFactorsRefresherQuestions, humanFactorsRefresherTitle } from "./humanFactorsPractice.js";
import safety1 from "./safety-module1-test1.json" with { type: "json" };
import safety2 from "./safety-module1-test2.json" with { type: "json" };
import safety3 from "./safety-module1-recall.json" with { type: "json" };
import { systemsHydraulicsQuestions } from "./systemsHydraulics.js";
import { systemsMixedQuestions } from "./systemsMixedTest.js";
import { systemsModule2Parts } from "./systemsModule2.js";
import { systemsModule3Parts } from "./systemsModule3.js";
import { electricityRecallQuestions, systemsRecallQuestions, systemsAppliedRecallQuestions } from "./typedReviewQuestions.js";
import { readPracticeRecord, restorePracticeAttempt, loadHighestScore } from "../pages/practiceProgress.js";
import { restoreTypedAttempt, loadTypedBest, gradeTypedAnswer } from "../pages/typedPracticeLogic.js";
import { restoreResistorAttempt, loadResistorBest, resistorTestId } from "../pages/resistorPracticeLogic.js";
import { gradeResistor } from "./resistorBands.js";

const choice = (slug, course, module, title, questions, suffix, storageId) => ({ slug, course, courseSlug: course.toLowerCase(), title, questions, kind: "choice", basePath: `/study/${course.toLowerCase()}/${module}`, path: `/study/${course.toLowerCase()}/${module}/${suffix}`, storageId: storageId ?? `/study/${course.toLowerCase()}/${module}/${suffix}` });
const typed = (slug, course, title, questions, number) => ({ ...choice(slug, course, "module-1", title, questions, `one-word-${number}`, `/study/${course.toLowerCase()}/module-1/practice-${number}`), kind: "typed" });
export const dashboardTests = [
  electricityBoldPractice,
  ...structuresHardwareQuizParts,
  ...electricityModule2Parts,
  mathTest2,
  mathTest2Extended,
  mathTest2Grouped,
  ...systemsModule2Parts,
  ...systemsModule3Parts,
  choice("safety-test-3-review", "Safety", "module-3", safety3ReviewTitle, safety3Review, "practice-1"),
  choice("safety-test-3-medium", "Safety", "module-3", safety3MediumTitle, safety3Medium, "practice-2"),
  {...choice("safety-test-3-hard", "Safety", "module-3", safety3HardTitle, safety3Hard, "one-word-1"),kind:"typed"},
  safetyTest2Review,
  ...safetyEasyReviewParts,...safetyModule2Parts,
  { ...choice("publications-worksheet", "Publications", "module-2", "Test 2 Worksheet Practice", techPubWorksheetQuestions, "practice-1"), course:"Technical Publications" },
  { ...choice("publications-medium", "Publications", "module-2", "Project & Worksheet Practice · Medium", techPubMediumQuestions, "practice-2", techPubMediumProgressKey), course:"Technical Publications" },
  { ...choice("ata-codes", "Publications", "module-2", "ATA Review Chapters", ataCodeQuestions, "ata-codes", ataProgressKey), course:"Technical Publications" },
  ...techPubModule3Parts,
  choice("engines-test-3-easy", "Engines", "module-3", enginesTest3EasyTitle, enginesTest3EasyQuestions, "practice-2"),
  choice("engines-test-4-review", "Engines", "module-4", engines4ReviewTitle, engines4Review, "practice-1"),
  choice("engines-test-4-medium", "Engines", "module-4", engines4MediumTitle, engines4Medium, "practice-2"),
  {...choice("engines-test-4-hard", "Engines", "module-4", engines4HardTitle, engines4Hard, "one-word-1"),kind:"typed"},
  choice("engines-test-3", "Engines", "module-3", enginesTest3MediumTitle, enginesTest3Questions, "practice-1"),
  choice("engines-review", "Engines", "module-2", "Review Questions", enginesReviewQuestions, "practice-1"),
  choice("engines-notes", "Engines", "module-2", "Notes & Review Practice", enginesAllNotesQuestions, "practice-2"),
  ...aerodynamicsTestParts,
  ...aerodynamicsModule3Parts,
  choice("aerodynamics-module4-original","Aerodynamics","module-4","Weight & Balance — Original Practice Quiz",aero4QuizBank,"practice-1"),
  choice("aerodynamics-module4-medium","Aerodynamics","module-4","Weight & Balance — Medium",aero4Choice,"practice-2"),
  {...choice("aerodynamics-module4-hard","Aerodynamics","module-4","Weight & Balance — Hard",aero4Typed,"one-word-1"),kind:"typed"},
  choice("electricity-choice", "Electricity", "module-1", "Practice Test #1", electricity, "practice-1"),
  choice("electricity-easy", "Electricity", "module-1", "Review Practice · Easy", electricityEasyQuestions, "practice-2"),
  typed("electricity-word", "Electricity", "One-Word Test #1", electricityRecallQuestions, 1),
  choice("safety-human-factors", "Safety", "human-factors", "Human Factors Quiz", humanFactorsQuestions, "practice-1", "/study/safety/module-1/practice-4"),
  choice("safety-human-factors-refresher", "Safety", "human-factors", humanFactorsRefresherTitle, humanFactorsRefresherQuestions, "practice-2"),
  choice("safety-1", "Safety", "module-1", "Practice Test #1", safety1, "practice-1"),
  choice("safety-2", "Safety", "module-1", "Practice Test #2", safety2, "practice-2"),
  choice("safety-3", "Safety", "module-1", "Practice Test #3", safety3, "practice-3"),
  choice("systems-1", "Systems", "module-1", "Hydraulics · Multiple choice", systemsHydraulicsQuestions, "practice-1"),
  choice("systems-2", "Systems", "module-1", "Applied review · Multiple choice", systemsMixedQuestions, "practice-2"),
  typed("systems-word-1", "Systems", "Hydraulics · One-word recall", systemsRecallQuestions, 1),
  typed("systems-word-2", "Systems", "Applied review · One-word recall", systemsAppliedRecallQuestions, 2),
  { slug: "resistors", course: "Electricity", courseSlug: "electricity", title: "Resistor band calculations", kind: "resistor", basePath: "/study/electricity/module-1", path: resistorTestId, storageId: resistorTestId },
];
export function savedTestSummary(test, storage) {
  const type = test.kind === "typed" ? "typed-progress" : test.kind === "resistor" ? "resistor-progress" : "progress";
  const record = readPracticeRecord(type, test.storageId, storage);
  const attempt = test.kind === "typed" ? restoreTypedAttempt(test.questions, record) : test.kind === "resistor" ? restoreResistorAttempt(record) : restorePracticeAttempt(test.questions, record, test.count ?? test.questions.length);
  const best = test.kind === "typed" ? loadTypedBest(test.questions, test.storageId, storage) : test.kind === "resistor" ? loadResistorBest(storage) : loadHighestScore(test.questions, test.storageId, storage, test.count ?? test.questions.length);
  if (!attempt) return { test, best, answered: 0, total: test.count ?? test.questions?.length ?? 20, missed: [], updatedAt: null };
  const order = attempt.order ?? attempt.questions;
  const answered = Object.keys(attempt.answers).length;
  const missed = order.filter((q, i) => test.kind === "resistor" ? attempt.answers[i] && !gradeResistor(q, attempt.answers[i]).allCorrect : attempt.answers[q.id] !== undefined && !(test.kind === "typed" ? gradeTypedAnswer(q, attempt.answers[q.id]) : attempt.answers[q.id] === q.correctIndex));
  const hasDraft = typeof attempt.draft === "string" ? Boolean(attempt.draft.trim()) : attempt.draft && Object.entries(attempt.draft).some(([k, v]) => k !== "unit" && String(v).trim());
  const updatedAt = Number.isFinite(Date.parse(record.updatedAt)) ? record.updatedAt : null;
  return { test, attempt, best, answered, total: order.length, missed, updatedAt, unfinished: !attempt.complete && (answered > 0 || hasDraft), complete: attempt.complete };
}
export const newestFirst = (a, b) => (Date.parse(b.updatedAt) || 0) - (Date.parse(a.updatedAt) || 0);
export function loadDashboard(storage) { return dashboardTests.map(test => savedTestSummary(test, storage)).sort(newestFirst); }
