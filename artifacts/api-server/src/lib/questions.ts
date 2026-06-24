export interface QuestionOption {
  id: string;
  text: string;
  scores: Partial<Record<TraitKey | MbtiKey, number>>;
}

export interface Question {
  id: string;
  text: string;
  category: string;
  options: QuestionOption[];
}

export type TraitKey = "analytical" | "technical" | "social" | "creative" | "business" | "scientific";
export type MbtiKey = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    category: "Personality",
    text: "How do you prefer to recharge and spend your free time?",
    options: [
      { id: "q1a", text: "Going out with friends or attending social events", scores: { E: 2, social: 1 } },
      { id: "q1b", text: "Reading, coding, or working on solo projects", scores: { I: 2, analytical: 1 } },
      { id: "q1c", text: "A mix — some social time, then quiet reflection", scores: { E: 1, I: 1 } },
      { id: "q1d", text: "Creative pursuits like art, music, or writing", scores: { I: 1, creative: 2 } },
    ],
  },
  {
    id: "q2",
    category: "Personality",
    text: "When making an important decision, what weighs more heavily?",
    options: [
      { id: "q2a", text: "Logic, data, and objective analysis", scores: { T: 2, analytical: 1 } },
      { id: "q2b", text: "How it will affect the people around you", scores: { F: 2, social: 1 } },
      { id: "q2c", text: "Whether it aligns with your long-term goals", scores: { J: 1, business: 1 } },
      { id: "q2d", text: "Your values and what feels right intuitively", scores: { F: 1, N: 1 } },
    ],
  },
  {
    id: "q3",
    category: "Personality",
    text: "In a group project, you naturally take the role of:",
    options: [
      { id: "q3a", text: "Leader — directing, organising, and motivating the team", scores: { E: 2, social: 1, business: 1 } },
      { id: "q3b", text: "Analyst — researching, finding insights, and solving problems", scores: { I: 1, analytical: 2 } },
      { id: "q3c", text: "Creator — designing, writing, and coming up with ideas", scores: { creative: 2, N: 1 } },
      { id: "q3d", text: "Implementer — building, coding, or making things work", scores: { technical: 2, S: 1 } },
    ],
  },
  {
    id: "q4",
    category: "Aptitude",
    text: "Which type of school subject did you find most engaging?",
    options: [
      { id: "q4a", text: "Mathematics and Statistics", scores: { analytical: 2, technical: 1, scientific: 1 } },
      { id: "q4b", text: "Physics, Chemistry, or Biology", scores: { scientific: 3, analytical: 1 } },
      { id: "q4c", text: "Computer Science or IT", scores: { technical: 3, analytical: 1 } },
      { id: "q4d", text: "Economics, Business Studies, or Accounts", scores: { business: 3, analytical: 1 } },
    ],
  },
  {
    id: "q5",
    category: "Aptitude",
    text: "Which skill feels most natural to you?",
    options: [
      { id: "q5a", text: "Explaining complex ideas to others clearly", scores: { social: 2, creative: 1 } },
      { id: "q5b", text: "Diagnosing why something is not working", scores: { analytical: 2, technical: 1 } },
      { id: "q5c", text: "Negotiating, persuading, and building relationships", scores: { business: 2, social: 2 } },
      { id: "q5d", text: "Designing systems and building structured solutions", scores: { technical: 2, analytical: 1 } },
    ],
  },
  {
    id: "q6",
    category: "Interests",
    text: "Which of these activities sounds most exciting to you?",
    options: [
      { id: "q6a", text: "Building an AI product that millions of people use", scores: { technical: 2, business: 1 } },
      { id: "q6b", text: "Doing groundbreaking research that changes medical treatment", scores: { scientific: 3, analytical: 1 } },
      { id: "q6c", text: "Founding a startup and taking it from zero to scale", scores: { business: 3, E: 1 } },
      { id: "q6d", text: "Designing an iconic building or city of the future", scores: { creative: 2, technical: 1 } },
    ],
  },
  {
    id: "q7",
    category: "Interests",
    text: "Which industry sounds most appealing as a long-term career?",
    options: [
      { id: "q7a", text: "Technology — AI, software, cybersecurity, or fintech", scores: { technical: 2, analytical: 1 } },
      { id: "q7b", text: "Healthcare — medicine, biomedical engineering, or pharma", scores: { scientific: 2, social: 1 } },
      { id: "q7c", text: "Finance — banking, investment, or private equity", scores: { business: 2, analytical: 2 } },
      { id: "q7d", text: "Engineering — civil, mechanical, or environmental", scores: { technical: 1, scientific: 1, analytical: 1 } },
    ],
  },
  {
    id: "q8",
    category: "Interests",
    text: "What kind of impact do you want your work to have?",
    options: [
      { id: "q8a", text: "Advance human knowledge through research and discovery", scores: { scientific: 2, analytical: 1 } },
      { id: "q8b", text: "Build wealth and create economic opportunities", scores: { business: 3 } },
      { id: "q8c", text: "Directly improve people's health or wellbeing", scores: { social: 2, scientific: 1 } },
      { id: "q8d", text: "Create technology that shapes how we live and work", scores: { technical: 2, creative: 1 } },
    ],
  },
  {
    id: "q9",
    category: "Work Style",
    text: "What kind of work environment suits you best?",
    options: [
      { id: "q9a", text: "A fast-paced startup where I wear many hats", scores: { business: 1, E: 1, P: 1 } },
      { id: "q9b", text: "A research lab or university where I can go deep", scores: { scientific: 2, I: 1 } },
      { id: "q9c", text: "A large organisation with structure and clear career paths", scores: { J: 1, S: 1, business: 1 } },
      { id: "q9d", text: "A creative studio or design agency", scores: { creative: 2, I: 1 } },
    ],
  },
  {
    id: "q10",
    category: "Work Style",
    text: "In ten years, you picture yourself:",
    options: [
      { id: "q10a", text: "Running my own company or leading a large team", scores: { business: 2, E: 2 } },
      { id: "q10b", text: "As a leading expert or researcher in my field", scores: { scientific: 2, I: 1 } },
      { id: "q10c", text: "Building or shipping groundbreaking products", scores: { technical: 2, creative: 1 } },
      { id: "q10d", text: "Making a difference in communities or public policy", scores: { social: 2, F: 1 } },
    ],
  },
  {
    id: "q11",
    category: "Values",
    text: "Which of these matters most when choosing a career?",
    options: [
      { id: "q11a", text: "High salary and financial security", scores: { business: 2, S: 1 } },
      { id: "q11b", text: "Intellectual challenge and continuous learning", scores: { analytical: 2, N: 1 } },
      { id: "q11c", text: "Making a meaningful social impact", scores: { social: 2, F: 1 } },
      { id: "q11d", text: "Creative freedom and self-expression", scores: { creative: 2, P: 1 } },
    ],
  },
  {
    id: "q12",
    category: "Values",
    text: "Pakistan's tech and business landscape is growing rapidly. Where do you see yourself contributing?",
    options: [
      { id: "q12a", text: "Building Pakistan's next unicorn startup", scores: { business: 3, E: 1 } },
      { id: "q12b", text: "Advancing STEM education and scientific research in Pakistan", scores: { scientific: 2, social: 1 } },
      { id: "q12c", text: "Developing Pakistan's digital infrastructure and AI capabilities", scores: { technical: 3 } },
      { id: "q12d", text: "Reforming healthcare, law, or public policy for Pakistan", scores: { social: 3, F: 1 } },
    ],
  },
];
