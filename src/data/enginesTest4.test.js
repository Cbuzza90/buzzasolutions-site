import test from "node:test";
import assert from "node:assert/strict";
import { enginesTest4Path, engines4Review, engines4Medium, engines4Hard } from "./enginesTest4.js";
import { findNoteSections, studyNotesByModule } from "./courseStudyNotes.js";
import { dashboardTests } from "./studyDashboard.js";
import { currentTestingMaterial } from "./studySchedule.js";
import { gradeTypedAnswer } from "../pages/typedPracticeLogic.js";

test("Test 4 banks use distinct IDs, four choices and source-backed explanations", () => {
  assert.ok(engines4Review.length >= 80);
  assert.ok(engines4Medium.length > engines4Review.length);
  assert.equal(engines4Medium.length, engines4Hard.length);
  const all = [...engines4Review, ...engines4Medium, ...engines4Hard];
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  for (const bank of [engines4Review, engines4Medium]) {
    assert.equal(new Set(bank.map(q => q.prompt)).size, bank.length);
    for (const q of bank) {
      assert.equal(q.options.length, 4, q.id);
      assert.equal(new Set(q.options).size, 4, q.id);
      assert.ok(q.options.every(o => o.trim().length > 0), q.id);
      assert.ok(q.explanation.includes("Course slides:"), q.id);
      assert.ok(q.explanation.length > 50, q.id);
    }
  }
  for (const q of engines4Hard) {
    assert.ok(gradeTypedAnswer(q, q.answer), q.id);
    assert.ok(!gradeTypedAnswer(q, ""), q.id);
    assert.ok(!gradeTypedAnswer(q, "not an answer"), q.id);
  }
  assert.ok(gradeTypedAnswer(engines4Hard.find(q=>q.answer==="Axial load"),"thrust"));
  assert.ok(gradeTypedAnswer(engines4Hard.find(q=>q.answer==="Degaussing"),"demagnetization"));
});

test("every Engines Test 4 question is searchable in the correct study notes", () => {
  const notes = studyNotesByModule[enginesTest4Path];
  assert.ok(notes);
  for (const bank of [engines4Review, engines4Medium, engines4Hard]) {
    for (const q of bank) {
      assert.ok(findNoteSections(notes.sections, q.prompt).some(s => s.questionReference && s.items.some(([label])=>label === q.prompt)), q.id);
    }
  }
});

test("January 18 links to Test 4 with independent practice paths", () => {
  const scheduled = currentTestingMaterial("engines", "2026-12-26");
  assert.equal(scheduled.moduleSlug, "module-4");
  assert.equal(scheduled.date, "2027-01-18");
  const matches = dashboardTests.filter(t => t.basePath === enginesTest4Path);
  assert.equal(matches.length, 3);
  assert.equal(new Set(matches.map(t=>t.storageId)).size, 3);
  assert.equal(matches.filter(t=>t.kind==="typed").length, 1);
});
