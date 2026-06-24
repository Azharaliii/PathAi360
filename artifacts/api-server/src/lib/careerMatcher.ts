import type { TraitKey, MbtiKey } from "./questions";
import { QUESTIONS } from "./questions";

export interface TraitScores {
  analytical: number;
  technical: number;
  social: number;
  creative: number;
  business: number;
  scientific: number;
}

export interface MbtiScores {
  E: number; I: number;
  S: number; N: number;
  T: number; F: number;
  J: number; P: number;
}

export interface AnswerInput {
  questionId: string;
  optionId: string;
}

interface CareerProfile {
  career: string;
  category: string;
  weights: TraitScores;
  salaryRange: string;
  description: string;
  universities: string[];
}

const CAREERS: CareerProfile[] = [
  {
    career: "AI / Machine Learning Engineer",
    category: "Technology",
    weights: { analytical: 4, technical: 5, social: 1, creative: 2, business: 1, scientific: 3 },
    salaryRange: "PKR 150,000 – 500,000/month",
    description: "Design and build intelligent systems, from predictive models to large language models. Pakistan's fastest growing tech role.",
    universities: ["NUST", "FAST-NUCES", "LUMS", "ITU Lahore"],
  },
  {
    career: "Software Engineer",
    category: "Technology",
    weights: { analytical: 3, technical: 5, social: 1, creative: 2, business: 1, scientific: 1 },
    salaryRange: "PKR 100,000 – 400,000/month",
    description: "Build the products that power Pakistan's digital economy. High demand locally and globally with strong remote opportunities.",
    universities: ["NUST", "FAST-NUCES", "COMSATS", "UET Lahore"],
  },
  {
    career: "Cybersecurity Analyst",
    category: "Technology",
    weights: { analytical: 4, technical: 4, social: 1, creative: 2, business: 1, scientific: 2 },
    salaryRange: "PKR 120,000 – 350,000/month",
    description: "Protect digital infrastructure from threats. Critical role as Pakistan's financial and government systems digitise rapidly.",
    universities: ["NUST", "FAST-NUCES", "Air University", "COMSATS"],
  },
  {
    career: "Data Scientist",
    category: "Technology",
    weights: { analytical: 5, technical: 4, social: 1, creative: 2, business: 2, scientific: 3 },
    salaryRange: "PKR 130,000 – 450,000/month",
    description: "Extract insights from complex datasets to drive decisions. In demand across banking, telecom, and e-commerce sectors.",
    universities: ["LUMS", "NUST", "IBA Karachi", "ITU Lahore"],
  },
  {
    career: "Investment Banker",
    category: "Finance",
    weights: { analytical: 4, technical: 2, social: 3, creative: 1, business: 5, scientific: 1 },
    salaryRange: "PKR 200,000 – 700,000/month",
    description: "Advise corporations on mergers, acquisitions, and capital markets. Elite entry into Pakistan's financial sector.",
    universities: ["IBA Karachi", "LUMS", "SZABIST", "CBM Karachi"],
  },
  {
    career: "Management Consultant",
    category: "Business",
    weights: { analytical: 4, technical: 2, social: 4, creative: 2, business: 5, scientific: 1 },
    salaryRange: "PKR 180,000 – 600,000/month",
    description: "Help organisations solve their toughest problems. McKinsey, BCG, and Deloitte all recruit from Pakistan's top business schools.",
    universities: ["IBA Karachi", "LUMS", "NUST Business School"],
  },
  {
    career: "Entrepreneur / Startup Founder",
    category: "Business",
    weights: { analytical: 3, technical: 2, social: 3, creative: 4, business: 5, scientific: 1 },
    salaryRange: "Variable — PKR 0 to unlimited",
    description: "Build your own venture in Pakistan's booming startup ecosystem. Karachi, Lahore, and Islamabad are all growing tech hubs.",
    universities: ["LUMS", "IBA Karachi", "NUST", "any university with entrepreneurship support"],
  },
  {
    career: "MBBS Doctor",
    category: "Healthcare",
    weights: { analytical: 3, technical: 2, social: 4, creative: 1, business: 1, scientific: 5 },
    salaryRange: "PKR 100,000 – 800,000/month (specialist)",
    description: "One of Pakistan's most respected professions. High social impact with strong earning potential post-specialisation.",
    universities: ["Aga Khan University", "SZMC Islamabad", "NUMS", "King Edward Medical University"],
  },
  {
    career: "Biomedical Engineer",
    category: "Healthcare",
    weights: { analytical: 4, technical: 4, social: 2, creative: 2, business: 1, scientific: 5 },
    salaryRange: "PKR 80,000 – 250,000/month",
    description: "Design medical devices and healthcare technologies. A growing field as Pakistan invests in its healthcare infrastructure.",
    universities: ["NUST", "PIEAS", "Bahria University", "NED University"],
  },
  {
    career: "Environmental Engineer",
    category: "Engineering",
    weights: { analytical: 3, technical: 3, social: 2, creative: 2, business: 1, scientific: 4 },
    salaryRange: "PKR 80,000 – 220,000/month",
    description: "Tackle Pakistan's environmental challenges — clean water, air quality, and climate adaptation. Growing international demand.",
    universities: ["NUST", "UET Lahore", "NED University", "MUET"],
  },
  {
    career: "Civil / Structural Engineer",
    category: "Engineering",
    weights: { analytical: 3, technical: 4, social: 1, creative: 3, business: 2, scientific: 2 },
    salaryRange: "PKR 70,000 – 300,000/month",
    description: "Design Pakistan's infrastructure — roads, bridges, dams, and smart cities. Steady demand across public and private sectors.",
    universities: ["UET Lahore", "NED University", "NUST", "MUET"],
  },
  {
    career: "UX / Product Designer",
    category: "Creative Technology",
    weights: { analytical: 2, technical: 2, social: 3, creative: 5, business: 2, scientific: 1 },
    salaryRange: "PKR 80,000 – 300,000/month",
    description: "Design the digital products that millions of Pakistanis use daily. High remote-work potential with global clients.",
    universities: ["LUMS", "Indus Valley School", "NCA", "FAST-NUCES"],
  },
  {
    career: "Policy Advisor / Public Sector Leader",
    category: "Public Service",
    weights: { analytical: 3, technical: 1, social: 5, creative: 2, business: 2, scientific: 2 },
    salaryRange: "PKR 80,000 – 250,000/month + benefits",
    description: "Shape Pakistan's laws, economic policies, and public institutions. Highly competitive but deeply impactful career path.",
    universities: ["LUMS", "Quaid-i-Azam University", "NUST", "University of Karachi"],
  },
  {
    career: "Research Scientist",
    category: "Academia & Research",
    weights: { analytical: 5, technical: 3, social: 1, creative: 3, business: 1, scientific: 5 },
    salaryRange: "PKR 80,000 – 200,000/month (+ grants)",
    description: "Advance human knowledge at Pakistan's universities or international research institutions. HEC scholarships fund PhDs abroad.",
    universities: ["LUMS", "NUST", "PIEAS", "Quaid-i-Azam University"],
  },
  {
    career: "Chartered Accountant (CA)",
    category: "Finance",
    weights: { analytical: 4, technical: 2, social: 2, creative: 1, business: 4, scientific: 1 },
    salaryRange: "PKR 120,000 – 500,000/month",
    description: "ICAP's CA qualification is Pakistan's most respected finance credential. Audit, tax, and corporate finance pathways.",
    universities: ["IBA Karachi", "LUMS", "SZABIST", "any ICAP-affiliated institution"],
  },
];

function normalize(scores: TraitScores): TraitScores {
  const max = Math.max(...Object.values(scores));
  if (max === 0) return scores;
  return Object.fromEntries(
    Object.entries(scores).map(([k, v]) => [k, Math.round((v / max) * 100)])
  ) as TraitScores;
}

function computeMatch(userTraits: TraitScores, career: CareerProfile): number {
  const traitKeys: TraitKey[] = ["analytical", "technical", "social", "creative", "business", "scientific"];
  const careerMax = Math.max(...Object.values(career.weights));

  let score = 0;
  let maxPossible = 0;

  for (const key of traitKeys) {
    const userScore = userTraits[key] ?? 0;
    const careerWeight = career.weights[key] ?? 0;
    const normalizedCareer = careerWeight / careerMax;
    score += userScore * normalizedCareer;
    maxPossible += 100 * normalizedCareer;
  }

  return Math.round((score / maxPossible) * 100);
}

function getMbtiType(mbti: MbtiScores): { type: string; label: string } {
  const EI = mbti.E >= mbti.I ? "E" : "I";
  const SN = mbti.S >= mbti.N ? "S" : "N";
  const TF = mbti.T >= mbti.F ? "T" : "F";
  const JP = mbti.J >= mbti.P ? "J" : "P";
  const type = EI + SN + TF + JP;

  const labels: Record<string, string> = {
    INTJ: "The Architect",   INTP: "The Thinker",    ENTJ: "The Commander",  ENTP: "The Debater",
    INFJ: "The Advocate",    INFP: "The Mediator",   ENFJ: "The Protagonist", ENFP: "The Campaigner",
    ISTJ: "The Inspector",   ISFJ: "The Defender",   ESTJ: "The Executive",  ESFJ: "The Consul",
    ISTP: "The Virtuoso",    ISFP: "The Adventurer", ESTP: "The Entrepreneur", ESFP: "The Entertainer",
  };

  return { type, label: labels[type] ?? "The Explorer" };
}

export interface MbtiDimension {
  eScore: number;
  iScore: number;
  sScore: number;
  nScore: number;
  tScore: number;
  fScore: number;
  jScore: number;
  pScore: number;
}

export interface AssessmentResult {
  sessionId: string;
  personalityType: string;
  personalityLabel: string;
  mbtiScores: MbtiDimension;
  radarProfile: TraitScores;
  careerMatches: Array<{
    rank: number;
    career: string;
    category: string;
    matchScore: number;
    matchLabel: string;
    salaryRange: string;
    description: string;
    universities: string[];
  }>;
  completedAt: string;
}

export function computeResults(sessionId: string, answers: AnswerInput[]): AssessmentResult {
  const traits: TraitScores = { analytical: 0, technical: 0, social: 0, creative: 0, business: 0, scientific: 0 };
  const mbti: MbtiScores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  for (const answer of answers) {
    const question = QUESTIONS.find((q) => q.id === answer.questionId);
    if (!question) continue;
    const option = question.options.find((o) => o.id === answer.optionId);
    if (!option) continue;

    for (const [key, value] of Object.entries(option.scores)) {
      if (key in traits) {
        traits[key as TraitKey] += value;
      } else if (key in mbti) {
        mbti[key as MbtiKey] += value;
      }
    }
  }

  const normalized = normalize(traits);
  const { type, label } = getMbtiType(mbti);

  const scoredCareers = CAREERS.map((c, idx) => ({
    rank: idx,
    career: c.career,
    category: c.category,
    matchScore: computeMatch(normalized, c),
    matchLabel: "",
    salaryRange: c.salaryRange,
    description: c.description,
    universities: c.universities,
  }));

  scoredCareers.sort((a, b) => b.matchScore - a.matchScore);

  const ranked = scoredCareers.slice(0, 8).map((c, i) => ({
    ...c,
    rank: i + 1,
    matchLabel: c.matchScore >= 85 ? "Excellent Match" : c.matchScore >= 70 ? "Strong Match" : c.matchScore >= 55 ? "Good Match" : "Possible Match",
  }));

  const totalEI = mbti.E + mbti.I || 1;
  const totalSN = mbti.S + mbti.N || 1;
  const totalTF = mbti.T + mbti.F || 1;
  const totalJP = mbti.J + mbti.P || 1;

  return {
    sessionId,
    personalityType: type,
    personalityLabel: label,
    mbtiScores: {
      eScore: Math.round((mbti.E / totalEI) * 100),
      iScore: Math.round((mbti.I / totalEI) * 100),
      sScore: Math.round((mbti.S / totalSN) * 100),
      nScore: Math.round((mbti.N / totalSN) * 100),
      tScore: Math.round((mbti.T / totalTF) * 100),
      fScore: Math.round((mbti.F / totalTF) * 100),
      jScore: Math.round((mbti.J / totalJP) * 100),
      pScore: Math.round((mbti.P / totalJP) * 100),
    },
    radarProfile: normalized,
    careerMatches: ranked,
    completedAt: new Date().toISOString(),
  };
}
