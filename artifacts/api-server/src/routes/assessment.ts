import { Router, type IRouter } from "express";
import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db, assessmentSessionsTable } from "@workspace/db";
import {
  SubmitAssessmentBody,
  GetAssessmentResultParams,
  SubmitAssessmentResponse,
  GetAssessmentResultResponse,
  GetQuestionsResponse,
} from "@workspace/api-zod";
import { QUESTIONS } from "../lib/questions";
import { computeResults } from "../lib/careerMatcher";

const router: IRouter = Router();

router.get("/questions", async (req, res): Promise<void> => {
  const questions = QUESTIONS.map((q) => ({
    id: q.id,
    text: q.text,
    category: q.category,
    options: q.options.map((o) => ({ id: o.id, text: o.text })),
  }));
  res.json(GetQuestionsResponse.parse(questions));
});

router.post("/assessment", async (req, res): Promise<void> => {
  const parsed = SubmitAssessmentBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid assessment submission");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const sessionId = randomUUID();
  const result = computeResults(sessionId, parsed.data.answers);

  await db.insert(assessmentSessionsTable).values({
    id: sessionId,
    resultJson: JSON.stringify(result),
  });

  req.log.info({ sessionId }, "Assessment submitted and stored");
  res.json(SubmitAssessmentResponse.parse(result));
});

const SAMPLE_RESULT = {
  sessionId: "sample",
  personalityType: "INTJ",
  personalityLabel: "The Architect",
  mbtiScores: { eScore: 22, iScore: 78, sScore: 30, nScore: 70, tScore: 82, fScore: 18, jScore: 74, pScore: 26 },
  radarProfile: { analytical: 95, technical: 88, social: 35, creative: 62, business: 58, scientific: 80 },
  careerMatches: [
    { rank: 1, career: "AI / Machine Learning Engineer", category: "Technology", matchScore: 92, matchLabel: "Excellent Match", salaryRange: "PKR 150,000 – 500,000/month", description: "Design and build intelligent systems, from predictive models to large language models. Pakistan's fastest growing tech role.", universities: ["NUST", "FAST-NUCES", "LUMS", "ITU Lahore"] },
    { rank: 2, career: "Data Scientist", category: "Technology", matchScore: 87, matchLabel: "Excellent Match", salaryRange: "PKR 130,000 – 450,000/month", description: "Extract insights from complex datasets to drive decisions. In demand across banking, telecom, and e-commerce sectors.", universities: ["LUMS", "NUST", "IBA Karachi", "ITU Lahore"] },
    { rank: 3, career: "Research Scientist", category: "Academia & Research", matchScore: 83, matchLabel: "Excellent Match", salaryRange: "PKR 80,000 – 200,000/month (+ grants)", description: "Advance human knowledge at Pakistan's universities or international research institutions. HEC scholarships fund PhDs abroad.", universities: ["LUMS", "NUST", "PIEAS", "Quaid-i-Azam University"] },
    { rank: 4, career: "Software Engineer", category: "Technology", matchScore: 78, matchLabel: "Strong Match", salaryRange: "PKR 100,000 – 400,000/month", description: "Build the products that power Pakistan's digital economy. High demand locally and globally with strong remote opportunities.", universities: ["NUST", "FAST-NUCES", "COMSATS", "UET Lahore"] },
    { rank: 5, career: "Cybersecurity Analyst", category: "Technology", matchScore: 74, matchLabel: "Strong Match", salaryRange: "PKR 120,000 – 350,000/month", description: "Protect digital infrastructure from threats. Critical role as Pakistan's financial and government systems digitise rapidly.", universities: ["NUST", "FAST-NUCES", "Air University", "COMSATS"] },
  ],
  completedAt: new Date().toISOString(),
};

router.get("/assessment/:sessionId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.sessionId) ? req.params.sessionId[0] : req.params.sessionId;

  if (raw === "sample") {
    res.json(GetAssessmentResultResponse.parse(SAMPLE_RESULT));
    return;
  }

  const params = GetAssessmentResultParams.safeParse({ sessionId: raw });
  if (!params.success) {
    res.status(400).json({ error: "Invalid session ID" });
    return;
  }

  const [session] = await db
    .select()
    .from(assessmentSessionsTable)
    .where(eq(assessmentSessionsTable.id, params.data.sessionId));

  if (!session) {
    res.status(404).json({ error: "Assessment result not found" });
    return;
  }

  const result = JSON.parse(session.resultJson);
  res.json(GetAssessmentResultResponse.parse(result));
});

export default router;
