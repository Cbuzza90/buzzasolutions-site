import assert from "node:assert/strict";
import { test } from "node:test";
import { techPubModule3Families, techPubModule3Parts } from "./techPubModule3.js";
import { techPubModule3Path } from "./techPubModule3Notes.js";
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
