import { systems3AppliedItems } from "./systemsModule3Applied.js";
import { systemsModule3Diagrams, systemsModule3Path } from "./systemsModule3Notes.js";
import { systems3QuizItems } from "./systemsModule3Quiz.js";

function choiceQuestion(id, pages, prompt, options, explanation, diagramKey, quizItem) {
  return {
    id,
    prompt,
    options,
    correctIndex: 0,
    explanation,
    learningNotes: [["Course reference", `${quizItem ? `Quiz item ${quizItem} · ` : ""}Test 3 PDF pp. ${pages}`]],
    ...(diagramKey && { diagram: systemsModule3Diagrams[diagramKey] }),
  };
}

export const systemsModule3Easy = systems3QuizItems.map(([item, pages, prompt, options, explanation, diagramKey]) =>
  choiceQuestion(`systems3-easy-${item}`, pages, prompt, options, explanation, diagramKey, item.split("-")[0])
);

export const systemsModule3Medium = systems3AppliedItems.map(([id, pages, prompt, options, explanation, , diagramKey]) =>
  choiceQuestion(`systems3-medium-${id}`, pages, prompt, options, explanation, diagramKey)
);

export const systemsModule3Hard = systems3AppliedItems.map(([id, pages, , , explanation, [prompt, answer, ...equivalents]]) => ({
  id: `systems3-hard-${id}`,
  prompt,
  answer,
  acceptedAnswers: [answer, ...equivalents],
  explanation,
  learningNotes: [["Course reference", `Test 3 PDF pp. ${pages}`]],
}));

export const systemsModule3Families = [
  {
    difficulty: "easy",
    title: "Quiz Review",
    description: "The supplied quiz, with matching rows and diagram identifications expanded.",
    kind: "choice",
    questions: systemsModule3Easy,
    partStarts: ["systems3-easy-22", "systems3-easy-34-exposure"],
  },
  {
    difficulty: "medium",
    title: "Applied Notes Practice",
    description: "Practice tube and hose selection, chart reading and hydraulic component roles.",
    kind: "choice",
    questions: systemsModule3Medium,
    partStarts: ["systems3-medium-accumulator"],
  },
  {
    difficulty: "hard",
    title: "One-Word Recall",
    description: "Recall fitting features, components and their functions with typed answers.",
    kind: "typed",
    questions: systemsModule3Hard,
    partStarts: ["systems3-hard-accumulator"],
  },
];

let choiceNumber = 0;
export const systemsModule3Parts = systemsModule3Families.flatMap(family => {
  // Keep the published test routes and their surviving question groupings.
  const starts = [0, ...family.partStarts.map(id => family.questions.findIndex(question => question.id === id)), family.questions.length];
  return starts.slice(0, -1).map((start, index) => {
    const number = index + 1;
    const suffix = family.kind === "typed" ? `one-word-${number}` : `practice-${++choiceNumber}`;
    const path = `${systemsModule3Path}/${suffix}`;
    return {
      slug: `systems-module3-${family.difficulty}-${number}`,
      course: "Systems",
      courseSlug: "systems",
      basePath: systemsModule3Path,
      title: `Module 3 · ${family.title} · Part ${number}`,
      path,
      storageId: path,
      kind: family.kind,
      difficulty: family.difficulty,
      questions: family.questions.slice(start, starts[index + 1]),
      number,
    };
  });
});
