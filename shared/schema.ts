import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // "interior" or "construction"
  room: text("room"), // for single-room interior projects: "living", "kitchen", "bedroom", "bathroom", "dining", "foyer"
  location: text("location"),
  year: text("year"),
  images: text("images").notNull().default("[]"), // JSON: can be flat array or room-organized array
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Type for room-organized images
export type RoomImages = Array<{
  room: string;
  images: string[];
}>;

// Type for flat images
export type FlatImages = string[];

export const companyStats = pgTable("company_stats", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectsCompleted: text("projects_completed").notNull().default("500"),
  happyClients: text("happy_clients").notNull().default("450"),
  yearsExperience: text("years_experience").notNull().default("15"),
  expertTeamMembers: text("expert_team_members").notNull().default("50"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertCompanyStatsSchema = createInsertSchema(companyStats).omit({
  id: true,
  updatedAt: true,
});

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertCompanyStats = z.infer<typeof insertCompanyStatsSchema>;
export type CompanyStats = typeof companyStats.$inferSelect;

// Helper to parse images from project
export const getProjectImages = (project: Project): string[] => {
  try {
    const parsed = JSON.parse(project.images);
    // If flat array of strings, return as-is
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "string") {
      return parsed as string[];
    }
    // If room-organized array, flatten all images
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && "images" in parsed[0]) {
      return (parsed as RoomImages).flatMap(r => r.images);
    }
  } catch (e) {
    // Fallback: try parsing as array
  }
  return [];
};

// Helper to get images by specific room
export const getImagesByRoom = (project: Project, room: string): string[] => {
  try {
    const parsed = JSON.parse(project.images);
    if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && "images" in parsed[0]) {
      const roomData = (parsed as RoomImages).find(r => r.room === room);
      return roomData?.images || [];
    }
  } catch (e) {
    // Fallback
  }
  return [];
};

// Helper to check if project has room-organized images
export const hasRoomOrganizedImages = (project: Project): boolean => {
  try {
    const parsed = JSON.parse(project.images);
    return Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && "images" in parsed[0];
  } catch (e) {
    return false;
  }
};
