import assert from "node:assert/strict";
import { test } from "node:test";
import { createHash } from "node:crypto";
import { PDFDocument } from "pdf-lib";
import { techPubModule3Families, techPubModule3Parts } from "./techPubModule3.js";
import { techPubModule3Path } from "./techPubModule3Notes.js";
import { findNoteSections, studyNotesByModule } from "./courseStudyNotes.js";
import { extractReferencePdf, selectReferencePdf, selectedReferencePdf } from "./deviceReferencePdf.js";
import { dashboardTests } from "./studyDashboard.js";
import { nextCourseTest, upcomingTests } from "./studySchedule.js";

test("Technical Publications Test 3 covers both review worksheets and the six trim readings", () => {
  const [easy, , hard] = techPubModule3Families;
  assert.deepEqual([...new Set(easy.questions.map(question => Number(question.id.split("-")[2])))], Array.from({ length: 24 }, (_, index) => index + 1));
  assert.deepEqual([...new Set(hard.questions.map(question => Number(question.id.split("-")[2])))], Array.from({ length: 11 }, (_, index) => index + 1));
  const chartQuestions = hard.questions.filter(question => question.diagram);
  assert.equal(chartQuestions.length, 6);
  assert.deepEqual(chartQuestions.filter(question => question.options[question.correctIndex] === "Within the specified limits").map(question => question.id), ["techpub3-hard-11-lat-ps", "techpub3-hard-11-long-vu"]);
});

test("Technical Publications Test 3 parts have separate records and a December 4 schedule link", () => {
  const questions = techPubModule3Families.flatMap(family => family.questions);
  assert.deepEqual(techPubModule3Parts.flatMap(part => part.questions), questions);
  assert.equal(new Set(questions.map(question => question.id)).size, questions.length);
  assert.equal(new Set(techPubModule3Parts.map(part => part.storageId)).size, techPubModule3Parts.length);
  assert.deepEqual(dashboardTests.filter(test => test.basePath === techPubModule3Path), techPubModule3Parts);
  const scheduled = nextCourseTest("publications", upcomingTests, "2026-11-28");
  assert.equal(scheduled.date, "2026-12-04");
  assert.equal(`/study/${scheduled.courseSlug}/${scheduled.moduleSlug}`, techPubModule3Path);
});

test("each Tech Pubs Test 3 question has clickable sources and the manual pages are searchable", () => {
  const questions = techPubModule3Families.flatMap(family => family.questions);
  const sections = studyNotesByModule[techPubModule3Path].sections;
  for (const question of questions) {
    assert.ok(question.referencePages.length, question.id);
    const notes = findNoteSections(sections, question.prompt).flatMap(section => section.items);
    assert.ok(notes.some(([label, , , , pages]) => label === question.prompt && pages === question.referencePages));
    for (const page of question.referencePages) {
      assert.ok(page.document && page.topic && page.locator && page.linkLabel, question.id);
      if (page.sourceFile) {
        assert.match(page.sourceFile.filename, /^AMEM10033_Test3_Part[12].*\.pdf$/);
        assert.match(page.sourceFile.sha256, /^[a-f0-9]{64}$/);
        assert.ok(Number.isInteger(page.pdfPage) && page.pdfPage > 0);
        assert.equal(page.href, undefined);
      } else {
        assert.equal(new URL(page.href).protocol, "https:");
        assert.ok(page.findText && page.locator.includes("printed p."));
      }
    }
  }
  assert.ok(findNoteSections(sections, "14.22C").some(section => section.id === "techpub3-r44-resistance"));
  const trim = questions.find(question => question.id === "techpub3-hard-11-lat-ap").referencePages[0];
  assert.match(trim.locator, /printed p\. 14\.22C$/);
  assert.equal(trim.pdfPage, 519);
  const starter = questions.find(question => question.id === "techpub3-hard-8-starter-ref").referencePages;
  assert.deepEqual(starter.map(page => page.pdfPage), [491, 489]);
  const doors = questions.find(question => question.id === "techpub3-easy-4-doors").referencePages;
  assert.deepEqual(doors.map(({ pdfPage, excerpt }) => [pdfPage, excerpt]), [[57, "Doors and gear doors closed"]]);
});

test("device lookup validates the course file and extracts only the requested page", async () => {
  const original = await PDFDocument.create();
  original.addPage([100, 200]);
  original.addPage([300, 400]);
  const originalBytes = await original.save();
  const sourceFile = { sha256: createHash("sha256").update(originalBytes).digest("hex") };
  const file = new Blob([originalBytes], { type: "application/pdf" });
  await assert.rejects(selectReferencePdf(new Blob(["Different file"]), sourceFile), /Choose the original course PDF/);
  assert.equal(selectedReferencePdf(sourceFile), undefined);
  const chosen = await selectReferencePdf(file, sourceFile);
  assert.equal(selectedReferencePdf(sourceFile), chosen);
  const page = await PDFDocument.load(await extractReferencePdf(chosen, { pdfPage: 2, document: "Course manual", locator: "Printed page 2" }));
  assert.equal(page.getPageCount(), 1);
  assert.deepEqual(page.getPage(0).getSize(), { width: 300, height: 400 });
});
