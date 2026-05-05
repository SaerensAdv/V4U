import { pgTable, text, serial, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const bevestigingenTable = pgTable("bevestigingen", {
  id: serial("id").primaryKey(),
  naam: text("naam"),
  functie: text("functie"),
  email: text("email"),
  filledQuestions: text("filled_questions").notNull().default("0"),
  totalQuestions: text("total_questions").notNull().default("0"),
  answers: jsonb("answers").notNull(),
  submittedAt: timestamp("submitted_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertBevestigingSchema = createInsertSchema(bevestigingenTable).omit({
  id: true,
  submittedAt: true,
});
export type InsertBevestiging = z.infer<typeof insertBevestigingSchema>;
export type Bevestiging = typeof bevestigingenTable.$inferSelect;
