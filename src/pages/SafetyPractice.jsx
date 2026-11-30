import { ModuleStudyOverview } from "./StudentDashboard";
import PracticeRecordBadge from "./PracticeRecordBadge";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight } from "lucide-react";
import questions1 from "../data/safety-module1-test1.json" with { type: "json" };
import questions2 from "../data/safety-module1-test2.json" with { type: "json" };
import questions3 from "../data/safety-module1-recall.json" with { type: "json" };
import CompletedTestStatus from "./CompletedTestStatus";
import FireClassGuide from "./FireClassGuide";
import MultipleChoicePractice from "./MultipleChoicePractice";

import { humanFactorsQuestions, humanFactorsRefresherQuestions, humanFactorsRefresherTitle } from "../data/humanFactorsPractice";

const basePath = "/study/safety/module-1";
const practiceTests = [questions1, questions2, questions3];

export function SafetyTestList() {
  return <section className="study-detail"><p className="study-eyebrow">AVIATION HEALTH AND SAFETY</p><h1>Module 1</h1><CompletedTestStatus courseSlug="safety" moduleSlug="module-1" label="Module 1" /><p className="study-detail-description">Completed module · Original mixed Safety practice.</p><ModuleStudyOverview basePath="/study/safety/module-1" /><FireClassGuide />{practiceTests.map((questions, index) => <Link key={index} className="study-option-link study-test-link" to={`${basePath}/practice-${index + 1}`}><span className="study-test-link-heading"><strong>Practice Test #{index + 1}</strong><span className="study-format-badge">Multiple Choice</span></span><span className="study-test-link-description">{questions.length} questions · Shuffled questions & choices <ChevronRight size={19} /></span><PracticeRecordBadge questions={questions} testId={`${basePath}/practice-${index + 1}`} /></Link>)}<div className="study-flow-actions"><Link to="/study/safety"><ArrowLeft size={18} /> Safety</Link></div></section>;
}
export default function SafetyPractice({ testNumber = 1 }) {
  return <MultipleChoicePractice questions={practiceTests[testNumber - 1]} testNumber={testNumber} course="Safety" basePath={basePath} />;
}

const humanFactorsPath = "/study/safety/human-factors";
const humanFactorsRefresherTest = {
  number: 2,
  title: humanFactorsRefresherTitle,
  questions: humanFactorsRefresherQuestions,
  description: "PEAR, Dirty Dozen, sleep, fatigue, shift work, hydration and crew rules",
  progressKey: humanFactorsPath + "/practice-2",
};
const humanFactorsFullTest = {
  number: 1,
  title: "Human Factors Practice",
  questions: humanFactorsQuestions,
  description: "Full quiz review, including fatigue recovery, sleep stages and employee responsibilities",
  progressKey: basePath + "/practice-4",
};

export function HumanFactorsTestList() {
  return <section className="study-detail">
    <p className="study-eyebrow">AVIATION HEALTH AND SAFETY</p>
    <h1>Human Factors Quiz</h1>
    <ModuleStudyOverview basePath={humanFactorsPath} />
    {[humanFactorsRefresherTest, humanFactorsFullTest].map(({ number, title, questions, description, progressKey }) =>
      <Link key={number} className="study-option-link study-test-link" to={`${humanFactorsPath}/practice-${number}`}>
        <span className="study-test-link-heading">
          <strong>{title}</strong>
          <span className="study-format-badge">Multiple Choice</span>
        </span>
        <span className="study-test-link-description">{questions.length} questions · {description} <ChevronRight size={19} /></span>
        <PracticeRecordBadge questions={questions} testId={progressKey} />
      </Link>
    )}
    <div className="study-flow-actions"><Link to="/study/safety"><ArrowLeft size={18} /> Safety</Link></div>
  </section>;
}

export function HumanFactorsPractice({ refresher = false }) {
  const { number, title, questions, progressKey } = refresher ? humanFactorsRefresherTest : humanFactorsFullTest;
  return <MultipleChoicePractice
    key={number}
    questions={questions}
    testTitle={refresher ? title : "Human Factors Quiz"}
    testNumber={number}
    course="Safety"
    basePath={humanFactorsPath}
    progressKey={progressKey}
  />;
}
