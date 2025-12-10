import {
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type CompanyStats,
  type InsertCompanyStats,
  type HeroContent,
  type InsertHero,
  type AboutContent,
  type InsertAbout,
  type Service,
  type InsertService,
  type Testimonial,
  type InsertTestimonial,
  type ContactInfo,
  type InsertContactInfo,
  type FooterContent,
  type InsertFooter,
  type AboutMilestone,
  type InsertAboutMilestone,
  type AboutValue,
  type InsertAboutValue,
  type HeaderContent,
  type InsertHeader,
  type HomepageSections,
  type InsertHomepageSections,
  type HowItWorksStep,
  type InsertHowItWorksStep,
  type SocialLink,
  type InsertSocialLink,
  type FooterLink,
  type InsertFooterLink,
  type HeaderLink,
  type InsertHeaderLink,
  type RoomCategory,
  type InsertRoomCategory,
  type HomepageAboutHighlight,
  type InsertHomepageAboutHighlight,
  type HomepageAboutImage,
  type InsertHomepageAboutImage,
  users,
  projects,
  companyStats,
  heroContent,
  aboutContent,
  services,
  testimonials,
  contactInfo,
  footerContent,
  footerLinks,
  headerLinks,
  aboutMilestones,
  aboutValues,
  headerContent,
  homepageSections,
  howItWorksSteps,
  socialLinks,
  roomCategories,
  homepageAboutHighlights,
  homepageAboutImages,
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
  getFeaturedProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Company Stats
  getCompanyStats(): Promise<CompanyStats | undefined>;
  updateCompanyStats(stats: Partial<InsertCompanyStats>): Promise<CompanyStats>;

  // Hero Content
  getHeroContent(): Promise<HeroContent | undefined>;
  updateHeroContent(content: Partial<InsertHero>): Promise<HeroContent>;

  // About Content
  getAboutContent(): Promise<AboutContent | undefined>;
  updateAboutContent(content: Partial<InsertAbout>): Promise<AboutContent>;

  // Services
  getAllServices(): Promise<Service[]>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;

  // Testimonials
  getAllTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;
  updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined>;
  deleteTestimonial(id: string): Promise<boolean>;

  // Contact Info
  getContactInfo(): Promise<ContactInfo | undefined>;
  updateContactInfo(info: Partial<InsertContactInfo>): Promise<ContactInfo>;

  // Footer Content
  getFooterContent(): Promise<FooterContent | undefined>;
  updateFooterContent(content: Partial<InsertFooter>): Promise<FooterContent>;

  // About Milestones
  getAllMilestones(): Promise<AboutMilestone[]>;
  createMilestone(milestone: InsertAboutMilestone): Promise<AboutMilestone>;
  updateMilestone(id: string, milestone: Partial<InsertAboutMilestone>): Promise<AboutMilestone | undefined>;
  deleteMilestone(id: string): Promise<boolean>;

  // About Values
  getAllValues(): Promise<AboutValue[]>;
  createValue(value: InsertAboutValue): Promise<AboutValue>;
  updateValue(id: string, value: Partial<InsertAboutValue>): Promise<AboutValue | undefined>;
  deleteValue(id: string): Promise<boolean>;

  // Header Content
  getHeaderContent(): Promise<HeaderContent | undefined>;
  updateHeaderContent(content: Partial<InsertHeader>): Promise<HeaderContent>;

  // Homepage Sections
  getHomepageSections(): Promise<HomepageSections | undefined>;
  updateHomepageSections(sections: Partial<InsertHomepageSections>): Promise<HomepageSections>;

  // How It Works Steps
  getAllHowItWorksSteps(): Promise<HowItWorksStep[]>;
  createHowItWorksStep(step: InsertHowItWorksStep): Promise<HowItWorksStep>;
  updateHowItWorksStep(id: string, step: Partial<InsertHowItWorksStep>): Promise<HowItWorksStep | undefined>;
  deleteHowItWorksStep(id: string): Promise<boolean>;

  // Social Links
  getAllSocialLinks(): Promise<SocialLink[]>;
  createSocialLink(link: InsertSocialLink): Promise<SocialLink>;
  updateSocialLink(id: string, link: Partial<InsertSocialLink>): Promise<SocialLink | undefined>;
  deleteSocialLink(id: string): Promise<boolean>;

  // Footer Links
  getAllFooterLinks(): Promise<FooterLink[]>;
  createFooterLink(link: InsertFooterLink): Promise<FooterLink>;
  updateFooterLink(id: string, link: Partial<InsertFooterLink>): Promise<FooterLink | undefined>;
  deleteFooterLink(id: string): Promise<boolean>;

  // Header Links
  getAllHeaderLinks(): Promise<HeaderLink[]>;
  createHeaderLink(link: InsertHeaderLink): Promise<HeaderLink>;
  updateHeaderLink(id: string, link: Partial<InsertHeaderLink>): Promise<HeaderLink | undefined>;
  deleteHeaderLink(id: string): Promise<boolean>;

  // Room Categories
  getAllRoomCategories(): Promise<RoomCategory[]>;
  createRoomCategory(category: InsertRoomCategory): Promise<RoomCategory>;
  updateRoomCategory(id: string, category: Partial<InsertRoomCategory>): Promise<RoomCategory | undefined>;
  deleteRoomCategory(id: string): Promise<boolean>;

  // Homepage About Highlights
  getAllHomepageAboutHighlights(): Promise<HomepageAboutHighlight[]>;
  createHomepageAboutHighlight(highlight: InsertHomepageAboutHighlight): Promise<HomepageAboutHighlight>;
  updateHomepageAboutHighlight(id: string, highlight: Partial<InsertHomepageAboutHighlight>): Promise<HomepageAboutHighlight | undefined>;
  deleteHomepageAboutHighlight(id: string): Promise<boolean>;

  // Homepage About Images
  getAllHomepageAboutImages(): Promise<HomepageAboutImage[]>;
  createHomepageAboutImage(image: InsertHomepageAboutImage): Promise<HomepageAboutImage>;
  updateHomepageAboutImage(id: string, image: Partial<InsertHomepageAboutImage>): Promise<HomepageAboutImage | undefined>;
  deleteHomepageAboutImage(id: string): Promise<boolean>;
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
    const stats = await db.select().from(companyStats).orderBy(desc(companyStats.updatedAt)).limit(1);
    if (stats.length === 0) {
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

  // Hero Content
  async getHeroContent(): Promise<HeroContent | undefined> {
    const hero = await db.select().from(heroContent).orderBy(desc(heroContent.updatedAt)).limit(1);
    if (hero.length === 0) {
      const [newHero] = await db.insert(heroContent).values({}).returning();
      return newHero;
    }
    return hero[0];
  }

  async updateHeroContent(contentData: Partial<InsertHero>): Promise<HeroContent> {
    const existing = await this.getHeroContent();
    if (existing) {
      const [updated] = await db
        .update(heroContent)
        .set({ ...contentData, updatedAt: new Date() })
        .where(eq(heroContent.id, existing.id))
        .returning();
      return updated;
    }
    const [newHero] = await db.insert(heroContent).values(contentData || {}).returning();
    return newHero;
  }

  // About Content
  async getAboutContent(): Promise<AboutContent | undefined> {
    const about = await db.select().from(aboutContent).orderBy(desc(aboutContent.updatedAt)).limit(1);
    if (about.length === 0) {
      const [newAbout] = await db.insert(aboutContent).values({}).returning();
      return newAbout;
    }
    return about[0];
  }

  async updateAboutContent(contentData: Partial<InsertAbout>): Promise<AboutContent> {
    const existing = await this.getAboutContent();
    if (existing) {
      const [updated] = await db
        .update(aboutContent)
        .set({ ...contentData, updatedAt: new Date() })
        .where(eq(aboutContent.id, existing.id))
        .returning();
      return updated;
    }
    const [newAbout] = await db.insert(aboutContent).values(contentData || {}).returning();
    return newAbout;
  }

  // Services
  async getAllServices(): Promise<Service[]> {
    return db.select().from(services).orderBy(services.id);
  }

  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  async updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined> {
    const [updated] = await db
      .update(services)
      .set({ ...service, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning();
    return updated;
  }

  async deleteService(id: string): Promise<boolean> {
    const result = await db.delete(services).where(eq(services.id, id)).returning();
    return result.length > 0;
  }

  // Testimonials
  async getAllTestimonials(): Promise<Testimonial[]> {
    return db.select().from(testimonials).orderBy(testimonials.id);
  }

  async createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial> {
    const [newTestimonial] = await db.insert(testimonials).values(testimonial).returning();
    return newTestimonial;
  }

  async updateTestimonial(id: string, testimonial: Partial<InsertTestimonial>): Promise<Testimonial | undefined> {
    const [updated] = await db
      .update(testimonials)
      .set({ ...testimonial, updatedAt: new Date() })
      .where(eq(testimonials.id, id))
      .returning();
    return updated;
  }

  async deleteTestimonial(id: string): Promise<boolean> {
    const result = await db.delete(testimonials).where(eq(testimonials.id, id)).returning();
    return result.length > 0;
  }

  // Contact Info
  async getContactInfo(): Promise<ContactInfo | undefined> {
    const info = await db.select().from(contactInfo).orderBy(desc(contactInfo.updatedAt)).limit(1);
    if (info.length === 0) {
      const [newInfo] = await db.insert(contactInfo).values({
        email: "info@avighnainfrainteriors.com",
        phone: "+91 9985558118",
        whatsapp: "+91 9985558118",
        address: "Vasusri Residency, Padmasri Hills Rd, Hyder Shah Kote, Bandlaguda Jagir",
        city: "Hyderabad",
        state: "Telangana",
        zipCode: "500086",
        latitude: "17.3432",
        longitude: "78.5269",
      } as InsertContactInfo).returning();
      return newInfo;
    }
    // Update old email to new email
    if (info[0].email === "hello@avighnainfrainteriors.com") {
      const [updated] = await db
        .update(contactInfo)
        .set({ email: "info@avighnainfrainteriors.com", updatedAt: new Date() })
        .where(eq(contactInfo.id, info[0].id))
        .returning();
      return updated;
    }
    return info[0];
  }

  async updateContactInfo(infoData: Partial<InsertContactInfo>): Promise<ContactInfo> {
    const existing = await this.getContactInfo();
    if (existing) {
      const [updated] = await db
        .update(contactInfo)
        .set({ ...infoData, updatedAt: new Date() })
        .where(eq(contactInfo.id, existing.id))
        .returning();
      return updated;
    }
    const [newInfo] = await db.insert(contactInfo).values((infoData || {}) as InsertContactInfo).returning();
    return newInfo;
  }

  // Footer Content
  async getFooterContent(): Promise<FooterContent | undefined> {
    const footer = await db.select().from(footerContent).orderBy(desc(footerContent.updatedAt)).limit(1);
    if (footer.length === 0) {
      const [newFooter] = await db.insert(footerContent).values({}).returning();
      return newFooter;
    }
    return footer[0];
  }

  async updateFooterContent(contentData: Partial<InsertFooter>): Promise<FooterContent> {
    const existing = await this.getFooterContent();
    if (existing) {
      const [updated] = await db
        .update(footerContent)
        .set({ ...contentData, updatedAt: new Date() })
        .where(eq(footerContent.id, existing.id))
        .returning();
      return updated;
    }
    const [newFooter] = await db.insert(footerContent).values(contentData || {}).returning();
    return newFooter;
  }

  // About Milestones
  async getAllMilestones(): Promise<AboutMilestone[]> {
    return db.select().from(aboutMilestones).orderBy(aboutMilestones.order);
  }

  async createMilestone(milestone: InsertAboutMilestone): Promise<AboutMilestone> {
    const [newMilestone] = await db.insert(aboutMilestones).values(milestone).returning();
    return newMilestone;
  }

  async updateMilestone(id: string, milestone: Partial<InsertAboutMilestone>): Promise<AboutMilestone | undefined> {
    const [updated] = await db
      .update(aboutMilestones)
      .set({ ...milestone, updatedAt: new Date() })
      .where(eq(aboutMilestones.id, id))
      .returning();
    return updated;
  }

  async deleteMilestone(id: string): Promise<boolean> {
    const result = await db.delete(aboutMilestones).where(eq(aboutMilestones.id, id)).returning();
    return result.length > 0;
  }

  // About Values
  async getAllValues(): Promise<AboutValue[]> {
    return db.select().from(aboutValues).orderBy(aboutValues.order);
  }

  async createValue(value: InsertAboutValue): Promise<AboutValue> {
    const [newValue] = await db.insert(aboutValues).values(value).returning();
    return newValue;
  }

  async updateValue(id: string, value: Partial<InsertAboutValue>): Promise<AboutValue | undefined> {
    const [updated] = await db
      .update(aboutValues)
      .set({ ...value, updatedAt: new Date() })
      .where(eq(aboutValues.id, id))
      .returning();
    return updated;
  }

  async deleteValue(id: string): Promise<boolean> {
    const result = await db.delete(aboutValues).where(eq(aboutValues.id, id)).returning();
    return result.length > 0;
  }

  // Header Content
  async getHeaderContent(): Promise<HeaderContent | undefined> {
    const [header] = await db.select().from(headerContent).limit(1);
    return header;
  }

  async updateHeaderContent(content: Partial<InsertHeader>): Promise<HeaderContent> {
    const existing = await this.getHeaderContent();
    if (existing) {
      const [updated] = await db
        .update(headerContent)
        .set({ ...content, updatedAt: new Date() })
        .where(eq(headerContent.id, existing.id))
        .returning();
      return updated;
    }
    const [newHeader] = await db.insert(headerContent).values(content).returning();
    return newHeader;
  }

  // Homepage Sections
  async getHomepageSections(): Promise<HomepageSections | undefined> {
    const [sections] = await db.select().from(homepageSections).limit(1);
    return sections;
  }

  async updateHomepageSections(sections: Partial<InsertHomepageSections>): Promise<HomepageSections> {
    const existing = await this.getHomepageSections();
    if (existing) {
      const [updated] = await db
        .update(homepageSections)
        .set({ ...sections, updatedAt: new Date() })
        .where(eq(homepageSections.id, existing.id))
        .returning();
      return updated;
    }
    const [newSections] = await db.insert(homepageSections).values(sections).returning();
    return newSections;
  }

  // How It Works Steps
  async getAllHowItWorksSteps(): Promise<HowItWorksStep[]> {
    return db.select().from(howItWorksSteps).orderBy(howItWorksSteps.order);
  }

  async createHowItWorksStep(step: InsertHowItWorksStep): Promise<HowItWorksStep> {
    const [newStep] = await db.insert(howItWorksSteps).values(step).returning();
    return newStep;
  }

  async updateHowItWorksStep(id: string, step: Partial<InsertHowItWorksStep>): Promise<HowItWorksStep | undefined> {
    const [updated] = await db
      .update(howItWorksSteps)
      .set({ ...step, updatedAt: new Date() })
      .where(eq(howItWorksSteps.id, id))
      .returning();
    return updated;
  }

  async deleteHowItWorksStep(id: string): Promise<boolean> {
    const result = await db.delete(howItWorksSteps).where(eq(howItWorksSteps.id, id)).returning();
    return result.length > 0;
  }

  // Social Links
  async getAllSocialLinks(): Promise<SocialLink[]> {
    return db.select().from(socialLinks).orderBy(socialLinks.order);
  }

  async createSocialLink(link: InsertSocialLink): Promise<SocialLink> {
    const [newLink] = await db.insert(socialLinks).values(link).returning();
    return newLink;
  }

  async updateSocialLink(id: string, link: Partial<InsertSocialLink>): Promise<SocialLink | undefined> {
    const [updated] = await db
      .update(socialLinks)
      .set({ ...link, updatedAt: new Date() })
      .where(eq(socialLinks.id, id))
      .returning();
    return updated;
  }

  async deleteSocialLink(id: string): Promise<boolean> {
    const result = await db.delete(socialLinks).where(eq(socialLinks.id, id)).returning();
    return result.length > 0;
  }

  // Footer Links
  async getAllFooterLinks(): Promise<FooterLink[]> {
    return db.select().from(footerLinks).orderBy(footerLinks.order);
  }

  async createFooterLink(link: InsertFooterLink): Promise<FooterLink> {
    const [newLink] = await db.insert(footerLinks).values(link).returning();
    return newLink;
  }

  async updateFooterLink(id: string, link: Partial<InsertFooterLink>): Promise<FooterLink | undefined> {
    const [updated] = await db
      .update(footerLinks)
      .set({ ...link, updatedAt: new Date() })
      .where(eq(footerLinks.id, id))
      .returning();
    return updated;
  }

  async deleteFooterLink(id: string): Promise<boolean> {
    const result = await db.delete(footerLinks).where(eq(footerLinks.id, id)).returning();
    return result.length > 0;
  }

  // Header Links
  async getAllHeaderLinks(): Promise<HeaderLink[]> {
    return db.select().from(headerLinks).orderBy(headerLinks.order);
  }

  async createHeaderLink(link: InsertHeaderLink): Promise<HeaderLink> {
    const [newLink] = await db.insert(headerLinks).values(link).returning();
    return newLink;
  }

  async updateHeaderLink(id: string, link: Partial<InsertHeaderLink>): Promise<HeaderLink | undefined> {
    const [updated] = await db
      .update(headerLinks)
      .set({ ...link, updatedAt: new Date() })
      .where(eq(headerLinks.id, id))
      .returning();
    return updated;
  }

  async deleteHeaderLink(id: string): Promise<boolean> {
    const result = await db.delete(headerLinks).where(eq(headerLinks.id, id)).returning();
    return result.length > 0;
  }

  // Room Categories
  async getAllRoomCategories(): Promise<RoomCategory[]> {
    return db.select().from(roomCategories).orderBy(roomCategories.order);
  }

  async createRoomCategory(category: InsertRoomCategory): Promise<RoomCategory> {
    const [newCategory] = await db.insert(roomCategories).values(category).returning();
    return newCategory;
  }

  async updateRoomCategory(id: string, category: Partial<InsertRoomCategory>): Promise<RoomCategory | undefined> {
    const [updated] = await db
      .update(roomCategories)
      .set({ ...category, updatedAt: new Date() })
      .where(eq(roomCategories.id, id))
      .returning();
    return updated;
  }

  async deleteRoomCategory(id: string): Promise<boolean> {
    const result = await db.delete(roomCategories).where(eq(roomCategories.id, id)).returning();
    return result.length > 0;
  }

  // Homepage About Highlights
  async getAllHomepageAboutHighlights(): Promise<HomepageAboutHighlight[]> {
    return db.select().from(homepageAboutHighlights).orderBy(homepageAboutHighlights.order);
  }

  async createHomepageAboutHighlight(highlight: InsertHomepageAboutHighlight): Promise<HomepageAboutHighlight> {
    const [newHighlight] = await db.insert(homepageAboutHighlights).values(highlight).returning();
    return newHighlight;
  }

  async updateHomepageAboutHighlight(id: string, highlight: Partial<InsertHomepageAboutHighlight>): Promise<HomepageAboutHighlight | undefined> {
    const [updated] = await db
      .update(homepageAboutHighlights)
      .set({ ...highlight, updatedAt: new Date() })
      .where(eq(homepageAboutHighlights.id, id))
      .returning();
    return updated;
  }

  async deleteHomepageAboutHighlight(id: string): Promise<boolean> {
    const result = await db.delete(homepageAboutHighlights).where(eq(homepageAboutHighlights.id, id)).returning();
    return result.length > 0;
  }

  // Homepage About Images
  async getAllHomepageAboutImages(): Promise<HomepageAboutImage[]> {
    return db.select().from(homepageAboutImages).orderBy(homepageAboutImages.order);
  }

  async createHomepageAboutImage(image: InsertHomepageAboutImage): Promise<HomepageAboutImage> {
    const [newImage] = await db.insert(homepageAboutImages).values(image).returning();
    return newImage;
  }

  async updateHomepageAboutImage(id: string, image: Partial<InsertHomepageAboutImage>): Promise<HomepageAboutImage | undefined> {
    const [updated] = await db
      .update(homepageAboutImages)
      .set({ ...image, updatedAt: new Date() })
      .where(eq(homepageAboutImages.id, id))
      .returning();
    return updated;
  }

  async deleteHomepageAboutImage(id: string): Promise<boolean> {
    const result = await db.delete(homepageAboutImages).where(eq(homepageAboutImages.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
