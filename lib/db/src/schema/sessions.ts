import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const assessmentSessionsTable = pgTable("assessment_sessions", {
  id: text("id").primaryKey(),
  resultJson: text("result_json").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertSessionSchema = createInsertSchema(assessmentSessionsTable);
export type InsertSession = z.infer<typeof insertSessionSchema>;
export type AssessmentSession = typeof assessmentSessionsTable.$inferSelect;
