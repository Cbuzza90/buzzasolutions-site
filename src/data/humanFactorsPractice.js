import safety1 from "./safety-module1-test1.json" with { type: "json" };
import safety2 from "./safety-module1-test2.json" with { type: "json" };
import safety3 from "./safety-module1-recall.json" with { type: "json" };
import { humanFactorsHealthQuestions, humanFactorsHealthRefresher } from "./humanFactorsHealth.js";

// Reuse the supplied Safety review/key questions, keeping their verified answers.
// Explicit topic selection excludes shop safety, PPE and fire questions.
const targets = new Set([
  "anthropometry", "cognitive-science", "organizational-psychology",
  "complacency-identification", "pear-people", "heinrich-first-domino",
  "distraction-identification", "pressure-identification", "pear-environment", "fishbone-evidence",
  "human-computer-discipline", "human-factors-benefits", "fatigue-identification",
  "stress-definition", "latent-failure", "communication-identification",
  "teamwork-identification", "assertiveness-identification", "pear-actions", "distraction-recovery",
  "slide-human-factors-percentage", "human-error-risk", "safety-engineering",
  "awareness-identification", "active-error", "fishbone-name",
  "knowledge-identification", "resources-identification", "norms-identification",
  "pear-resources", "swiss-cheese-alignment", "safe-assertive-response",
]);

const reviewQuestions = [safety1, safety2, safety3].flatMap((bank, index) =>
  bank.filter(question => targets.has(question.learningTarget)).map(question => ({
    ...question,
    id: `hf-${question.learningTarget}`,
    source: { bank: index + 1, questionId: question.id },
  }))
);
export const humanFactorsQuestions = [...reviewQuestions, ...humanFactorsHealthQuestions];

export const humanFactorsRefresherTitle = "Human Factors Refresher";

// Short scenarios grounded in the Health & Safety Human Factors study guide.
const refresherItems = [
  ["pear-people", "PEAR", "A supervisor checks whether a technician has enough experience to do an unfamiliar inspection. Which PEAR category is the supervisor considering?",
    ["People", "Environment", "Actions", "Resources"],
    "People covers the characteristics of the person doing the job, including experience and ability. The inspection itself belongs under Actions."],
  ["pear-environment", "PEAR", "Glare from a hangar light makes an inspection area hard to see. Which PEAR category covers the glare?",
    ["Environment", "Resources", "People", "Actions"],
    "Environment includes conditions in the work area, such as lighting, noise and temperature. In this case the workspace lighting is affecting visibility."],
  ["pear-actions", "PEAR", "A team lists the steps for an inspection and checks their order. Which PEAR category are they examining?",
    ["Actions", "People", "Resources", "Environment"],
    "Actions covers the tasks and steps that make up the job. People covers who carries them out, and Resources covers what they need to complete them."],
  ["pear-resources", "PEAR", "Before starting, a technician confirms that the current manual and approved tools are available. Which PEAR category does this check address?",
    ["Resources", "Actions", "Environment", "People"],
    "Resources includes the information, tools and support needed for a task. Confirming availability checks whether the technician has what the procedure requires."],
  ["communication", "Dirty Dozen", "At shift change, the outgoing technician forgets to tell the next shift that an inspection is still open. What is the most direct factor?",
    ["Lack of communication", "Lack of teamwork", "Lack of knowledge", "Lack of resources"],
    "The critical work status was never passed on. A clear handover identifies the unfinished work so the next shift knows where to resume."],
  ["complacency", "Dirty Dozen", "A technician has done the same inspection for years and pays less attention because it has always looked fine. What is the most direct factor?",
    ["Complacency", "Fatigue", "Distraction", "Pressure"],
    "Repeated success can lower vigilance. The clue here is confidence from familiarity with the job, which makes it easier to overlook a new defect."],
  ["knowledge", "Dirty Dozen", "The current manual is available, but the technician has never been trained to interpret the results of its test. What is the most direct factor?",
    ["Lack of knowledge", "Lack of resources", "Lack of assertiveness", "Lack of communication"],
    "The technician has the reference but lacks the understanding needed to apply it. Training or help from someone qualified addresses that gap."],
  ["distraction", "Dirty Dozen", "A technician loses their place in an inspection when interrupted by a phone call. What should they do before resuming?",
    ["Verify the last step actually completed", "Start at the step they remember planning to do", "Resume at the step that usually takes longest", "Go straight to the final check"],
    "An interruption draws attention away from the task. Verifying the last completed step prevents the technician from assuming a partially finished step is done."],
  ["teamwork", "Dirty Dozen", "Two technicians receive the work instructions, but neither coordinates who will verify the final step. Which factor most directly describes the gap?",
    ["Lack of teamwork", "Lack of knowledge", "Lack of resources", "Lack of assertiveness"],
    "Teamwork includes coordinating roles and responsibilities. The gap is ownership of the final check, even though both people received the instructions."],
  ["fatigue", "Dirty Dozen", "After very little sleep, a technician takes longer to interpret instructions and reacts more slowly than usual. What factor best explains the change?",
    ["Fatigue", "Norms", "Complacency", "Pressure"],
    "Fatigue can impair thinking, coordination and reaction time. The clue is reduced alertness after too little sleep."],
  ["resources", "Dirty Dozen", "A trained technician understands the procedure, but the approved test equipment is unavailable. What is the most direct factor?",
    ["Lack of resources", "Lack of knowledge", "Lack of awareness", "Lack of teamwork"],
    "The limiting factor is unavailable equipment. The technician's training does not replace a tool the procedure requires."],
  ["pressure", "Dirty Dozen", "A release deadline makes a technician feel they have to rush through a required check. Which factor is the deadline creating?",
    ["Pressure", "Stress", "Complacency", "Norms"],
    "Pressure is the demand to finish quickly. Stress describes the strain that a demand like this can produce."],
  ["assertiveness", "Dirty Dozen", "A technician notices an incomplete check but hesitates to raise it with a senior coworker. Which factor most directly describes the hesitation?",
    ["Lack of assertiveness", "Lack of awareness", "Lack of knowledge", "Lack of resources"],
    "The technician recognizes the issue but does not voice it. An assertive response states the specific concern and seeks a safe resolution."],
  ["stress", "Dirty Dozen", "Which Dirty Dozen term describes the physical or psychological strain a technician experiences in response to demands?",
    ["Stress", "Pressure", "Distraction", "Fatigue"],
    "Stress is the strain a person experiences. Pressure is a demand, such as a deadline, that can contribute to that strain."],
  ["awareness", "Dirty Dozen", "A technician knows how to reposition a stand but fails to anticipate that its new position blocks another person's exit route. Which factor best fits?",
    ["Lack of awareness", "Lack of knowledge", "Lack of resources", "Lack of assertiveness"],
    "Awareness includes seeing how an action affects the wider work area. The technician knows the task but misses a consequence."],
  ["norms", "Dirty Dozen", "A crew routinely skips a documented check because the shortcut has become accepted on that shift. What is the strongest clue to the factor involved?",
    ["The shortcut is an accepted group norm", "An individual is tired after a long shift", "A deadline creates short-term pressure", "An interruption breaks concentration"],
    "Norms are unofficial practices a group comes to accept. Repeating a shortcut across a crew does not make it part of the approved procedure."],
  ["active-error", "Error models & cause analysis", "During an inspection, a technician marks the wrong item as complete. In the course's error models, how is the technician's action classified?",
    ["Active error", "Latent failure", "Defence", "Organizational norm"],
    "The error occurs while the technician is doing the work. A latent failure would be an existing weakness in the system that makes such an error more likely or harder to catch."],
  ["latent-failure", "Error models & cause analysis", "A checklist has contained two hard-to-distinguish labels for months before someone checks the wrong item. How is the existing checklist weakness classified?",
    ["Latent failure", "Active error", "Effective defence", "Shift handover"],
    "The confusing checklist existed before the event. It is a latent weakness that can contribute to an active error at the point of work."],
  ["swiss-cheese", "Error models & cause analysis", "An incomplete entry passes an initial check and a second review because each check misses it. Which model explains how weaknesses in separate defences can line up?",
    ["Swiss Cheese model", "Fishbone diagram", "PEAR model", "Heinrich's original domino model"],
    "The Swiss Cheese model treats each check as a defence with possible gaps. An error can pass through when the gaps line up across the defences."],
  ["fishbone", "Error models & cause analysis", "An investigator places 'unclear handover' on a branch of a Fishbone (Ishikawa) diagram. What does that branch represent?",
    ["A possible cause to investigate", "A cause already proven by evidence", "A barrier that successfully stopped the event", "The chronological order of events"],
    "A Fishbone diagram groups candidate causes so investigators can check them against evidence. Listing a cause does not establish that it occurred."],
  ["heinrich", "Error models & cause analysis", "Which factor do the course notes put first in Heinrich's original domino example?",
    ["The person's social environment", "The unsafe act or condition", "The accident itself", "The resulting injury"],
    "In the example taught, the person's social environment comes first in the chain. The accident and injury appear later in the model."],
  ["anthropometry", "Human factors disciplines", "A designer compares technicians' reach and body dimensions to improve access through an inspection opening. Which discipline applies most directly?",
    ["Anthropometry", "Cognitive science", "Organizational psychology", "Computer science"],
    "Anthropometry examines human dimensions and physical abilities. Reach and body size help determine whether technicians can reach and work through the opening."],
];

const originalRefresherQuestions = refresherItems.map(([topic, source, prompt, options, explanation]) => ({
  id: `hf-refresher-${topic}`,
  prompt,
  options,
  correctIndex: 0,
  explanation,
  learningNotes: [["Study guide topic", source]],
}));
export const humanFactorsRefresherQuestions = [...originalRefresherQuestions, ...humanFactorsHealthRefresher];
