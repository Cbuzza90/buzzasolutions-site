import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { ModuleStudyOverview } from "./StudentDashboard";
import MultipleChoicePractice from "./MultipleChoicePractice";
import PracticeRecordBadge from "./PracticeRecordBadge";
import TypedAnswerPractice, { TypedRecordBadge } from "./TypedAnswerPractice";
import { safetyTest3Path, safety3Review, safety3Medium, safety3Hard, safety3ReviewTitle, safety3MediumTitle, safety3HardTitle } from "../data/safetyTest3.js";

const safety3Tests = [
  { number: 1, suffix: "practice-1", questions: safety3Review, title: safety3ReviewTitle, difficulty: "easy", description: "Test 3 review slides, with grouped concepts split up" },
  { number: 2, suffix: "practice-2", questions: safety3Medium, title: safety3MediumTitle, difficulty: "medium", description: "Full review, seven supporting lectures and manual worksheets" },
  { number: 1, suffix: "one-word-1", questions: safety3Hard, title: safety3HardTitle, difficulty: "hard", description: "Recall the answers without choices", typed: true },
];
export function SafetyTest3List() {
  return <section className="study-detail">
    <p className="study-eyebrow">AVIATION HEALTH AND SAFETY — SAFE-10094</p>
    <h1>Test 3 — Aviation Health &amp; Safety</h1>
    <p className="study-detail-description">Toxic substances, aircraft run-up, radiation, jacking, accident investigation, working at heights and dangerous goods.</p>
    <ModuleStudyOverview basePath={safetyTest3Path} />
    {safety3Tests.map(({ suffix, questions, title, difficulty, description, typed }) => {
      const path = `${safetyTest3Path}/${suffix}`;
      return <Link key={suffix} className="study-option-link study-test-link" to={path}>
        <span className="study-test-link-heading"><strong>{title}</strong>
          <span className="study-test-badges"><span className="study-difficulty" data-difficulty={difficulty}>{difficulty === "easy" ? "Easy" : difficulty === "medium" ? "Medium" : "Hard"} difficulty</span>
          <span className="study-format-badge">{typed ? "Typed Answer" : "Multiple Choice"}</span></span>
        </span>
        <span className="study-test-link-description">{questions.length} questions — {description} <ChevronRight size={19} /></span>
        {typed ? <TypedRecordBadge questions={questions} testId={path} /> : <PracticeRecordBadge questions={questions} testId={path} />}
      </Link>;
    })}
    <div className="study-flow-actions"><Link to="/study/safety"><ArrowLeft size={18} /> Safety</Link></div>
  </section>;
}
export function SafetyTest3Practice({ medium = false, typed = false }) {
  const { number, suffix, questions, title } = safety3Tests[typed ? 2 : medium ? 1 : 0];
  const path = `${safetyTest3Path}/${suffix}`;
  const props = { questions, testNumber: number, testTitle: title, course: "Safety", basePath: safetyTest3Path, progressKey: path };
  return typed ? <TypedAnswerPractice key={suffix} {...props} /> : <MultipleChoicePractice key={suffix} {...props} />;
}
