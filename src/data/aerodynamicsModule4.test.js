import test from "node:test";
import assert from "node:assert/strict";
import { aero4Path,aero4Quiz,aero4QuizBank,aero4Choice,aero4Typed,gradeAero4 } from "./aerodynamicsModule4.js";
import { findNoteSections,studyNotesByModule } from "./courseStudyNotes.js";
import { dashboardTests } from "./studyDashboard.js";
import { gradeTypedAnswer } from "../pages/typedPracticeLogic.js";
test("original quiz has all 32 numbered questions in order with screenshot calculations",()=>{
 assert.deepEqual(aero4Quiz.map(q=>q.number),Array.from({length:32},(_,i)=>i+1));
 const [weight,moment,cg]=aero4Quiz.slice(6,9);
 assert.equal(weight.numeric,weight.table.reduce((sum,r)=>sum+r[1],0));
 assert.equal(moment.numeric,moment.table.reduce((sum,r)=>sum+r[1]*r[2],0));
 assert.equal(cg.numeric,Number((cg.table.reduce((sum,r)=>sum+r[2],0)/cg.table.reduce((sum,r)=>sum+r[1],0)).toFixed(1)));
 for(const q of aero4Quiz){
   const answer=q.numeric!==undefined?String(q.numeric):q.rows?q.rows.map(r=>r.correct):q.correct;
   assert.ok(gradeAero4(q,answer),q.id);
   assert.ok(!gradeAero4(q,undefined),q.id);
 }
 assert.ok(!gradeAero4(weight,""));
 assert.ok(gradeAero4(weight,"3,283"));
 assert.ok(!gradeAero4(aero4Quiz[1],[2,3]));
});
test("medium has four unique choices; hard accepts the keyed typed answer",()=>{
 for(const q of aero4Choice){assert.equal(new Set(q.options).size,4,q.id);assert.ok(q.explanation.length>50);}
 for(const q of aero4Typed)assert.ok(gradeTypedAnswer(q,q.answer),q.id);
});
test("every question is searchable in Module 4 and records appear in dashboard",()=>{
 for(const bank of [aero4QuizBank,aero4Choice,aero4Typed]){
   for(const q of bank)assert.ok(findNoteSections(studyNotesByModule[aero4Path].sections,q.prompt).some(s=>s.questionReference&&s.items.some(([label])=>label===q.prompt)),q.id);
 }
 assert.equal(dashboardTests.filter(t=>t.basePath===aero4Path).length,3);
});
