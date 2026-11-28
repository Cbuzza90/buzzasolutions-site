import { aerodynamicsModule3Easy } from "./aerodynamicsModule3Quiz.js";
import { mediumItems } from "./aerodynamicsModule3Medium.js";
import { aerodynamicsModule3Hard } from "./aerodynamicsModule3Recall.js";
import { aerodynamicsModule3Diagrams, aerodynamicsModule3Path } from "./aerodynamicsModule3Notes.js";
import { splitQuestionBank } from "./aerodynamicsTestParts.js";

export const aerodynamicsModule3Medium = mediumItems.map(([id, pages, prompt, options, explanation, diagramKey]) => ({
  id: `aero3-medium-${id}`,
  prompt,
  options,
  correctIndex: 0,
  explanation,
  learningNotes: [["Course reference", `Module 3 PDF pp. ${pages}`]],
  ...(diagramKey && { diagram: aerodynamicsModule3Diagrams[diagramKey] }),
}));

export const aerodynamicsModule3Families = [
  { id: "review", title: "Quiz Review", difficulty: "easy", kind: "choice", suffix: "practice-1", questions: aerodynamicsModule3Easy },
  { id: "choice", title: "Applied Notes Practice", difficulty: "medium", kind: "choice", suffix: "practice-2", questions: aerodynamicsModule3Medium },
  { id: "word", title: "One-Word Recall", difficulty: "hard", kind: "typed", suffix: "one-word-1", questions: aerodynamicsModule3Hard },
].map(family => {
  const path = `${aerodynamicsModule3Path}/${family.suffix}`;
  const groups = splitQuestionBank(family.questions);
  return {
    ...family,
    path,
    parts: groups.map((questions, index) => {
      const number = index + 1;
      const partPath = `${path}/part-${number}`;
      return {
        slug: `aerodynamics-module-3-${family.id}-part-${number}`,
        familyId: family.id,
        course: "Aerodynamics",
        courseSlug: "aerodynamics",
        title: `Module 3 · ${family.title} · Part ${number}`,
        kind: family.kind,
        basePath: aerodynamicsModule3Path,
        path: partPath,
        storageId: partPath,
        questions,
        number,
        totalParts: groups.length,
      };
    }),
  };
});

export const aerodynamicsModule3Parts = aerodynamicsModule3Families.flatMap(family => family.parts);
