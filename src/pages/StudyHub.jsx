import { structuresSizingGuide } from "../data/structuresSizingGuide.js";
import TechPubPractice, { TechPubTestList, TechPubWorksheetPractice, TechPubMediumPractice, TechPubModule3TestList, TechPubModule3Practice } from "./TechPubPractice";
import AtaStudySheet from "./AtaStudySheet";
import { SafetyTest3List, SafetyTest3Practice } from "./SafetyTest3Practice";
import SafetyModule2Practice, { SafetyModule2TestList } from "./SafetyModule2Practice";
import { studyPracticeNavigation } from "./studyPracticeNavigation.js";
import { useStudyClock } from "./useStudyClock.js";
import { ElectricityWordPractice, SystemsWordPractice, SystemsAppliedWordPractice } from "./WordAnswerPractice";
import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Routes, Route, useLocation, useParams } from "react-router-dom";
import { ArrowUpRight, BookOpen, Calculator, ChevronRight, FileText, Layers, Moon, Plane, RotateCcw, Settings2, ShieldCheck, Sun, Wind, Zap } from "lucide-react";
import "./StudyHub.css";
import CompletedTestStatus from "./CompletedTestStatus";
import SafetyPractice, { SafetyTestList, HumanFactorsTestList, HumanFactorsPractice } from "./SafetyPractice";
import ResistorBandPractice from "./ResistorBandPractice";
import ElectricityPractice, { ElectricityEasyPractice, ElectricityTestList } from "./ElectricityPractice";
import ElectricityModule2Practice, { ElectricityModule2TestList } from "./ElectricityModule2Practice";
import StudyFeedback from "./StudyFeedback";
import StudyWelcome from "./StudyWelcome";
import { CourseActivity } from "./StudentDashboard";
import { loadDashboard } from "../data/studyDashboard.js";
import StructuresHardwareQuiz from "./StructuresHardwareQuiz";
import { AerodynamicsTestList, AerodynamicsPartPractice, AerodynamicsReviewPractice, AerodynamicsChoicePractice, AerodynamicsWordPractice } from "./AerodynamicsPractice";
import { Aero4List, Aero4Original, Aero4Choice, Aero4Typed } from "./AerodynamicsModule4Practice";
import { EnginesTest4List, EnginesTest4Practice, EnginesTest3List, EnginesTest3Practice, EnginesTestList, EnginesReviewPractice, EnginesAllNotesPractice } from "./EnginesPractice";
import { StructuresTestList } from "./StructuresTorquePractice";
import CourseStudyNotes from "./CourseStudyNotes";
import MathTest2Practice, { MathTest2List } from "./MathTest2Practice";
import SystemsMixedPractice from "./SystemsMixedPractice";
import SystemsPractice, { SystemsTestList } from "./SystemsPractice";
import SystemsModule2Practice, { SystemsModule2TestList } from "./SystemsModule2Practice";
import { currentTestingMaterial, isModuleCompleted, formatScheduledTestDate, nextCourseTest, sortCoursesByNextTest, studyGroup, upcomingTests } from "../data/studySchedule";

import { RESET_PRACTICE_EVENT } from "./practiceProgress";

const courses = [
  { slug: "electricity", title: "Aircraft Electricity 1", code: "AMEM-10001", category: "Foundations", icon: Zap, color: "amber", hasTests: true, description: "Build your understanding of aircraft electricity, one topic at a time." },
  { slug: "aerodynamics", title: "Aircraft Eng & Aerodynamics", code: "AMEM-10002", category: "Foundations", icon: Wind, color: "sky", hasTests: true, description: "Make sense of the principles behind flight and aircraft engineering." },
  { slug: "engines", title: "Aircraft Engines (Intro)", code: "AMEM-10057", category: "Aircraft", icon: Settings2, color: "violet", hasTests: true, description: "Get familiar with aircraft engines and how their components work together." },
  { slug: "safety", title: "Aviation Health and Safety", code: "SAFE-10094", category: "Foundations", icon: ShieldCheck, color: "green", hasTests: true, description: "Review the health and safety concepts covered in your aviation course." },
  { slug: "structures", title: "Basic Aircraft Structures 1", code: "AMEM-10003", category: "Aircraft", icon: Layers, color: "rose", hasTests: true, description: "Explore aircraft construction, structures, and the parts that hold it all together." },
  { slug: "systems", title: "Basic Aircraft Systems", code: "AMEM-10004", category: "Aircraft", icon: Plane, color: "sky", hasTests: true, description: "Connect the concepts behind the systems that keep an aircraft operating." },
  { slug: "math", title: "Math (Aviation Technician)", code: "MATH-10079", category: "Tools & math", icon: Calculator, color: "amber", hasTests: true, description: "Practice the mathematical skills used in your aviation technician studies." },
  { slug: "publications", title: "Technical Publications/Documents", code: "AMEM-10033", category: "Tools & math", icon: FileText, color: "violet", hasTests: true, description: "Find your way around the technical publications and documents used in class." },
];

function CourseCard({ course, today, summaries }) {
  const nextTest = nextCourseTest(course.slug, upcomingTests, today);
  const countdown = nextTest ? nextTest.days === 0 ? nextTest.endDate ? "WINDOW OPEN" : "TODAY" : `${nextTest.days} day${nextTest.days === 1 ? "" : "s"}` : null;
  const cardProps = { className: `study-course-card${course.hasTests ? "" : " unavailable"}`, "data-test-urgency": nextTest?.urgency, style: nextTest ? { "--test-hue": nextTest.hue } : undefined };
  const content = <><div className="study-card-top"><span className={`study-icon ${course.color}${nextTest ? " study-course-countdown-icon" : ""}`} title={nextTest ? `${nextTest.possible ? "Possible test" : "Next test"}: ${formatScheduledTestDate(nextTest)} · ${countdown}` : undefined}><course.icon size={24} strokeWidth={1.7} />{nextTest && <span className="study-course-countdown">{countdown}</span>}</span>{course.hasTests && <ArrowUpRight size={19} className="study-card-arrow" />}</div>{nextTest?.urgency === "urgent" && <span className="study-test-soon">{nextTest.endDate && nextTest.days === 0 ? "TEST WINDOW" : "TEST SOON!"}</span>}<CompletedTestStatus courseSlug={course.slug} today={today} showCompletedLabel={!["safety", "systems"].includes(course.slug)} /><p className="study-course-code">{course.code}</p><h3>{course.title}</h3><div className="study-card-bottom"><span>{course.hasTests ? course.category : <span className="study-unavailable-badge">No tests made yet</span>}</span>{(nextTest?.possible || nextTest?.startTime) && <span className="study-test-possible">{nextTest.possible && "Possible test · "}{formatScheduledTestDate(nextTest, true)}</span>}</div></>;
  return course.hasTests ? <Link to={`/study/${course.slug}`} {...cardProps}>{content}<CourseActivity summaries={summaries} courseSlug={course.slug} /></Link> : <article {...cardProps} aria-disabled="true">{content}</article>;
}

function CourseList() {
  const today = useStudyClock();
  const summaries = loadDashboard();
  const [category, setCategory] = useState("All courses");
  const filtered = sortCoursesByNextTest(courses.filter(course => category === "All courses" || category === course.category), upcomingTests, today);
  return <>
    <section className="study-home-intro" aria-label="Site updates">
      <h1 className="sr-only">Aviation study courses</h1>
      <p className="study-last-updated">Last updated: <time dateTime={import.meta.env.VITE_STUDY_LAST_UPDATED}>{new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }).format(new Date(`${import.meta.env.VITE_STUDY_LAST_UPDATED}T12:00:00Z`))}</time></p>
      <aside className="study-update-alert" role="status"><strong>Due to request: improved Safety &amp; Systems answer-choice.</strong></aside>
    </section>
    <section id="courses" className="study-courses">
      <div className="study-filters" aria-label="Filter courses">{["All courses", "Foundations", "Aircraft", "Tools & math"].map(item => <button key={item} className={category === item ? "selected" : ""} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      <p className="sr-only" role="status">{filtered.length} courses found</p>
      <div className="study-grid">{filtered.map(course => <CourseCard key={course.slug} course={course} today={today} summaries={summaries} />)}</div>
      {filtered.length === 0 && <div className="study-empty"><BookOpen size={28} /><h3>No courses in this category</h3><button className="study-primary" onClick={() => setCategory("All courses")}>Show all courses</button></div>}
    </section>
    <footer className="study-home-footer"><Link className="study-feedback-link" to="/study/feedback">Complaint or suggestion? <ChevronRight size={16} aria-hidden="true" /></Link></footer>
  </>;
}

// All course sections share the same active-first ordering.
const courseModules = {
  math: [{ slug: "module-2", title: "Test 2", description: "30-question test & 60-question extended practice · Math, physics & engines" }],
  publications: [
    { slug: "module-2", title: "Module 2", description: "Test 2 worksheet, manuals, stations & ATA codes" },
    { slug: "module-3", title: "Module 3", description: "Fault reporting, wiring schematics & manual lookup" },
  ],
  engines: [
    { slug: "module-4", title: "Test 4", description: "Bearings & seals, loads, removal, installation and inspection" },
    { slug: "module-3", title: "Test 3", description: "Operating cycles, ignition, induction & engine performance" },
    { slug: "module-2", title: "Test 2", description: "Reciprocating-engine oil & lubrication" },
  ],
  aerodynamics: [
    { slug: "module-4", title: "Module 4", description: "Weight & balance, centre of gravity, weighing and reports" },
    { slug: "module-3", title: "Module 3", description: "Helicopter controls, rotor systems & rotary-wing aerodynamics" },
    { slug: "module-2", title: "Module 2", description: "Controls, stability, high-speed flight & aircraft structure" },
  ],
  electricity: [{ slug: "module-2", title: "Module 2", description: "Batteries · Electromagnetic induction · DC generators & controls" }, { slug: "module-1", title: "Module 1", description: "Electrical fundamentals · Circuits & meters" }],
  safety: [
    { slug: "module-3", title: "Test 3", description: "Toxic substances · Run-up · Radiation · Jacking · Investigation · Heights · Dangerous goods" },
    { slug: "module-2", title: "Module 2", description: "WHMIS · Confined spaces · Flight line · Towing · Lockout/tagout" },
    { slug: "module-1", title: "Module 1", description: "Original mixed Safety practice" },
    { slug: "human-factors", title: "Human Factors Quiz", description: "PEAR, Dirty Dozen, sleep, fatigue & crew responsibilities" },
  ],
  structures: [{ slug: "module-2", title: "Module 2", description: "Measuring tools · Safetying, cables & hardware" }],
  systems: [
    { slug: "module-3", title: "Module 3", description: "Fluid lines, fittings, hoses & hydraulic power" },
    { slug: "module-2", title: "Module 2", description: "Hydraulic components & pneumatics · Easy, Medium & Hard" },
    { slug: "module-1", title: "Module 1", description: "Hydraulics · Choice, recall & diagrams" },
  ],
};

function CourseDetail() {
  const { slug } = useParams();
  const today = useStudyClock();
  const course = courses.find(item => item.slug === slug);
  const current = currentTestingMaterial(slug, today);
  const modules = (courseModules[slug] ?? []).map(module => ({
    ...module,
    current: module.slug === current?.moduleSlug,
    completed: isModuleCompleted(slug, module.slug),
  })).sort((a, b) => Number(b.current) - Number(a.current) || Number(a.completed) - Number(b.completed));
  if (!course) return <section className="study-empty"><h1>Course not found</h1><p>Choose one of your eight courses to get started.</p><Link className="study-primary" to="/">View courses</Link></section>;
  return <section className="study-detail">
    <span className={`study-icon ${course.color}`}><course.icon size={30} /></span>
    <p className="study-eyebrow">{course.code}</p>
    <h1>{course.title}</h1>
    <p className="study-detail-description">{course.description}</p>
    {modules.length ? modules.map(module => <Link key={module.slug} className={`study-option-link${module.current ? " study-current-module" : ""}`} to={`/study/${slug}/${module.slug}`}>
      <span>
        {module.current && <span className="study-current-material-badge">Current testing material</span>}
        <strong>{module.title}</strong>
        <small>{module.description}</small>
        {module.completed && <><small className="study-completed-badge">Completed</small><CompletedTestStatus courseSlug={slug} moduleSlug={module.slug} today={today} showCompletedLabel={false} /></>}
      </span>
      <ChevronRight size={22} />
    </Link>) : <div className="study-detail-panel"><BookOpen size={32} strokeWidth={1.5} /><span className="study-soon">COMING NEXT</span><h2>Your practice starts here.</h2><p>We're preparing this course's study space. Topics and practice questions will appear here as they're added.</p><div className="study-planned"><span>Multiple choice</span><span>Typed answers</span><span>Practice & test modes</span></div></div>}
  </section>;
}


export default function StudyHub() {
  const { pathname } = useLocation();
  const { onPractice, testsPath } = studyPracticeNavigation(pathname);
  const [darkMode, setDarkMode] = useState(() => {
    try { return localStorage.getItem("study-theme") !== "light"; }
    catch { return true; }
  });
  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    try { localStorage.setItem("study-theme", next ? "dark" : "light"); }
    catch { /* The toggle still works for this session when storage is unavailable. */ }
  }
  useEffect(() => { const previous = document.title; document.title = "Aviation Study"; return () => { document.title = previous; }; }, []);
  return <div className="study-app" data-theme={darkMode ? "dark" : "light"}>
    <StudyWelcome />
    <a className="study-skip" href="#study-main">Skip to content</a>
    <header className="study-header"><Link to="/" className="study-brand"><span className="study-brand-mark"><Plane size={23} /></span><span><span className="study-brand-title">Study<span className="study-group">{studyGroup}</span></span><small>AVIATION TECHNICIAN</small></span></Link><div className="study-header-controls"><button type="button" className="study-theme-toggle" aria-label="Dark mode" aria-pressed={darkMode} title={darkMode ? "Turn dark mode off" : "Turn dark mode on"} onClick={toggleTheme}>{darkMode ? <Moon size={19} /> : <Sun size={19} />}</button></div></header>
    <main id="study-main" className="study-main" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<CourseList />} />
        <Route path="/study/feedback" element={<StudyFeedback />} />
        <Route path="/study/math/module-2" element={<MathTest2List />} />
        <Route path="/study/math/module-2/practice-1" element={<MathTest2Practice />} />
        <Route path="/study/math/module-2/practice-2" element={<MathTest2Practice extended />} />
        <Route path="/study/math/module-2/practice-3" element={<MathTest2Practice grouped />} />
        <Route path="/study/publications/module-2" element={<TechPubTestList />} />
        <Route path="/study/publications/module-2/ata-study-sheet" element={<AtaStudySheet />} />
        <Route path="/study/publications/module-2/ata-codes" element={<TechPubPractice />} />
        <Route path="/study/publications/module-2/practice-1" element={<TechPubWorksheetPractice />} />
        <Route path="/study/publications/module-2/practice-2" element={<TechPubMediumPractice />} />
        <Route path="/study/publications/module-3" element={<TechPubModule3TestList />} />
        <Route path="/study/publications/module-3/notes" element={<CourseStudyNotes />} />
        <Route path="/study/publications/module-3/:testSlug" element={<TechPubModule3Practice />} />
        <Route path="/study/engines/module-4" element={<EnginesTest4List />} />
        <Route path="/study/engines/module-4/practice-1" element={<EnginesTest4Practice />} />
        <Route path="/study/engines/module-4/practice-2" element={<EnginesTest4Practice medium />} />
        <Route path="/study/engines/module-4/one-word-1" element={<EnginesTest4Practice typed />} />
        <Route path="/study/engines/module-3" element={<EnginesTest3List />} />
        <Route path="/study/engines/module-3/practice-1" element={<EnginesTest3Practice />} />
        <Route path="/study/engines/module-3/practice-2" element={<EnginesTest3Practice easy />} />
        <Route path="/study/engines/module-2" element={<EnginesTestList />} />
        <Route path="/study/engines/module-2/practice-1" element={<EnginesReviewPractice />} />
        <Route path="/study/engines/module-2/practice-2" element={<EnginesAllNotesPractice />} />
        <Route path="/study/aerodynamics/module-2" element={<AerodynamicsTestList />} />
        <Route path="/study/aerodynamics/module-2/practice-1/:partSlug" element={<AerodynamicsPartPractice familyId="review" />} />
        <Route path="/study/aerodynamics/module-2/practice-1" element={<AerodynamicsReviewPractice />} />
        <Route path="/study/aerodynamics/module-2/practice-2/:partSlug" element={<AerodynamicsPartPractice familyId="choice" />} />
        <Route path="/study/aerodynamics/module-2/practice-2" element={<AerodynamicsChoicePractice />} />
        <Route path="/study/aerodynamics/module-2/one-word-1/:partSlug" element={<AerodynamicsPartPractice familyId="word" />} />
        <Route path="/study/aerodynamics/module-2/one-word-1" element={<AerodynamicsWordPractice />} />
        <Route path="/study/aerodynamics/module-3" element={<AerodynamicsTestList key="aero-module-3" moduleNumber={3} />} />
        <Route path="/study/aerodynamics/module-3/practice-1/:partSlug" element={<AerodynamicsPartPractice key="aero-module-3-review" moduleNumber={3} familyId="review" />} />
        <Route path="/study/aerodynamics/module-3/practice-1" element={<AerodynamicsReviewPractice moduleNumber={3} />} />
        <Route path="/study/aerodynamics/module-3/practice-2/:partSlug" element={<AerodynamicsPartPractice key="aero-module-3-choice" moduleNumber={3} familyId="choice" />} />
        <Route path="/study/aerodynamics/module-3/practice-2" element={<AerodynamicsChoicePractice moduleNumber={3} />} />
        <Route path="/study/aerodynamics/module-3/one-word-1/:partSlug" element={<AerodynamicsPartPractice key="aero-module-3-word" moduleNumber={3} familyId="word" />} />
        <Route path="/study/aerodynamics/module-3/one-word-1" element={<AerodynamicsWordPractice moduleNumber={3} />} />
        <Route path="/study/aerodynamics/module-4" element={<Aero4List />} />
        <Route path="/study/aerodynamics/module-4/practice-1" element={<Aero4Original />} />
        <Route path="/study/aerodynamics/module-4/practice-2" element={<Aero4Choice />} />
        <Route path="/study/aerodynamics/module-4/one-word-1" element={<Aero4Typed />} />
        <Route path="/study" element={<Navigate to="/" replace />} />
        <Route path="/study/review/*" element={<Navigate to="/" replace />} />
        <Route path="/study/saved" element={<Navigate to="/" replace />} />
        <Route path="/study/about" element={<Navigate to="/" replace />} />
        <Route path="/study/electricity/module-1" element={<ElectricityTestList />} />
        <Route path="/study/electricity/module-2" element={<ElectricityModule2TestList />} />
        <Route path="/study/electricity/module-2/notes" element={<CourseStudyNotes basePath="/study/electricity/module-2" />} />
        <Route path="/study/electricity/module-2/:testSlug" element={<ElectricityModule2Practice />} />
        <Route path="/study/electricity/module-1/practice-1" element={<ElectricityPractice />} />
        <Route path="/study/electricity/module-1/practice-2" element={<ElectricityEasyPractice />} />
        <Route path="/study/electricity/module-1/one-word-1" element={<ElectricityWordPractice />} />
        <Route path="/study/electricity/module-1/resistor-band-calculations" element={<ResistorBandPractice />} />
        <Route path="/study/safety/module-1" element={<SafetyTestList />} />
        <Route path="/study/safety/module-1/practice-1" element={<SafetyPractice key="practice-1" testNumber={1} />} />
        <Route path="/study/safety/module-1/practice-2" element={<SafetyPractice key="practice-2" testNumber={2} />} />
        <Route path="/study/safety/module-1/practice-4" element={<Navigate to="/study/safety/human-factors/practice-1" replace />} />
        <Route path="/study/safety/human-factors" element={<HumanFactorsTestList />} />
        <Route path="/study/safety/module-3" element={<SafetyTest3List />} />
        <Route path="/study/safety/module-3/practice-1" element={<SafetyTest3Practice />} />
        <Route path="/study/safety/module-3/practice-2" element={<SafetyTest3Practice medium />} />
        <Route path="/study/safety/module-3/one-word-1" element={<SafetyTest3Practice typed />} />
        <Route path="/study/safety/module-2" element={<SafetyModule2TestList />} />
        <Route path="/study/safety/module-2/notes" element={<CourseStudyNotes basePath="/study/safety/module-2" />} />
        <Route path="/study/safety/module-2/:testSlug" element={<SafetyModule2Practice />} />
        <Route path="/study/safety/human-factors/practice-1" element={<HumanFactorsPractice />} />
        <Route path="/study/safety/human-factors/practice-2" element={<HumanFactorsPractice refresher />} />
        <Route path="/study/safety/module-1/practice-3" element={<SafetyPractice key="practice-3" testNumber={3} />} />
        <Route path="/study/safety/module-1/recall" element={<Navigate to="/study/safety/module-1/practice-3" replace />} />
        <Route path="/study/structures/module-2/hardware-sizing-notes" element={<CourseStudyNotes basePath="/study/structures/module-2" notesOverride={structuresSizingGuide} title="Diameter & Length Guide" />} />
        <Route path="/study/structures/module-2" element={<StructuresTestList />} />
        <Route path="/study/structures/module-1" element={<Navigate to="/study/structures/module-2" replace />} />
        <Route path="/study/structures/module-1/notes" element={<Navigate to="/study/structures/module-2/notes" replace />} />
        <Route path="/study/structures/module-2/practice-3" element={<StructuresHardwareQuiz presentation={5} />} />
        <Route path="/study/structures/module-2/practice-4" element={<StructuresHardwareQuiz presentation={6} />} />
        <Route path="/study/structures/module-2/practice-5" element={<StructuresHardwareQuiz presentation={7} />} />
        <Route path="/study/structures/module-2/practice-2" element={<Navigate to="/study/structures/module-2" replace />} />
        <Route path="/study/structures/module-2/practice-1" element={<Navigate to="/study/structures/module-2" replace />} />
        <Route path="/study/structures/module-2/cotter-pin-sizing" element={<Navigate to="/study/structures/module-2" replace />} />
        <Route path="/study/structures/module-2/torque-bolt-nut" element={<Navigate to="/study/structures/module-2" replace />} />
        <Route path="/study/structures/module-1/torque-bolt-nut" element={<Navigate to="/study/structures/module-2/torque-bolt-nut" replace />} />
        <Route path="/study/structures/module-1/practice-1" element={<Navigate to="/study/systems/module-1/practice-2" replace />} />
        <Route path="/study/systems/module-1" element={<SystemsTestList />} />
        <Route path="/study/systems/module-2" element={<SystemsModule2TestList />} />
        <Route path="/study/systems/module-2/notes" element={<CourseStudyNotes basePath="/study/systems/module-2" />} />
        <Route path="/study/systems/module-2/:testSlug" element={<SystemsModule2Practice />} />
        <Route path="/study/systems/module-3" element={<SystemsModule2TestList moduleNumber={3} />} />
        <Route path="/study/systems/module-3/notes" element={<CourseStudyNotes />} />
        <Route path="/study/systems/module-3/:testSlug" element={<SystemsModule2Practice moduleNumber={3} />} />
        <Route path="/study/:slug/:module/notes" element={<CourseStudyNotes />} />
        <Route path="/study/systems/module-1/practice-1" element={<SystemsPractice />} />
        <Route path="/study/systems/module-1/practice-2" element={<SystemsMixedPractice />} />
        <Route path="/study/systems/module-1/one-word-1" element={<SystemsWordPractice />} />
        <Route path="/study/systems/module-1/one-word-2" element={<SystemsAppliedWordPractice />} />
        <Route path="/study/safety/module-1/test-1/multiple-choice/practice-1" element={<Navigate to="/study/safety/module-1/practice-1" replace />} />
        <Route path="/study/safety/module-1/test-1/*" element={<Navigate to="/study/safety/module-1" replace />} />
        <Route path="/study/:slug" element={<CourseDetail />} />
        <Route path="*" element={<CourseDetail />} />
      </Routes>
    </main>
    <nav className="study-tab-bar" aria-label="Study navigation">
      <NavLink to="/"><BookOpen size={22} /><span>Courses</span></NavLink>
      {onPractice && <><button type="button" className="study-reset-nav" title="Start a new attempt; keep your highest score" onClick={() => window.dispatchEvent(new CustomEvent(RESET_PRACTICE_EVENT, { detail: { testId: pathname } }))}><RotateCcw size={22} /><span>Reset Test</span></button><Link className="study-tests-nav" to={testsPath}><BookOpen size={22} /><span>Tests</span></Link></>}
    </nav>
  </div>;
}
