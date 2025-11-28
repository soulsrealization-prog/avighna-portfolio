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
  location: text("location"),
  year: text("year"),
  images: text("images").array().notNull().default(sql`ARRAY[]::text[]`),
  roomSections: text("room_sections"), // JSON string for interior projects: {"living": [...], "kitchen": [...], ...}
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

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

// Room sections type for interior projects
export type RoomSections = {
  living?: string[];
  kitchen?: string[];
  bedroom?: string[];
  bathroom?: string[];
  dining?: string[];
  foyer?: string[];
};

export const getRoomSections = (roomSectionsJson: string | null | undefined): RoomSections => {
  if (!roomSectionsJson) return {};
  try {
    return JSON.parse(roomSectionsJson);
  } catch {
    return {};
  }
};

export const stringifyRoomSections = (roomSections: RoomSections): string => {
  return JSON.stringify(roomSections);
};
