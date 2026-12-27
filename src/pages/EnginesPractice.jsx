import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { ModuleStudyOverview } from "./StudentDashboard";
import MultipleChoicePractice from "./MultipleChoicePractice";
import PracticeRecordBadge from "./PracticeRecordBadge";
import TypedAnswerPractice, { TypedRecordBadge } from "./TypedAnswerPractice";
import { enginesTest4Path, engines4Review, engines4Medium, engines4Hard, engines4ReviewTitle, engines4MediumTitle, engines4HardTitle } from "../data/enginesTest4.js";
import { enginesTest3EasyQuestions, enginesTest3EasyTitle, enginesTest3MediumTitle, enginesTest3Path, enginesTest3Questions } from "../data/enginesTest3.js";
import { enginesReviewQuestions, enginesAllNotesQuestions, enginesTest2Path as basePath } from "../data/enginesTest2.js";

export function EnginesTestList() {
  return <section className="study-detail">
    <p className="study-eyebrow">AIRCRAFT ENGINES · AMEM-10057</p><h1>Test 2</h1>
    <p className="study-detail-description">Reciprocating-engine oil &amp; lubrication</p>
    <ModuleStudyOverview basePath={basePath} />
    <Link className="study-option-link study-test-link" to={`${basePath}/practice-1`}>
      <span className="study-test-link-heading"><strong>Review Questions</strong><span className="study-test-badges"><span className="study-difficulty" data-difficulty="easy">Easy difficulty</span><span className="study-format-badge">Multiple Choice</span></span></span>
      <span className="study-test-link-description">{enginesReviewQuestions.length} questions · Only the 31 review entries, with grouped concepts split up <ChevronRight size={19} /></span>
      <PracticeRecordBadge questions={enginesReviewQuestions} testId={`${basePath}/practice-1`} />
    </Link>
    <Link className="study-option-link study-test-link" to={`${basePath}/practice-2`}>
      <span className="study-test-link-heading"><strong>Notes &amp; Review Practice</strong><span className="study-test-badges"><span className="study-difficulty" data-difficulty="medium">Medium difficulty</span><span className="study-format-badge">Multiple Choice</span></span></span>
      <span className="study-test-link-description">{enginesAllNotesQuestions.length} questions · All review topics, supporting lecture facts &amp; applied scenarios <ChevronRight size={19} /></span>
      <PracticeRecordBadge questions={enginesAllNotesQuestions} testId={`${basePath}/practice-2`} />
    </Link>
    <div className="study-flow-actions"><Link to="/study/engines"><ArrowLeft size={18} /> Engines</Link></div>
  </section>;
}
export function EnginesReviewPractice() {
  return <MultipleChoicePractice questions={enginesReviewQuestions} testNumber={1} testTitle="Review Questions · Easy difficulty" course="Engines" basePath={basePath} />;
}
export function EnginesAllNotesPractice() {
  return <MultipleChoicePractice questions={enginesAllNotesQuestions} testNumber={2} testTitle="Notes & Review Practice · Medium difficulty" course="Engines" basePath={basePath} />;
}

const enginesTest3Medium = {
  number: 1,
  questions: enginesTest3Questions,
  title: enginesTest3MediumTitle,
  difficulty: "medium",
  description: "Course review plus the quiz questions",
};
const enginesTest3Easy = {
  number: 2,
  questions: enginesTest3EasyQuestions,
  title: enginesTest3EasyTitle,
  difficulty: "easy",
  description: "Quiz items 10–25 with matching rows and blanks split up",
};

export function EnginesTest3List() {
  return <section className="study-detail">
    <p className="study-eyebrow">AIRCRAFT ENGINES · AMEM-10057</p>
    <h1>Test 3</h1>
    <ModuleStudyOverview basePath={enginesTest3Path} />
    {[enginesTest3Easy, enginesTest3Medium].map(({ number, questions, title, difficulty, description }) => {
      const path = `${enginesTest3Path}/practice-${number}`;
      return <Link key={number} className="study-option-link study-test-link" to={path}>
        <span className="study-test-link-heading">
          <strong>{title}</strong>
          <span className="study-test-badges">
            <span className="study-difficulty" data-difficulty={difficulty}>{difficulty === "easy" ? "Easy difficulty" : "Medium difficulty"}</span>
            <span className="study-format-badge">Multiple Choice</span>
          </span>
        </span>
        <span className="study-test-link-description">{questions.length} questions · {description} <ChevronRight size={19} /></span>
        <PracticeRecordBadge questions={questions} testId={path} />
      </Link>;
    })}
    <div className="study-flow-actions"><Link to="/study/engines"><ArrowLeft size={18} /> Engines</Link></div>
  </section>;
}

export function EnginesTest3Practice({ easy = false }) {
  const { number, questions, title } = easy ? enginesTest3Easy : enginesTest3Medium;
  return <MultipleChoicePractice
    key={number}
    questions={questions}
    testNumber={number}
    testTitle={title}
    course="Engines"
    basePath={enginesTest3Path}
  />;
}

const engines4Tests = [
  { number: 1, suffix: "practice-1", questions: engines4Review, title: engines4ReviewTitle, difficulty: "easy", description: "Test 4 review slides, with grouped concepts split up" },
  { number: 2, suffix: "practice-2", questions: engines4Medium, title: engines4MediumTitle, difficulty: "medium", description: "Full review and both bearings lectures" },
  { number: 1, suffix: "one-word-1", questions: engines4Hard, title: engines4HardTitle, difficulty: "hard", description: "Recall the answers without choices", typed: true },
];
export function EnginesTest4List() {
  return <section className="study-detail">
    <p className="study-eyebrow">AIRCRAFT ENGINES — AMEM-10057</p>
    <h1>Test 4 — Bearings &amp; Seals</h1>
    <p className="study-detail-description">Bearing types and loads, seals and gaskets, removal, installation and inspection.</p>
    <ModuleStudyOverview basePath={enginesTest4Path} />
    {engines4Tests.map(({ suffix, questions, title, difficulty, description, typed }) => {
      const path = `${enginesTest4Path}/${suffix}`;
      return <Link key={suffix} className="study-option-link study-test-link" to={path}>
        <span className="study-test-link-heading"><strong>{title}</strong>
          <span className="study-test-badges"><span className="study-difficulty" data-difficulty={difficulty}>{difficulty === "easy" ? "Easy" : difficulty === "medium" ? "Medium" : "Hard"} difficulty</span>
          <span className="study-format-badge">{typed ? "Typed Answer" : "Multiple Choice"}</span></span>
        </span>
        <span className="study-test-link-description">{questions.length} questions — {description} <ChevronRight size={19} /></span>
        {typed ? <TypedRecordBadge questions={questions} testId={path} /> : <PracticeRecordBadge questions={questions} testId={path} />}
      </Link>;
    })}
    <div className="study-flow-actions"><Link to="/study/engines"><ArrowLeft size={18} /> Engines</Link></div>
  </section>;
}
export function EnginesTest4Practice({ medium = false, typed = false }) {
  const { number, suffix, questions, title } = engines4Tests[typed ? 2 : medium ? 1 : 0];
  const path = `${enginesTest4Path}/${suffix}`;
  const props = { questions, testNumber: number, testTitle: title, course: "Engines", basePath: enginesTest4Path, progressKey: path };
  return typed ? <TypedAnswerPractice key={suffix} {...props} /> : <MultipleChoicePractice key={suffix} {...props} />;
}
