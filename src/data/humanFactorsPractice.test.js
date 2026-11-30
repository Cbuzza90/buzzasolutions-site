import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { humanFactorsQuestions, humanFactorsRefresherQuestions } from "./humanFactorsPractice.js";
import { dashboardTests } from "./studyDashboard.js";
import { findNoteSections, studyNotesByModule } from "./courseStudyNotes.js";
import { loadHighestScore, loadPracticeAttempt, newPracticeAttempt, recordHighestScore, savePracticeAttempt } from "../pages/practiceProgress.js";

test("Human Factors keeps source answers and covers all twelve factors and PEAR without fire/shop questions", () => {
  const originalBank = humanFactorsQuestions.filter(q => !q.appendedToBank);
  assert.equal(originalBank.length, 32);
  assert.equal(new Set(humanFactorsQuestions.map(q => q.id)).size, humanFactorsQuestions.length);
  const sources = ["test1", "test2", "recall"].map(name => JSON.parse(readFileSync(new URL(`safety-module1-${name}.json`, import.meta.url), "utf8")));
  for (const q of originalBank) {
    const original = sources[q.source.bank - 1].find(item => item.id === q.source.questionId);
    assert.equal(q.prompt, original.prompt);
    assert.deepEqual(q.options, original.options);
    assert.equal(q.correctIndex, original.correctIndex);
    assert.equal(q.explanation, original.explanation);
    assert.ok(!/fire-|symbol-|ppe|storage|housekeeping/.test(q.learningTarget));
  }
  for (const target of ["pear-people", "pear-environment", "pear-actions", "pear-resources", "communication-identification", "complacency-identification", "knowledge-identification", "distraction-identification", "teamwork-identification", "fatigue-identification", "resources-identification", "pressure-identification", "assertiveness-identification", "stress-definition", "awareness-identification", "norms-identification"]) {
    assert.ok(humanFactorsQuestions.some(q => q.learningTarget === target), target);
  }
  const registered = dashboardTests.find(t => t.slug === "safety-human-factors");
  assert.equal(registered.questions, humanFactorsQuestions);
  assert.equal(registered.storageId, "/study/safety/module-1/practice-4");
  assert.equal(registered.basePath, "/study/safety/human-factors");
  assert.equal(registered.path, "/study/safety/human-factors/practice-1");
  const notes = studyNotesByModule[registered.basePath];
  assert.ok(notes);
  assert.deepEqual(notes.sections.filter(section => !section.questionReference).slice(0, 4).map(section => section.id), ["pear", "dirty-dozen", "models", "disciplines"]);
});

test("both Human Factors banks and their notes cover the new quiz topics", () => {
  const topics = ["circadian-", "fatigue-", "sleep-", "shift-", "dehydration-", "hydration-", "cars-", "employee-", "jet-lag-"];
  for (const bank of [humanFactorsQuestions, humanFactorsRefresherQuestions]) {
    for (const topic of topics) assert.ok(bank.some(q => q.id.startsWith(`hf-health-${topic}`)), topic);
    assert.equal(bank.find(q => q.id === "hf-health-cars-wait").options[0], "At least 12 hours");
    assert.equal(bank.find(q => q.id === "hf-health-hydration-fluid").options[0], "At least 2 litres of fluid per day");
  }
  const notes = studyNotesByModule["/study/safety/human-factors"].sections;
  for (const phrase of ["circadian", "jet lag", "stage numbering", "recovery sleep", "blood sugar", "total water", "602.03", "report proactively"]) {
    assert.ok(findNoteSections(notes, phrase).some(section => !section.questionReference), phrase);
  }
});

test("the expanded Human Factors quiz keeps legacy answers and the previous highest score", () => {
  const testId = "/study/safety/module-1/practice-4";
  const data = new Map();
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) };
  const original = humanFactorsQuestions.filter(q => !q.appendedToBank);
  const attempt = newPracticeAttempt(original, () => 0.5);
  const first = attempt.order[0];
  attempt.answers[first.id] = first.correctIndex;
  attempt.position = 1;
  assert.ok(savePracticeAttempt(original, testId, attempt, storage));
  assert.ok(recordHighestScore(original, testId, 31, storage).saved);
  const restored = loadPracticeAttempt(humanFactorsQuestions, testId, storage);
  assert.equal(restored.position, 1);
  assert.deepEqual(restored.answers, attempt.answers);
  assert.equal(restored.order.length, 59);
  assert.deepEqual(restored.order.slice(0, 32).map(q => q.id), attempt.order.map(q => q.id));
  assert.equal(loadHighestScore(humanFactorsQuestions, testId, storage).score, 31);
});
