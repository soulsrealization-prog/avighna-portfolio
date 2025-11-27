import {
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type CompanyStats,
  type InsertCompanyStats,
  users,
  projects,
  companyStats,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Projects
  getAllProjects(): Promise<Project[]>;
  getProjectById(id: string): Promise<Project | undefined>;
  getProjectsByCategory(category: string): Promise<Project[]>;
  getProjectsByRoom(room: string): Promise<Project[]>;
  getFeaturedProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Company Stats
  getCompanyStats(): Promise<CompanyStats | undefined>;
  updateCompanyStats(stats: Partial<InsertCompanyStats>): Promise<CompanyStats>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Projects
  async getAllProjects(): Promise<Project[]> {
    return db.select().from(projects).orderBy(desc(projects.createdAt));
  }

  async getProjectById(id: string): Promise<Project | undefined> {
    const [project] = await db.select().from(projects).where(eq(projects.id, id));
    return project;
  }

  async getProjectsByCategory(category: string): Promise<Project[]> {
    return db
      .select()
      .from(projects)
      .where(eq(projects.category, category))
      .orderBy(desc(projects.createdAt));
  }

  async getProjectsByRoom(room: string): Promise<Project[]> {
    return db
      .select()
      .from(projects)
      .where(eq(projects.room, room))
      .orderBy(desc(projects.createdAt));
  }

  async getFeaturedProjects(): Promise<Project[]> {
    return db
      .select()
      .from(projects)
      .where(eq(projects.featured, true))
      .orderBy(desc(projects.createdAt));
  }

  async createProject(project: InsertProject): Promise<Project> {
    const [newProject] = await db.insert(projects).values(project).returning();
    return newProject;
  }

  async updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined> {
    const [updated] = await db
      .update(projects)
      .set(project)
      .where(eq(projects.id, id))
      .returning();
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    const result = await db.delete(projects).where(eq(projects.id, id)).returning();
    return result.length > 0;
  }

  // Company Stats
  async getCompanyStats(): Promise<CompanyStats | undefined> {
    const stats = await db.select().from(companyStats).limit(1);
    if (stats.length === 0) {
      // Create default stats if none exist
      const [newStats] = await db.insert(companyStats).values({}).returning();
      return newStats;
    }
    return stats[0];
  }

  async updateCompanyStats(statsData: Partial<InsertCompanyStats>): Promise<CompanyStats> {
    const existing = await this.getCompanyStats();
    if (existing) {
      const [updated] = await db
        .update(companyStats)
        .set({ ...statsData, updatedAt: new Date() })
        .where(eq(companyStats.id, existing.id))
        .returning();
      return updated;
    }
    const [newStats] = await db.insert(companyStats).values(statsData || {}).returning();
    return newStats;
  }
}

export const storage = new DatabaseStorage();
