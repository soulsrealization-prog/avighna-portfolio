import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema } from "@shared/schema";
import session from "express-session";
import { z } from "zod";
import multer from "multer";
import { extractImagesFromPDF } from "./pdf-utils";
import fs from "fs";
import path from "path";

declare module "express-session" {
  interface SessionData {
    isAdmin: boolean;
  }
}

const adminAuthMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (req.session.isAdmin) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Session middleware
  app.use(
    session({
      secret: process.env.SESSION_SECRET || "avighna-secret-key-change-in-production",
      resave: false,
      saveUninitialized: true,
      cookie: {
        secure: false,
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
      req.session.isAdmin = true;
      res.json({ success: true });
    } else {
      res.status(401).json({ message: "Invalid password" });
    }
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        res.status(500).json({ message: "Logout failed" });
      } else {
        res.json({ success: true });
      }
    });
  });

  app.get("/api/admin/check", (req, res) => {
    res.json({ isAdmin: !!req.session.isAdmin });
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

  // PDF Image Extraction Route
  const upload = multer({ dest: "/tmp/" });
  
  app.post("/api/extract-pdf", upload.single("pdf"), async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No PDF file provided" });
    }

    try {
      // Extract images from PDF
      const imageBuffers = await extractImagesFromPDF(req.file.path);
      
      if (imageBuffers.length === 0) {
        // Clean up temp file
        fs.unlinkSync(req.file.path);
        return res.status(400).json({ message: "No images found in PDF" });
      }

      // Upload extracted images to Cloudinary
      const imageUrls: string[] = [];
      
      for (let i = 0; i < imageBuffers.length; i++) {
        try {
          const formData = new FormData();
          const blob = new Blob([imageBuffers[i]], { type: "image/png" });
          formData.append("file", blob, `page-${i + 1}.png`);
          formData.append("upload_preset", "avighna_projects");
          formData.append("cloud_name", "djlqm8zvt");

          const uploadResponse = await fetch(
            "https://api.cloudinary.com/v1_1/djlqm8zvt/image/upload",
            {
              method: "POST",
              body: formData,
            }
          );

          if (uploadResponse.ok) {
            const data = await uploadResponse.json();
            imageUrls.push(data.secure_url);
          }
        } catch (error) {
          console.error(`Failed to upload page ${i + 1}:`, error);
        }
      }

      // Clean up temp file
      fs.unlinkSync(req.file.path);

      res.json({ imageUrls });
    } catch (error) {
      console.error("PDF extraction error:", error);
      if (req.file) {
        try {
          fs.unlinkSync(req.file.path);
        } catch (e) {
          // Ignore cleanup errors
        }
      }
      res.status(500).json({ message: "Failed to extract images from PDF" });
    }
  });

  return httpServer;
}
