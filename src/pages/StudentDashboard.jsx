import { Link } from "react-router-dom";
import { ArrowRight, Clock3 } from "lucide-react";
import { dashboardTests, loadDashboard } from "../data/studyDashboard.js";
import { currentTestingMaterial, formatScheduledTestDate } from "../data/studySchedule.js";
import { ModuleStudyNotesLink } from "./CourseStudyNotes";
import { useStudyClock } from "./useStudyClock.js";
import "./StudentDashboard.css";

function activityText(value) {
  return value ? new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(new Date(value)) : "Date unavailable · older save";
}

export function ModuleStudyOverview({ basePath }) {
  const today = useStudyClock();
  const [, , courseSlug, moduleSlug] = basePath.split("/");
  const current = currentTestingMaterial(courseSlug, today);
  const resume = loadDashboard().find(item => item.unfinished && item.test.basePath === basePath);
  const hasRecall = dashboardTests.some(test => test.basePath === basePath && test.kind === "typed");
  return <div className="study-module-overview">
    {current?.moduleSlug === moduleSlug && <div className="study-current-material">
      <span className="study-current-material-badge">Current testing material</span>
      <span>{formatScheduledTestDate(current)}</span>
    </div>}
    <p className="study-module-guide"><strong>Study guide:</strong> {basePath === "/study/engines/module-2" ? "Start with Review Questions, then practise the broader Notes & Review test." : ["/study/electricity/module-1", "/study/electricity/module-2", "/study/aerodynamics/module-2", "/study/aerodynamics/module-3", "/study/systems/module-2", "/study/systems/module-3"].includes(basePath) ? "Start with Easy review, move to Medium multiple choice, then Hard one-word recall." : hasRecall ? "Start with multiple choice, then practise one-word recall." : "Review the notes, then practise with multiple choice."}</p>
    <ModuleStudyNotesLink basePath={basePath} />
    {resume && <Link className="study-module-continue" to={resume.test.path} aria-label={`Continue studying ${resume.test.title}`}>
      <Clock3 size={17} aria-hidden="true" /><span><strong>Continue studying</strong><small>{resume.test.title} · {resume.answered}/{resume.total} answered</small></span><ArrowRight size={17} aria-hidden="true" />
    </Link>}
  </div>;
}

export function CourseActivity({ summaries, courseSlug }) {
  const saved = summaries.filter(s => s.test.courseSlug === courseSlug && (s.answered || s.unfinished));
  if (!saved.length) return null;
  const latest = saved[0];
  return <div className="study-course-activity"><span>{latest.unfinished ? `In progress · ${latest.answered}/${latest.total} answered` : `Latest saved attempt · ${latest.answered}/${latest.total} answered`}</span><span>{latest.test.title}</span><span>{activityText(latest.updatedAt)}</span>{latest.best && <span>Best for this test · {latest.best.score}/{latest.best.total}</span>}</div>;
}
