import { test } from "node:test";
import assert from "node:assert/strict";
import { systemsModule3Easy, systemsModule3Families, systemsModule3Hard, systemsModule3Parts } from "./systemsModule3.js";
import { systemsModule3NoteSections, systemsModule3Path } from "./systemsModule3Notes.js";
import { dashboardTests } from "./studyDashboard.js";
import { gradeTypedAnswer } from "../pages/typedPracticeLogic.js";
import { studyPracticeNavigation } from "../pages/studyPracticeNavigation.js";

test("Systems Test 3 covers the recoverable quiz items and the original bend lookup entries", () => {
  const byItem = number => systemsModule3Easy.filter(q => q.id.split("-")[2] === String(number));
  const recoverable = Array.from({ length: 53 }, (_, index) => index + 1).filter(number => ![5, 8, 10, 15, 28, 31, 37, 39, 45, 46, 49].includes(number));
  assert.deepEqual([...new Set(systemsModule3Easy.map(q => Number(q.id.split("-")[2])))], recoverable);
  for (const [number, expected] of [[17, "2 1/2 inches"], [41, "2 inches"], [42, "2 1/2 inches"]]) {
    const [question] = byItem(number);
    assert.equal(question.options[question.correctIndex], expected);
    assert.match(question.diagram.src, /bend-radius\.webp$/);
  }
  assert.deepEqual(byItem(16).map(question => question.id), ["systems3-easy-16-b", "systems3-easy-16-c", "systems3-easy-16-e"]);
  assert.equal(byItem(25).length, 10);
  assert.equal(byItem(32).length, 8);
});

test("Systems Test 3 focuses on the remaining syllabus across all difficulty levels", () => {
  const offScope = /\bpneumatic\b|oxygen cylinder|gas bottle|gas does the brake accumulator|bottle type|gear blowdown|water separator|cylinder’s hydrostatic/iu;
  for (const family of systemsModule3Families) {
    assert.ok(family.questions.every(question => !offScope.test(question.prompt)), family.difficulty);
    assert.ok(family.questions.some(question => /accumulator/i.test(question.prompt) || question.answer === "accumulator"), family.difficulty);
  }
  assert.ok(systemsModule3NoteSections.every(section => !offScope.test(section.title)));
  assert.deepEqual(systemsModule3Parts.map(part => part.path.split("/").at(-1)), ["practice-1", "practice-2", "practice-3", "practice-4", "practice-5", "one-word-1", "one-word-2"]);
});

test("Systems Test 3 keeps each existing part registered and grades one-word answers", () => {
  assert.equal(new Set(systemsModule3Parts.map(part => part.storageId)).size, systemsModule3Parts.length);
  for (const family of systemsModule3Families) {
    const parts = systemsModule3Parts.filter(part => part.difficulty === family.difficulty);
    assert.deepEqual(parts.flatMap(part => part.questions), family.questions);
    assert.equal(new Set(family.questions.map(q => q.id)).size, family.questions.length);
    for (const part of parts) {
      assert.ok(part.questions.length <= 39);
      assert.ok(dashboardTests.includes(part));
      assert.deepEqual(studyPracticeNavigation(part.path), { onPractice: true, testsPath: systemsModule3Path });
    }
  }
  for (const question of systemsModule3Hard) {
    assert.match(question.answer, /^\p{L}+$/u);
    assert.ok(question.acceptedAnswers.every(answer => gradeTypedAnswer(question, answer)));
    assert.equal(gradeTypedAnswer(question, "unrelated"), false);
  }
});
