import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import type { QuestionOption } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/frameworks", async (req, res) => {
    try {
      const frameworks = await storage.getFrameworks();
      res.json(frameworks);
    } catch (error) {
      console.error("Error fetching frameworks:", error);
      res.status(500).json({ error: "Failed to fetch frameworks" });
    }
  });

  app.get("/api/frameworks/:id", async (req, res) => {
    try {
      const framework = await storage.getFramework(req.params.id);
      if (!framework) {
        return res.status(404).json({ error: "Framework not found" });
      }
      res.json(framework);
    } catch (error) {
      console.error("Error fetching framework:", error);
      res.status(500).json({ error: "Failed to fetch framework" });
    }
  });

  app.get("/api/frameworks/:id/categories", async (req, res) => {
    try {
      const categories = await storage.getCategoriesByFramework(req.params.id);
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ error: "Failed to fetch categories" });
    }
  });

  app.get("/api/frameworks/:id/questions", async (req, res) => {
    try {
      const questions = await storage.getQuestionsByFramework(req.params.id);
      res.json(questions);
    } catch (error) {
      console.error("Error fetching questions:", error);
      res.status(500).json({ error: "Failed to fetch questions" });
    }
  });

  app.get("/api/assessments", async (req, res) => {
    try {
      const assessments = await storage.getAssessments();
      res.json(assessments);
    } catch (error) {
      console.error("Error fetching assessments:", error);
      res.status(500).json({ error: "Failed to fetch assessments" });
    }
  });

  app.get("/api/assessments/:id", async (req, res) => {
    try {
      const assessment = await storage.getAssessment(req.params.id);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ error: "Failed to fetch assessment" });
    }
  });

  app.post("/api/assessments", async (req, res) => {
    try {
      const schema = z.object({
        frameworkId: z.string(),
        status: z.string().optional().default("draft"),
      });
      const data = schema.parse(req.body);
      const assessment = await storage.createAssessment(data);
      res.status(201).json(assessment);
    } catch (error) {
      console.error("Error creating assessment:", error);
      res.status(500).json({ error: "Failed to create assessment" });
    }
  });

  app.patch("/api/assessments/:id", async (req, res) => {
    try {
      const schema = z.object({
        status: z.string().optional(),
        overallScore: z.number().optional(),
        riskLevel: z.string().optional(),
      });
      const data = schema.parse(req.body);
      const assessment = await storage.updateAssessment(req.params.id, data);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }
      res.json(assessment);
    } catch (error) {
      console.error("Error updating assessment:", error);
      res.status(500).json({ error: "Failed to update assessment" });
    }
  });

  app.get("/api/assessments/:id/responses", async (req, res) => {
    try {
      const responses = await storage.getResponsesByAssessment(req.params.id);
      res.json(responses);
    } catch (error) {
      console.error("Error fetching responses:", error);
      res.status(500).json({ error: "Failed to fetch responses" });
    }
  });

  app.post("/api/assessments/:id/responses", async (req, res) => {
    try {
      const schema = z.object({
        questionId: z.string(),
        selectedOptions: z.array(z.string()),
        score: z.number().optional(),
      });
      const data = schema.parse(req.body);
      const response = await storage.upsertResponse(
        req.params.id,
        data.questionId,
        data.selectedOptions,
        data.score ?? 0
      );
      res.status(201).json(response);
    } catch (error) {
      console.error("Error saving response:", error);
      res.status(500).json({ error: "Failed to save response" });
    }
  });

  app.post("/api/assessments/:id/complete", async (req, res) => {
    try {
      const assessment = await storage.getAssessment(req.params.id);
      if (!assessment) {
        return res.status(404).json({ error: "Assessment not found" });
      }

      const responses = await storage.getResponsesByAssessment(req.params.id);
      const questions = await storage.getQuestionsByFramework(assessment.frameworkId);

      let totalScore = 0;
      let maxScore = 0;

      for (const q of questions) {
        const opts = q.options as QuestionOption[];
        const maxOptionScore = Math.max(...opts.map(o => o.score));
        maxScore += maxOptionScore;

        const response = responses.find(r => r.questionId === q.id);
        if (response) {
          const selectedOpts = response.selectedOptions as string[];
          const responseScore = opts
            .filter(o => selectedOpts.includes(o.id))
            .reduce((sum, o) => sum + o.score, 0);
          totalScore += responseScore;
        }
      }

      const overallScore = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

      let riskLevel: string;
      if (overallScore >= 90) riskLevel = "minimal";
      else if (overallScore >= 75) riskLevel = "low";
      else if (overallScore >= 60) riskLevel = "medium";
      else if (overallScore >= 40) riskLevel = "high";
      else riskLevel = "critical";

      const updated = await storage.updateAssessment(req.params.id, {
        status: "completed",
        overallScore,
        riskLevel,
      });

      res.json(updated);
    } catch (error) {
      console.error("Error completing assessment:", error);
      res.status(500).json({ error: "Failed to complete assessment" });
    }
  });

  app.post("/api/seed", async (req, res) => {
    try {
      const existingFrameworks = await storage.getFrameworks();
      if (existingFrameworks.length > 0) {
        return res.json({ message: "Data already seeded", frameworks: existingFrameworks });
      }

      const framework = await storage.createFramework({
        name: "CIS Controls",
        version: "v8",
        description: "Center for Internet Security Controls version 8",
      });

      const categories = [
        { controlId: "CIS-1", name: "Inventory and Control of Enterprise Assets", description: "Actively manage all enterprise assets to minimize unauthorized access." },
        { controlId: "CIS-2", name: "Inventory and Control of Software Assets", description: "Manage software to minimize security gaps." },
        { controlId: "CIS-3", name: "Data Protection", description: "Develop processes to identify, classify, securely handle, retain, and dispose of data." },
        { controlId: "CIS-4", name: "Secure Configuration", description: "Establish and maintain secure configurations for enterprise assets." },
        { controlId: "CIS-5", name: "Account Management", description: "Use processes and tools to manage authorization to credentials for user accounts." },
        { controlId: "CIS-6", name: "Access Control Management", description: "Use processes and tools to create, assign, manage, and revoke access credentials." },
      ];

      const createdCategories = [];
      for (let i = 0; i < categories.length; i++) {
        const cat = await storage.createCategory({
          frameworkId: framework.id,
          controlId: categories[i].controlId,
          name: categories[i].name,
          description: categories[i].description,
          orderIndex: i,
        });
        createdCategories.push(cat);
      }

      const questionsData = [
        {
          categoryIndex: 0,
          controlId: "CIS 1.1",
          text: "Does your organization have a documented inventory of all hardware assets?",
          helpText: "This includes servers, workstations, laptops, mobile devices, and network equipment.",
          type: "single",
          options: [
            { id: "yes-full", label: "Yes, we maintain a complete and up-to-date inventory", score: 100 },
            { id: "yes-partial", label: "Yes, but the inventory is not complete or regularly updated", score: 60 },
            { id: "no-planned", label: "No, but we plan to implement this", score: 20 },
            { id: "no", label: "No", score: 0 },
          ],
        },
        {
          categoryIndex: 0,
          controlId: "CIS 1.4",
          text: "How does your organization discover new devices on the network?",
          helpText: "Automated discovery helps identify unauthorized devices.",
          type: "single",
          options: [
            { id: "automated", label: "We use automated network scanning tools", score: 100 },
            { id: "dhcp", label: "We review DHCP logs periodically", score: 60 },
            { id: "manual", label: "Manual review only", score: 30 },
            { id: "none", label: "We don't actively discover new devices", score: 0 },
          ],
        },
        {
          categoryIndex: 1,
          controlId: "CIS 2.1",
          text: "Does your organization maintain an inventory of all authorized software?",
          helpText: "A software inventory helps identify unauthorized or vulnerable applications.",
          type: "single",
          options: [
            { id: "yes-automated", label: "Yes, using automated software inventory tools", score: 100 },
            { id: "yes-manual", label: "Yes, but manually maintained", score: 60 },
            { id: "partial", label: "Partially, only for critical systems", score: 40 },
            { id: "no", label: "No", score: 0 },
          ],
        },
        {
          categoryIndex: 2,
          controlId: "CIS 3.1",
          text: "Has your organization established a data classification policy?",
          helpText: "Data classification helps determine appropriate handling and protection requirements.",
          type: "single",
          options: [
            { id: "yes-enforced", label: "Yes, and it is actively enforced", score: 100 },
            { id: "yes-partial", label: "Yes, but enforcement is inconsistent", score: 60 },
            { id: "in-progress", label: "Currently being developed", score: 30 },
            { id: "no", label: "No", score: 0 },
          ],
        },
        {
          categoryIndex: 3,
          controlId: "CIS 4.1",
          text: "Does your organization use secure configuration baselines for systems?",
          helpText: "Standardized configurations reduce attack surface and simplify management.",
          type: "single",
          options: [
            { id: "yes-all", label: "Yes, for all systems based on industry standards (CIS Benchmarks, etc.)", score: 100 },
            { id: "yes-critical", label: "Yes, but only for critical systems", score: 70 },
            { id: "adhoc", label: "We have informal configuration standards", score: 40 },
            { id: "no", label: "No standardized configurations", score: 0 },
          ],
        },
        {
          categoryIndex: 4,
          controlId: "CIS 5.1",
          text: "Does your organization have a centralized account management process?",
          helpText: "Centralized account management ensures consistent access control.",
          type: "single",
          options: [
            { id: "yes-automated", label: "Yes, with automated provisioning/deprovisioning", score: 100 },
            { id: "yes-manual", label: "Yes, with manual processes", score: 60 },
            { id: "partial", label: "Partially, varies by department", score: 40 },
            { id: "no", label: "No centralized process", score: 0 },
          ],
        },
        {
          categoryIndex: 5,
          controlId: "CIS 6.1",
          text: "Which access control measures are implemented in your organization?",
          helpText: "Select all that apply.",
          type: "multiple",
          options: [
            { id: "mfa", label: "Multi-factor authentication (MFA)", score: 25 },
            { id: "rbac", label: "Role-based access control (RBAC)", score: 25 },
            { id: "least-priv", label: "Least privilege principle enforced", score: 25 },
            { id: "review", label: "Regular access reviews", score: 25 },
          ],
        },
        {
          categoryIndex: 5,
          controlId: "CIS 6.5",
          text: "How frequently do you review and update user access permissions?",
          helpText: "Regular reviews help identify and remove unnecessary access.",
          type: "single",
          options: [
            { id: "quarterly", label: "Quarterly or more frequently", score: 100 },
            { id: "biannual", label: "Twice a year", score: 70 },
            { id: "annual", label: "Annually", score: 40 },
            { id: "adhoc", label: "Only when issues arise", score: 20 },
            { id: "never", label: "Never performed", score: 0 },
          ],
        },
      ];

      for (let i = 0; i < questionsData.length; i++) {
        const q = questionsData[i];
        await storage.createQuestion({
          categoryId: createdCategories[q.categoryIndex].id,
          controlId: q.controlId,
          text: q.text,
          helpText: q.helpText,
          type: q.type,
          options: q.options,
          orderIndex: i,
        });
      }

      res.json({ message: "Data seeded successfully", frameworkId: framework.id });
    } catch (error) {
      console.error("Error seeding data:", error);
      res.status(500).json({ error: "Failed to seed data" });
    }
  });

  return httpServer;
}
