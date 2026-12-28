import test from "node:test";
import assert from "node:assert/strict";
import { safetyTest3Path, safety3Review, safety3Medium, safety3Hard } from "./safetyTest3.js";
import { findNoteSections, studyNotesByModule } from "./courseStudyNotes.js";
import { dashboardTests } from "./studyDashboard.js";
import { gradeTypedAnswer } from "../pages/typedPracticeLogic.js";

test("Test 3 banks use distinct IDs, four choices and source-backed explanations", () => {
  assert.ok(safety3Review.length >= 80);
  assert.ok(safety3Medium.length > safety3Review.length);
  assert.equal(safety3Medium.length, safety3Hard.length);
  const all = [...safety3Review, ...safety3Medium, ...safety3Hard];
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  for (const bank of [safety3Review, safety3Medium]) {
    assert.equal(new Set(bank.map(q => q.prompt)).size, bank.length);
    for (const q of bank) {
      assert.equal(q.options.length, 4, q.id);
      assert.equal(new Set(q.options).size, 4, q.id);
      assert.ok(q.options.every(o => o.trim().length > 0), q.id);
      assert.ok(q.explanation.includes("Course slides:"), q.id);
      assert.ok(q.explanation.length > 50, q.id);
    }
  }
  for (const q of safety3Hard) {
    assert.ok(gradeTypedAnswer(q, q.answer), q.id);
    assert.ok(!gradeTypedAnswer(q, ""), q.id);
    assert.ok(!gradeTypedAnswer(q, "not an answer"), q.id);
  }
  assert.ok(gradeTypedAnswer(safety3Hard.find(q=>q.answer==="PPE"),"personal protective equipment"));
  assert.ok(gradeTypedAnswer(safety3Hard.find(q=>q.answer==="Dynamometer"),"tension gauge"));
});

test("every Safety Test 3 question is searchable in the correct study notes", () => {
  const notes = studyNotesByModule[safetyTest3Path];
  assert.ok(notes);
  for (const bank of [safety3Review, safety3Medium, safety3Hard]) {
    for (const q of bank) {
      assert.ok(findNoteSections(notes.sections, q.prompt).some(s => s.questionReference && s.items.some(([label])=>label === q.prompt)), q.id);
    }
  }
});

test("Safety Test 3 has independent practice paths", () => {
  const matches = dashboardTests.filter(t => t.basePath === safetyTest3Path);
  assert.equal(matches.length, 3);
  assert.equal(new Set(matches.map(t=>t.storageId)).size, 3);
  assert.equal(matches.filter(t=>t.kind==="typed").length, 1);
});
