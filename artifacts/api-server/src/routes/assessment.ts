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

router.get("/assessment/:sessionId", async (req, res): Promise<void> => {
  const raw = Array.isArray(req.params.sessionId) ? req.params.sessionId[0] : req.params.sessionId;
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
