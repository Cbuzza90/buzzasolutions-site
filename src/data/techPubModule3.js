import { splitQuestionBank } from "./splitQuestionBank.js";
import { techPub3AppliedItems } from "./techPubModule3Applied.js";
import { techPub3LookupItems } from "./techPubModule3Lookup.js";
import { techPubModule3Diagrams, techPubModule3Path } from "./techPubModule3Notes.js";
import { techPubReviewPages } from "./techPubModule3Pages.js";
import { techPub3ReviewItems } from "./techPubModule3Review.js";

function choiceBank(difficulty, items) {
  return items.map(([id, source, prompt, options, explanation, diagramKey]) => ({
    id: `techpub3-${difficulty}-${id}`,
    prompt,
    options,
    correctIndex: 0,
    explanation,
    ...(difficulty === "easy" && { learningNotes: [["Course reference", `Written review item ${id.split("-")[0]} · Part 1 PDF pp. ${source}`]] }),
    referencePages: difficulty === "easy" ? techPubReviewPages(id) : source,
    ...(diagramKey && { diagram: techPubModule3Diagrams[diagramKey] }),
  }));
}

export const techPubModule3Families = [
  {
    difficulty: "easy",
    label: "Easy",
    title: "Written Review",
    description: "All 24 written review topics, including individual acronyms, wire-code fields and schematic conventions.",
    questions: choiceBank("easy", techPub3ReviewItems),
  },
  {
    difficulty: "medium",
    label: "Medium",
    title: "Applied Troubleshooting",
    description: "Choose the right manual or drawing, trace schematic signals and practise Boeing 757 lookups.",
    questions: choiceBank("medium", techPub3AppliedItems),
  },
  {
    difficulty: "hard",
    label: "Hard",
    title: "MD and R44 Manual Lookup",
    description: "Find the applicable reference, match symptoms to chart rows and check all six R44 trim readings.",
    questions: choiceBank("hard", techPub3LookupItems),
  },
];

let testNumber = 0;
export const techPubModule3Parts = techPubModule3Families.flatMap(family => {
  const banks = splitQuestionBank(family.questions);
  return banks.map((questions, index) => {
    const number = ++testNumber;
    const suffix = `practice-${number}`;
    const path = `${techPubModule3Path}/${suffix}`;
    return {
      slug: `publications-module3-${family.difficulty}-${index + 1}`,
      course: "Technical Publications",
      courseSlug: "publications",
      basePath: techPubModule3Path,
      title: banks.length === 1 ? family.title : `${family.title} · Part ${index + 1}`,
      path,
      suffix,
      storageId: path,
      kind: "choice",
      difficulty: family.difficulty,
      label: family.label,
      number,
      questions,
    };
  });
});
