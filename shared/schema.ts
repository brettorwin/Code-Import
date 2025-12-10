import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  isPremium: boolean("is_premium").default(false).notNull(),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const controlFrameworks = pgTable("control_frameworks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  version: text("version").notNull(),
  description: text("description"),
});

export const insertFrameworkSchema = createInsertSchema(controlFrameworks).omit({ id: true });
export type InsertFramework = z.infer<typeof insertFrameworkSchema>;
export type ControlFramework = typeof controlFrameworks.$inferSelect;

export const controlCategories = pgTable("control_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  frameworkId: varchar("framework_id").notNull().references(() => controlFrameworks.id),
  controlId: text("control_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  orderIndex: integer("order_index").default(0).notNull(),
});

export const insertCategorySchema = createInsertSchema(controlCategories).omit({ id: true });
export type InsertCategory = z.infer<typeof insertCategorySchema>;
export type ControlCategory = typeof controlCategories.$inferSelect;

export const questions = pgTable("questions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  categoryId: varchar("category_id").notNull().references(() => controlCategories.id),
  controlId: text("control_id"),
  text: text("text").notNull(),
  helpText: text("help_text"),
  type: text("type").notNull().default("single"),
  options: jsonb("options").notNull().$type<QuestionOption[]>(),
  orderIndex: integer("order_index").default(0).notNull(),
});

export interface QuestionOption {
  id: string;
  label: string;
  score: number;
}

export const insertQuestionSchema = createInsertSchema(questions).omit({ id: true });
export type InsertQuestion = z.infer<typeof insertQuestionSchema>;
export type Question = typeof questions.$inferSelect;

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  frameworkId: varchar("framework_id").notNull().references(() => controlFrameworks.id),
  status: text("status").notNull().default("draft"),
  overallScore: integer("overall_score"),
  riskLevel: text("risk_level"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessments.$inferSelect;

export const assessmentResponses = pgTable("assessment_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  assessmentId: varchar("assessment_id").notNull().references(() => assessments.id),
  questionId: varchar("question_id").notNull().references(() => questions.id),
  selectedOptions: jsonb("selected_options").notNull().$type<string[]>(),
  score: integer("score"),
});

export const insertResponseSchema = createInsertSchema(assessmentResponses).omit({ id: true });
export type InsertResponse = z.infer<typeof insertResponseSchema>;
export type AssessmentResponse = typeof assessmentResponses.$inferSelect;

export const usersRelations = relations(users, ({ many }) => ({
  assessments: many(assessments),
}));

export const frameworksRelations = relations(controlFrameworks, ({ many }) => ({
  categories: many(controlCategories),
  assessments: many(assessments),
}));

export const categoriesRelations = relations(controlCategories, ({ one, many }) => ({
  framework: one(controlFrameworks, {
    fields: [controlCategories.frameworkId],
    references: [controlFrameworks.id],
  }),
  questions: many(questions),
}));

export const questionsRelations = relations(questions, ({ one, many }) => ({
  category: one(controlCategories, {
    fields: [questions.categoryId],
    references: [controlCategories.id],
  }),
  responses: many(assessmentResponses),
}));

export const assessmentsRelations = relations(assessments, ({ one, many }) => ({
  framework: one(controlFrameworks, {
    fields: [assessments.frameworkId],
    references: [controlFrameworks.id],
  }),
  responses: many(assessmentResponses),
}));

export const responsesRelations = relations(assessmentResponses, ({ one }) => ({
  assessment: one(assessments, {
    fields: [assessmentResponses.assessmentId],
    references: [assessments.id],
  }),
  question: one(questions, {
    fields: [assessmentResponses.questionId],
    references: [questions.id],
  }),
}));
