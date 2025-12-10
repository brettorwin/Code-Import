import {
  type User,
  type InsertUser,
  type ControlFramework,
  type InsertFramework,
  type ControlCategory,
  type InsertCategory,
  type Question,
  type InsertQuestion,
  type Assessment,
  type InsertAssessment,
  type AssessmentResponse,
  type InsertResponse,
  users,
  controlFrameworks,
  controlCategories,
  questions,
  assessments,
  assessmentResponses,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserPremium(id: string, isPremium: boolean, stripeCustomerId?: string, stripeSubscriptionId?: string): Promise<User | undefined>;

  getFrameworks(): Promise<ControlFramework[]>;
  getFramework(id: string): Promise<ControlFramework | undefined>;
  createFramework(framework: InsertFramework): Promise<ControlFramework>;

  getCategoriesByFramework(frameworkId: string): Promise<ControlCategory[]>;
  createCategory(category: InsertCategory): Promise<ControlCategory>;

  getQuestionsByCategory(categoryId: string): Promise<Question[]>;
  getQuestionsByFramework(frameworkId: string): Promise<Question[]>;
  createQuestion(question: InsertQuestion): Promise<Question>;

  getAssessments(): Promise<Assessment[]>;
  getAssessment(id: string): Promise<Assessment | undefined>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  updateAssessment(id: string, data: Partial<InsertAssessment>): Promise<Assessment | undefined>;

  getResponsesByAssessment(assessmentId: string): Promise<AssessmentResponse[]>;
  createResponse(response: InsertResponse): Promise<AssessmentResponse>;
  updateResponse(id: string, selectedOptions: string[], score: number): Promise<AssessmentResponse | undefined>;
  upsertResponse(assessmentId: string, questionId: string, selectedOptions: string[], score: number): Promise<AssessmentResponse>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserPremium(id: string, isPremium: boolean, stripeCustomerId?: string, stripeSubscriptionId?: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ isPremium, stripeCustomerId, stripeSubscriptionId })
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async getFrameworks(): Promise<ControlFramework[]> {
    return db.select().from(controlFrameworks);
  }

  async getFramework(id: string): Promise<ControlFramework | undefined> {
    const [framework] = await db.select().from(controlFrameworks).where(eq(controlFrameworks.id, id));
    return framework || undefined;
  }

  async createFramework(framework: InsertFramework): Promise<ControlFramework> {
    const [created] = await db.insert(controlFrameworks).values(framework).returning();
    return created;
  }

  async getCategoriesByFramework(frameworkId: string): Promise<ControlCategory[]> {
    return db
      .select()
      .from(controlCategories)
      .where(eq(controlCategories.frameworkId, frameworkId))
      .orderBy(controlCategories.orderIndex);
  }

  async createCategory(category: InsertCategory): Promise<ControlCategory> {
    const [created] = await db.insert(controlCategories).values(category).returning();
    return created;
  }

  async getQuestionsByCategory(categoryId: string): Promise<Question[]> {
    return db
      .select()
      .from(questions)
      .where(eq(questions.categoryId, categoryId))
      .orderBy(questions.orderIndex);
  }

  async getQuestionsByFramework(frameworkId: string): Promise<Question[]> {
    const categories = await this.getCategoriesByFramework(frameworkId);
    const allQuestions: Question[] = [];
    for (const cat of categories) {
      const catQuestions = await this.getQuestionsByCategory(cat.id);
      allQuestions.push(...catQuestions);
    }
    return allQuestions;
  }

  async createQuestion(question: InsertQuestion): Promise<Question> {
    const [created] = await db.insert(questions).values(question).returning();
    return created;
  }

  async getAssessments(): Promise<Assessment[]> {
    return db.select().from(assessments).orderBy(desc(assessments.createdAt));
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    const [assessment] = await db.select().from(assessments).where(eq(assessments.id, id));
    return assessment || undefined;
  }

  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const [created] = await db.insert(assessments).values(assessment).returning();
    return created;
  }

  async updateAssessment(id: string, data: Partial<InsertAssessment>): Promise<Assessment | undefined> {
    const [updated] = await db
      .update(assessments)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(assessments.id, id))
      .returning();
    return updated || undefined;
  }

  async getResponsesByAssessment(assessmentId: string): Promise<AssessmentResponse[]> {
    return db
      .select()
      .from(assessmentResponses)
      .where(eq(assessmentResponses.assessmentId, assessmentId));
  }

  async createResponse(response: InsertResponse): Promise<AssessmentResponse> {
    const [created] = await db.insert(assessmentResponses).values(response).returning();
    return created;
  }

  async updateResponse(id: string, selectedOptions: string[], score: number): Promise<AssessmentResponse | undefined> {
    const [updated] = await db
      .update(assessmentResponses)
      .set({ selectedOptions, score })
      .where(eq(assessmentResponses.id, id))
      .returning();
    return updated || undefined;
  }

  async upsertResponse(assessmentId: string, questionId: string, selectedOptions: string[], score: number): Promise<AssessmentResponse> {
    const existing = await db
      .select()
      .from(assessmentResponses)
      .where(
        and(
          eq(assessmentResponses.assessmentId, assessmentId),
          eq(assessmentResponses.questionId, questionId)
        )
      );

    if (existing.length > 0) {
      const [updated] = await db
        .update(assessmentResponses)
        .set({ selectedOptions: selectedOptions as string[], score })
        .where(eq(assessmentResponses.id, existing[0].id))
        .returning();
      return updated;
    }

    const [created] = await db
      .insert(assessmentResponses)
      .values({ 
        assessmentId, 
        questionId, 
        selectedOptions: selectedOptions as string[], 
        score 
      })
      .returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
