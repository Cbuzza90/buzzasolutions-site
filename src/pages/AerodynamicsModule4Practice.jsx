import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ChevronRight, RotateCcw } from "lucide-react";
import { ModuleStudyOverview } from "./StudentDashboard";
import MultipleChoicePractice from "./MultipleChoicePractice";
import TypedAnswerPractice, { TypedRecordBadge } from "./TypedAnswerPractice";
import PracticeRecordBadge from "./PracticeRecordBadge";
import AnswerExplanation from "./AnswerExplanation";
import { StudyNotesGuide } from "./CourseStudyNotes";
import { loadHighestScore, readPracticeRecord, restorePracticeAttempt, savePracticeAttempt, recordHighestScore, writePracticeRecord, RESET_PRACTICE_EVENT } from "./practiceProgress";
import { aero4Path, aero4QuizPath, aero4QuizBank, aero4Choice, aero4Typed, gradeAero4 } from "../data/aerodynamicsModule4";
import "./AerodynamicsModule4Practice.css";

const choicePath = aero4Path + "/practice-2";
const typedPath = aero4Path + "/one-word-1";
const initial = () => ({order:aero4QuizBank,position:0,answers:{},complete:false});
const fmt = x => typeof x==="number"?x.toLocaleString("en-CA"):x;
export function Aero4List() {
 return <section className="study-detail"><p className="study-eyebrow">AIRCRAFT ENGINEERING &amp; AERODYNAMICS</p><h1>Module 4 — Weight &amp; Balance</h1><p className="study-detail-description">Weight limits, centre of gravity, weighing procedures, records and calculations.</p><ModuleStudyOverview basePath={aero4Path}/>
 {[[aero4QuizPath,"Original practice quiz","Original order · 32 questions · matching, categorization, multiple answer, blanks and formulas",aero4QuizBank],[choicePath,"Multiple Choice — Medium",aero4Choice.length+" questions · Four options per question",aero4Choice],[typedPath,"Typed Recall — Hard",aero4Typed.length+" questions · Type the answer without choices",aero4Typed]].map(([path,title,description,questions])=><Link key={path} className="study-option-link study-test-link" to={path}><span className="study-test-link-heading"><strong>{title}</strong></span><span className="study-test-link-description">{description}<ChevronRight size={19}/></span>{path===typedPath?<TypedRecordBadge questions={questions} testId={path}/>:<PracticeRecordBadge questions={questions} testId={path}/>}</Link>)}
 <div className="study-flow-actions"><Link to="/study/aerodynamics"><ArrowLeft size={18}/> Aerodynamics</Link></div></section>;
}
export function Aero4Choice(){return <MultipleChoicePractice questions={aero4Choice} progressKey={choicePath} testNumber={2} testTitle="Weight & Balance — Medium" course="Aerodynamics" basePath={aero4Path}/>;}
export function Aero4Typed(){return <TypedAnswerPractice questions={aero4Typed} progressKey={typedPath} testNumber={1} testTitle="Weight & Balance — Hard Typed Recall" course="Aerodynamics" basePath={aero4Path}/>;}
function Categories({q,value,setValue,disabled}){
 const [picked,setPicked]=useState(null);
 const values=Array.isArray(value)?value:[];
 const assign=(i,group)=>{if(disabled||!Number.isInteger(i)||i<0||i>=q.items.length)return;const next=Array.from({length:q.items.length},(_,j)=>values[j]??null);next[i]=group;setValue(next);setPicked(null);};
 const chip=(item,i)=><button type="button" key={i} disabled={disabled} draggable={!disabled} onDragStart={e=>e.dataTransfer.setData("text/plain",String(i))} className={"aero4-chip"+(picked===i?" active":"")} onClick={()=>setPicked(picked===i?null:i)}>{item}</button>;
 return <div className="aero4-categorize"><p className="study-question-type">Drag an item into a category, or select an item and then select a category.</p><div className="aero4-categories">{q.groups.map((g,j)=><div className="aero4-category" key={g} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();assign(Number(e.dataTransfer.getData("text/plain")),j);}}><strong>{g}</strong><button type="button" className="aero4-drop" disabled={disabled||picked===null} onClick={()=>assign(picked,j)}>{picked===null?"Drop an answer here":"Place selected answer here"}</button><div>{q.items.map((item,i)=>values[i]===j?chip(item,i):null)}</div></div>)}</div><div className="aero4-category"><strong>Possible answers</strong><button type="button" className="aero4-drop" disabled={disabled||picked===null} onClick={()=>assign(picked,null)}>Return selected answer</button><div>{q.items.map((item,i)=>values[i]==null?chip(item,i):null)}</div></div></div>;
}
function Inputs({q,value,setValue,disabled}){
 if(q.numeric!==undefined)return <><label className="aero4-label">Answer {q.unit&&"("+q.unit+")"}<input inputMode="decimal" type="text" value={value??""} disabled={disabled} onChange={e=>setValue(e.target.value)} placeholder="Type your answer"/></label></>;
 if(q.rows)return <div className="aero4-match">{q.rows.map((r,i)=><label key={i} className="aero4-label">{r.label}<select disabled={disabled} value={value?.[i]??""} onChange={e=>{const n=Array.from({length:q.rows.length},(_,j)=>value?.[j]??"");n[i]=e.target.value;setValue(n);}}><option value="">Choose your answer...</option>{r.choices.map(c=><option key={c}>{c}</option>)}</select></label>)}</div>;
 if(q.groups)return <Categories q={q} value={value} setValue={setValue} disabled={disabled}/>;
 const selected=Array.isArray(value)?value:[];
 const toggle=i=>setValue(selected.includes(i)?selected.filter(v=>v!==i):[...selected,i]);
 if(q.group)return <div className="aero4-categorize"><div className="aero4-category" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const i=Number(e.dataTransfer.getData("text/plain"));if(!disabled&&!selected.includes(i)&&q.choices[i])toggle(i);}}><strong>{q.group}</strong><div>{selected.length?selected.map(i=><button type="button" disabled={disabled} className="aero4-chip active" key={i} onClick={()=>toggle(i)}>{q.choices[i]}</button>):<p>No answers chosen</p>}</div></div><div className="aero4-category"><strong>Possible answers</strong><div>{q.choices.map((c,i)=>!selected.includes(i)&&<button type="button" key={i} disabled={disabled} draggable={!disabled} onDragStart={e=>e.dataTransfer.setData("text/plain",String(i))} className="aero4-chip" onClick={()=>toggle(i)}>{c}</button>)}</div></div></div>;
 return <div className="aero4-multi">{q.choices.map((c,i)=><label key={i} className="aero4-check"><input type="checkbox" disabled={disabled} checked={selected.includes(i)} onChange={()=>toggle(i)}/>{c}</label>)}</div>;
}
function isAnswered(q,value){if(q.numeric!==undefined)return String(value??"").trim().length>0;if(q.rows)return q.rows.every((_,i)=>Boolean(value?.[i]));if(q.groups)return q.items.every((_,i)=>Number.isInteger(value?.[i]));return Array.isArray(value)&&value.length>0;}
export function Aero4Original(){
 const [attempt,setAttempt]=useState(()=>restorePracticeAttempt(aero4QuizBank,readPracticeRecord("progress",aero4QuizPath))??initial());
 const [responses,setResponses]=useState(()=>readPracticeRecord("mixed-responses",aero4QuizPath)?.responses??{});
 const [best,setBest]=useState(()=>loadHighestScore(aero4QuizBank,aero4QuizPath));
 const [storageError,setStorageError]=useState(false);
 const q=attempt.order[attempt.position], value=responses[q.id], answered=attempt.answers[q.id]!==undefined, correct=attempt.answers[q.id]===0;
 const score=Object.values(attempt.answers).filter(v=>v===0).length;
 const commit=useCallback(next=>{setAttempt(next);if(!savePracticeAttempt(aero4QuizBank,aero4QuizPath,next))setStorageError(true);},[]);
 const change=value=>{const next={...responses,[q.id]:value};setResponses(next);if(!writePracticeRecord("mixed-responses",aero4QuizPath,{responses:next}))setStorageError(true);};
 const restart=useCallback(()=>{commit(initial());setResponses({});writePracticeRecord("mixed-responses",aero4QuizPath,{responses:{}});window.scrollTo(0,0);},[commit]);
 useEffect(()=>{const onReset=e=>{if(e.detail?.testId===aero4QuizPath)restart();};window.addEventListener(RESET_PRACTICE_EVENT,onReset);return()=>window.removeEventListener(RESET_PRACTICE_EVENT,onReset);},[restart]);
 function submit(){if(!answered&&isAnswered(q,value))commit({...attempt,answers:{...attempt.answers,[q.id]:gradeAero4(q,value)?0:1}});}
 function next(){if(!answered)return;if(attempt.position===31){const result=recordHighestScore(aero4QuizBank,aero4QuizPath,score);setBest(result.best);if(!result.saved)setStorageError(true);commit({...attempt,complete:true});}else commit({...attempt,position:attempt.position+1});window.scrollTo(0,0);}
 const progress=<div className="study-saved-progress"><p>Highest score: {best?best.score+"/32 · "+Math.round(best.score/32*100)+"%":"No completed attempt yet"}</p><p role="status">{storageError?"Browser could not save progress.":"Progress saves in this browser. Reset keeps your highest score."}</p></div>;
 if(attempt.complete)return <section className="study-detail study-test"><h1>Practice quiz complete</h1>{progress}<div className="study-result"><strong>{score}<span> / 32</span></strong><p>{Math.round(score/32*100)}% correct</p></div><StudyNotesGuide basePath={aero4Path}/><section className="study-missed"><h2>Review your mistakes</h2>{attempt.order.filter(item=>attempt.answers[item.id]!==0).map(item=><article key={item.id}><h3>Question {item.number}: {item.prompt}</h3><p><strong>Correct:</strong> {item.answer}</p><p>{item.explanation}</p></article>)}</section><div className="study-flow-actions"><Link to={aero4Path}><ArrowLeft size={18}/> Tests</Link><button className="study-primary" onClick={restart}><RotateCcw size={18}/> Try again</button></div></section>;
 return <section className="study-detail study-test aero4-test"><p className="study-eyebrow">AERODYNAMICS · MODULE 4 · ORIGINAL PRACTICE QUIZ</p><div className="study-test-progress"><span>Question {q.number} of 32</span><span>{score} correct</span></div>{progress}<progress max={32} value={attempt.position+Number(answered)}/><p className="study-question-type">{q.type} · 1 point</p><h1 className="study-question">{q.prompt}</h1>{q.table&&<div className="aero4-table"><table><thead><tr>{q.headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{q.table.map(r=><tr key={r[0]}>{r.map((v,i)=><td key={i}>{fmt(v)}</td>)}</tr>)}</tbody></table></div>}
 <Inputs key={q.id} q={q} value={value} setValue={change} disabled={answered}/><StudyNotesGuide basePath={aero4Path} question={q}/>
 {answered?<div className="aero4-feedback" data-correct={correct}><strong>{correct?"Correct":"Incorrect"}</strong><p>{q.prompt}</p><p><strong>Correct answer:</strong> {q.answer}</p><AnswerExplanation question={q}/><button type="button" className="study-primary" onClick={next}>{q.number===32?"Finish quiz":"Next question"} <ChevronRight size={18}/></button></div>:<button type="button" className="study-primary" disabled={!isAnswered(q,value)} onClick={submit}>Submit answer</button>}<div className="study-flow-actions"><Link to={aero4Path}><ArrowLeft size={18}/> Tests</Link></div></section>;
}
