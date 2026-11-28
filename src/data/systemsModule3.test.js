import { test } from "node:test";
import assert from "node:assert/strict";
import { systemsModule3Easy, systemsModule3Families, systemsModule3Hard, systemsModule3Parts } from "./systemsModule3.js";
import { systemsModule3Path } from "./systemsModule3Notes.js";
import { dashboardTests } from "./studyDashboard.js";
import { gradeTypedAnswer } from "../pages/typedPracticeLogic.js";
import { studyPracticeNavigation } from "../pages/studyPracticeNavigation.js";

test("Systems Test 3 covers the recoverable quiz items and the original bend lookup entries", () => {
  const byItem = number => systemsModule3Easy.filter(q => q.id.split("-")[2] === String(number));
  const recoverable = Array.from({ length: 53 }, (_, index) => index + 1).filter(number => ![5, 31].includes(number));
  assert.deepEqual([...new Set(systemsModule3Easy.map(q => Number(q.id.split("-")[2])))], recoverable);
  for (const [number, expected] of [[17, "2 1/2 inches"], [41, "2 inches"], [42, "2 1/2 inches"]]) {
    const [question] = byItem(number);
    assert.equal(question.options[question.correctIndex], expected);
    assert.match(question.diagram.src, /bend-radius\.webp$/);
  }
  assert.equal(byItem(16).length, 5);
  assert.equal(byItem(25).length, 10);
  assert.equal(byItem(32).length, 8);
});

test("Systems Test 3 keeps each balanced part registered and grades one-word answers", () => {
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
