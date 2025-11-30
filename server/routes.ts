import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertProjectSchema,
  insertCompanyStatsSchema,
  insertHeroSchema,
  insertAboutSchema,
  insertServiceSchema,
  insertTestimonialSchema,
  insertContactInfoSchema,
  insertFooterSchema,
  insertFooterLinkSchema,
  insertHeaderLinkSchema,
  insertAboutMilestoneSchema,
  insertAboutValueSchema,
  insertHeaderSchema,
  insertHomepageSectionsSchema,
  insertHowItWorksStepSchema,
  insertSocialLinkSchema,
  insertRoomCategorySchema,
  insertHomepageAboutHighlightSchema,
  insertHomepageAboutImageSchema,
} from "@shared/schema";
import session from "express-session";
import jwt from "jsonwebtoken";
import { z } from "zod";

declare module "express-session" {
  interface SessionData {
    isAdmin: boolean;
  }
}

declare global {
  namespace Express {
    interface Request {
      isAdmin?: boolean;
    }
  }
}

const JWT_SECRET = process.env.JWT_SECRET || "avighna-jwt-secret-key";

const adminAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  try {
    jwt.verify(token, JWT_SECRET);
    req.isAdmin = true;
    next();
  } catch (err) {
    res.status(401).json({ message: "Unauthorized" });
  }
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session middleware - using JWT for auth, sessions are optional
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "avighna-secret-key-change-in-production",
      resave: false,
      saveUninitialized: false,
      cookie: {
        secure: process.env.NODE_ENV === "production",
        httpOnly: true,
        sameSite: "lax",
        maxAge: 24 * 60 * 60 * 1000, // 24 hours
      },
    })
  );

  // Admin Authentication Routes
  app.post("/api/admin/login", async (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
    
    if (password === adminPassword) {
      const token = jwt.sign({ admin: true }, JWT_SECRET, { expiresIn: "24h" });
      res.json({ success: true, token });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    res.json({ success: true });
  });

  app.get("/api/admin/check", (req, res) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.json({ isAdmin: false });
    }
    
    try {
      jwt.verify(token, JWT_SECRET);
      res.json({ isAdmin: true });
    } catch (err) {
      res.json({ isAdmin: false });
    }
  });

  // Public Project Routes
  app.get("/api/projects", async (req, res) => {
    try {
      const { category, featured } = req.query;
      
      if (featured === "true") {
        const projects = await storage.getFeaturedProjects();
        return res.json(projects);
      }
      
      if (category && typeof category === "string") {
        const projects = await storage.getProjectsByCategory(category);
        return res.json(projects);
      }
      
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProjectById(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project" });
    }
  });

  // Admin Project Routes (Protected)
  app.post("/api/projects", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid project data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  app.put("/api/projects/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertProjectSchema.partial().parse(req.body);
      const project = await storage.updateProject(req.params.id, validatedData);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid project data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update project" });
    }
  });

  app.delete("/api/projects/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteProject(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete project" });
    }
  });

  // Public Stats Routes
  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getCompanyStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // Public Services Routes
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  // Admin Stats Routes
  app.put("/api/stats", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertCompanyStatsSchema.partial().parse(req.body);
      const stats = await storage.updateCompanyStats(validatedData);
      res.json(stats);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid stats data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update stats" });
    }
  });

  // Hero Content Routes
  app.get("/api/content/hero", async (req, res) => {
    try {
      const hero = await storage.getHeroContent();
      res.json(hero);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch hero content" });
    }
  });

  app.put("/api/content/hero", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHeroSchema.partial().parse(req.body);
      const hero = await storage.updateHeroContent(validatedData);
      res.json(hero);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid hero data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update hero content" });
    }
  });

  // About Content Routes
  app.get("/api/content/about", async (req, res) => {
    try {
      const about = await storage.getAboutContent();
      res.json(about);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch about content" });
    }
  });

  app.put("/api/content/about", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertAboutSchema.partial().parse(req.body);
      const about = await storage.updateAboutContent(validatedData);
      res.json(about);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid about data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update about content" });
    }
  });

  // Services Routes
  app.get("/api/content/services", async (req, res) => {
    try {
      const services = await storage.getAllServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });

  app.post("/api/content/services", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertServiceSchema.parse(req.body);
      const service = await storage.createService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid service data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create service" });
    }
  });

  app.put("/api/content/services/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertServiceSchema.partial().parse(req.body);
      const service = await storage.updateService(req.params.id, validatedData);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid service data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update service" });
    }
  });

  app.delete("/api/content/services/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteService(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete service" });
    }
  });

  // Testimonials Routes
  app.get("/api/content/testimonials", async (req, res) => {
    try {
      const testimonials = await storage.getAllTestimonials();
      res.json(testimonials);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });

  app.post("/api/content/testimonials", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.parse(req.body);
      const testimonial = await storage.createTestimonial(validatedData);
      res.status(201).json(testimonial);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid testimonial data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create testimonial" });
    }
  });

  app.put("/api/content/testimonials/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertTestimonialSchema.partial().parse(req.body);
      const testimonial = await storage.updateTestimonial(req.params.id, validatedData);
      if (!testimonial) {
        return res.status(404).json({ message: "Testimonial not found" });
      }
      res.json(testimonial);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid testimonial data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update testimonial" });
    }
  });

  app.delete("/api/content/testimonials/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteTestimonial(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Testimonial not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete testimonial" });
    }
  });

  // Contact Info Routes
  app.get("/api/content/contact", async (req, res) => {
    try {
      const contact = await storage.getContactInfo();
      res.json(contact);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact info" });
    }
  });

  app.put("/api/content/contact", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertContactInfoSchema.partial().parse(req.body);
      const contact = await storage.updateContactInfo(validatedData);
      res.json(contact);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update contact info" });
    }
  });

  // Footer Content Routes
  app.get("/api/content/footer", async (req, res) => {
    try {
      const footer = await storage.getFooterContent();
      res.json(footer);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch footer content" });
    }
  });

  app.put("/api/content/footer", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertFooterSchema.partial().parse(req.body);
      const footer = await storage.updateFooterContent(validatedData);
      res.json(footer);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid footer data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update footer content" });
    }
  });

  // About Milestones Routes
  app.get("/api/content/milestones", async (req, res) => {
    try {
      const milestones = await storage.getAllMilestones();
      res.json(milestones);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch milestones" });
    }
  });

  app.post("/api/content/milestones", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertAboutMilestoneSchema.parse(req.body);
      const milestone = await storage.createMilestone(validatedData);
      res.status(201).json(milestone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid milestone data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create milestone" });
    }
  });

  app.put("/api/content/milestones/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertAboutMilestoneSchema.partial().parse(req.body);
      const milestone = await storage.updateMilestone(req.params.id, validatedData);
      if (!milestone) {
        return res.status(404).json({ message: "Milestone not found" });
      }
      res.json(milestone);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid milestone data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update milestone" });
    }
  });

  app.delete("/api/content/milestones/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteMilestone(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Milestone not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete milestone" });
    }
  });

  // About Values Routes
  app.get("/api/content/values", async (req, res) => {
    try {
      const values = await storage.getAllValues();
      res.json(values);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch values" });
    }
  });

  app.post("/api/content/values", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertAboutValueSchema.parse(req.body);
      const value = await storage.createValue(validatedData);
      res.status(201).json(value);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid value data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create value" });
    }
  });

  app.put("/api/content/values/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertAboutValueSchema.partial().parse(req.body);
      const value = await storage.updateValue(req.params.id, validatedData);
      if (!value) {
        return res.status(404).json({ message: "Value not found" });
      }
      res.json(value);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid value data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update value" });
    }
  });

  app.delete("/api/content/values/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteValue(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Value not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete value" });
    }
  });

  // Header Content Routes
  app.get("/api/content/header", async (req, res) => {
    try {
      const header = await storage.getHeaderContent();
      res.json(header);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch header content" });
    }
  });

  app.put("/api/content/header", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHeaderSchema.partial().parse(req.body);
      const header = await storage.updateHeaderContent(validatedData);
      res.json(header);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid header data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update header content" });
    }
  });

  // Homepage Sections Routes
  app.get("/api/content/homepage-sections", async (req, res) => {
    try {
      const sections = await storage.getHomepageSections();
      res.json(sections);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch homepage sections" });
    }
  });

  app.put("/api/content/homepage-sections", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHomepageSectionsSchema.partial().parse(req.body);
      const sections = await storage.updateHomepageSections(validatedData);
      res.json(sections);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid homepage sections data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update homepage sections" });
    }
  });

  // How It Works Steps Routes
  app.get("/api/content/how-it-works", async (req, res) => {
    try {
      const steps = await storage.getAllHowItWorksSteps();
      res.json(steps);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch how it works steps" });
    }
  });

  app.post("/api/content/how-it-works", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHowItWorksStepSchema.parse(req.body);
      const step = await storage.createHowItWorksStep(validatedData);
      res.status(201).json(step);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid step data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create step" });
    }
  });

  app.put("/api/content/how-it-works/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHowItWorksStepSchema.partial().parse(req.body);
      const step = await storage.updateHowItWorksStep(req.params.id, validatedData);
      if (!step) {
        return res.status(404).json({ message: "Step not found" });
      }
      res.json(step);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid step data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update step" });
    }
  });

  app.delete("/api/content/how-it-works/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteHowItWorksStep(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Step not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete step" });
    }
  });

  // Social Links Routes
  app.get("/api/content/social-links", async (req, res) => {
    try {
      const links = await storage.getAllSocialLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch social links" });
    }
  });

  app.post("/api/content/social-links", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertSocialLinkSchema.parse(req.body);
      const link = await storage.createSocialLink(validatedData);
      res.status(201).json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create social link" });
    }
  });

  app.put("/api/content/social-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertSocialLinkSchema.partial().parse(req.body);
      const link = await storage.updateSocialLink(req.params.id, validatedData);
      if (!link) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update social link" });
    }
  });

  app.delete("/api/content/social-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteSocialLink(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete social link" });
    }
  });

  // Contact Info (public)
  app.get("/api/contact-info", async (req, res) => {
    try {
      const contact = await storage.getContactInfo();
      res.json(contact);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contact info" });
    }
  });

  // Footer Links Routes
  app.get("/api/content/footer-links", async (req, res) => {
    try {
      const links = await storage.getAllFooterLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch footer links" });
    }
  });

  app.post("/api/content/footer-links", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertFooterLinkSchema.parse(req.body);
      const link = await storage.createFooterLink(validatedData);
      res.status(201).json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create footer link" });
    }
  });

  app.put("/api/content/footer-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertFooterLinkSchema.partial().parse(req.body);
      const link = await storage.updateFooterLink(req.params.id, validatedData);
      if (!link) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update footer link" });
    }
  });

  app.delete("/api/content/footer-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteFooterLink(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete footer link" });
    }
  });

  // Header Links Routes
  app.get("/api/content/header-links", async (req, res) => {
    try {
      const links = await storage.getAllHeaderLinks();
      res.json(links);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch header links" });
    }
  });

  app.post("/api/content/header-links", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHeaderLinkSchema.parse(req.body);
      const link = await storage.createHeaderLink(validatedData);
      res.status(201).json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create header link" });
    }
  });

  app.put("/api/content/header-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHeaderLinkSchema.partial().parse(req.body);
      const link = await storage.updateHeaderLink(req.params.id, validatedData);
      if (!link) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json(link);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid link data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update header link" });
    }
  });

  app.delete("/api/content/header-links/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteHeaderLink(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Link not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete header link" });
    }
  });

  // Room Categories Routes
  app.get("/api/content/room-categories", async (req, res) => {
    try {
      const categories = await storage.getAllRoomCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch room categories" });
    }
  });

  app.post("/api/content/room-categories", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertRoomCategorySchema.parse(req.body);
      const category = await storage.createRoomCategory(validatedData);
      res.status(201).json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid category data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create room category" });
    }
  });

  app.put("/api/content/room-categories/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertRoomCategorySchema.partial().parse(req.body);
      const category = await storage.updateRoomCategory(req.params.id, validatedData);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid category data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update room category" });
    }
  });

  app.delete("/api/content/room-categories/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteRoomCategory(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Category not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete room category" });
    }
  });

  // Homepage About Highlights Routes
  app.get("/api/content/homepage-about-highlights", async (req, res) => {
    try {
      const highlights = await storage.getAllHomepageAboutHighlights();
      res.json(highlights);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch homepage about highlights" });
    }
  });

  app.post("/api/content/homepage-about-highlights", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHomepageAboutHighlightSchema.parse(req.body);
      const highlight = await storage.createHomepageAboutHighlight(validatedData);
      res.status(201).json(highlight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid highlight data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create highlight" });
    }
  });

  app.put("/api/content/homepage-about-highlights/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHomepageAboutHighlightSchema.partial().parse(req.body);
      const highlight = await storage.updateHomepageAboutHighlight(req.params.id, validatedData);
      if (!highlight) {
        return res.status(404).json({ message: "Highlight not found" });
      }
      res.json(highlight);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid highlight data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update highlight" });
    }
  });

  app.delete("/api/content/homepage-about-highlights/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteHomepageAboutHighlight(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Highlight not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete highlight" });
    }
  });

  // Homepage About Images Routes
  app.get("/api/content/homepage-about-images", async (req, res) => {
    try {
      const images = await storage.getAllHomepageAboutImages();
      res.json(images);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch homepage about images" });
    }
  });

  app.post("/api/content/homepage-about-images", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHomepageAboutImageSchema.parse(req.body);
      const image = await storage.createHomepageAboutImage(validatedData);
      res.status(201).json(image);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid image data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create image" });
    }
  });

  app.put("/api/content/homepage-about-images/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const validatedData = insertHomepageAboutImageSchema.partial().parse(req.body);
      const image = await storage.updateHomepageAboutImage(req.params.id, validatedData);
      if (!image) {
        return res.status(404).json({ message: "Image not found" });
      }
      res.json(image);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid image data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update image" });
    }
  });

  app.delete("/api/content/homepage-about-images/:id", adminAuthMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteHomepageAboutImage(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Image not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete image" });
    }
  });

  return httpServer;
}
