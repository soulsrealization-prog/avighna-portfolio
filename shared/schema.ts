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

// CMS Content Tables
export const heroContent = pgTable("hero_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull().default("Transform Your Space"),
  subtitle: text("subtitle").notNull().default("Premium Interior Design & Construction"),
  ctaText: text("cta_text").notNull().default("Explore Our Work"),
  backgroundImage: text("background_image"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const aboutContent = pgTable("about_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  subtitle: text("subtitle").notNull().default("About Avighna"),
  headline: text("headline").notNull().default("Crafting Exceptional Spaces Since 2018"),
  paragraph1: text("paragraph1").notNull().default("Avighna Infra & Interiors has been at the forefront of transforming living and working spaces for over 15 years. Our passion lies in creating environments that are not just visually stunning but also highly functional and tailored to our clients' unique lifestyles."),
  paragraph2: text("paragraph2").notNull().default("We believe every space tells a story. Our team of skilled designers, architects, and craftsmen work collaboratively to bring your vision to life, ensuring every detail reflects your personality and meets the highest standards of quality."),
  paragraph3: text("paragraph3").notNull().default("From initial concept to final execution, we maintain transparent communication and unwavering commitment to timelines. Our in-house manufacturing capabilities allow us to deliver bespoke solutions with uncompromising quality."),
  // Keep old fields for About page specific content
  title: text("title").notNull().default("About Avighna"),
  description: text("description").notNull().default(""),
  mission: text("mission").notNull().default(""),
  vision: text("vision").notNull().default(""),
  image: text("image"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull().default("Palette"),
  image: text("image"),
  features: text("features"), // JSON string for list of feature items
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  role: text("role").notNull(),
  company: text("company"),
  content: text("content").notNull(),
  image: text("image"),
  rating: text("rating").notNull().default("5"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const contactInfo = pgTable("contact_info", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  whatsapp: text("whatsapp").notNull().default("+91 9985558118"),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  latitude: text("latitude").notNull(),
  longitude: text("longitude").notNull(),
  businessHoursWeekday: text("business_hours_weekday").notNull().default("Mon-Fri: 9 AM - 9 PM"),
  businessHoursWeekend: text("business_hours_weekend").notNull().default("Sun: 9 AM - 2 PM"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const footerContent = pgTable("footer_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull().default("Avighna"),
  companyTagline: text("company_tagline").notNull().default("Infra & Interiors"),
  companyDescription: text("company_description").notNull().default(""),
  copyrightText: text("copyright_text").notNull().default("All rights reserved."),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const footerLinks = pgTable("footer_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  href: text("href").notNull(),
  order: text("order").notNull().default("0"),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const aboutMilestones = pgTable("about_milestones", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  year: text("year").notNull(),
  event: text("event").notNull(),
  order: text("order").notNull().default("0"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const aboutValues = pgTable("about_values", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull().default("Award"),
  order: text("order").notNull().default("0"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const headerContent = pgTable("header_content", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  logoPath: text("logo_path").notNull().default("/logo.png"),
  navHome: text("nav_home").notNull().default("Home"),
  navServices: text("nav_services").notNull().default("Services"),
  navProjects: text("nav_projects").notNull().default("Projects"),
  navAbout: text("nav_about").notNull().default("About"),
  navContact: text("nav_contact").notNull().default("Contact"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const headerLinks = pgTable("header_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  label: text("label").notNull(),
  href: text("href").notNull(),
  order: text("order").notNull().default("0"),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const homepageSections = pgTable("homepage_sections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  browseRoomTitle: text("browse_room_title").notNull().default("Browse By Room"),
  browseRoomDesc: text("browse_room_desc").notNull().default("Explore design ideas for every space in your home"),
  browseRoomSubtitle: text("browse_room_subtitle").notNull().default("Get Inspired"),
  featuredProjectsTitle: text("featured_projects_title").notNull().default("Featured Projects"),
  featuredProjectsDesc: text("featured_projects_desc").notNull().default("Explore our collection of stunning interior and construction transformations"),
  howItWorksTitle: text("how_it_works_title").notNull().default("How It Works"),
  howItWorksDesc: text("how_it_works_desc").notNull().default("A simple, transparent process to transform your space"),
  servicesTitle: text("services_title").notNull().default("Our Services"),
  servicesSubtitle: text("services_subtitle").notNull().default("What We Offer"),
  servicesDesc: text("services_desc").notNull().default("Comprehensive interior design and construction services tailored to your unique needs"),
  aboutTitle: text("about_title").notNull().default("Crafting Exceptional Spaces Since 2018"),
  aboutSubtitle: text("about_subtitle").notNull().default("About Us"),
  aboutParagraph1: text("about_paragraph_1").notNull().default("Avighna Infra & Interiors has been at the forefront of transforming living and working spaces for over 15 years. Our passion lies in creating environments that are not just visually stunning but also highly functional and tailored to our clients' unique lifestyles."),
  aboutParagraph2: text("about_paragraph_2").notNull().default("We believe every space tells a story. Our team of skilled designers, architects, and craftsmen work collaboratively to bring your vision to life, ensuring every detail reflects your personality and meets the highest standards of quality."),
  aboutParagraph3: text("about_paragraph_3").notNull().default("From initial concept to final execution, we maintain transparent communication and unwavering commitment to timelines. Our in-house manufacturing capabilities allow us to deliver bespoke solutions with uncompromising quality."),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const howItWorksSteps = pgTable("how_it_works_steps", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stepNumber: text("step_number").notNull(),
  icon: text("icon").notNull().default("MessageSquare"),
  title: text("title").notNull(),
  description: text("description").notNull(),
  order: text("order").notNull().default("0"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const socialLinks = pgTable("social_links", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  icon: text("icon").notNull(),
  isActive: boolean("is_active").notNull().default(true),
  order: text("order").notNull().default("0"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const roomCategories = pgTable("room_categories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  slug: text("slug").notNull(),
  image: text("image"),
  order: text("order").notNull().default("0"),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const homepageAboutHighlights = pgTable("homepage_about_highlights", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  icon: text("icon").notNull().default("Award"),
  label: text("label").notNull(),
  order: text("order").notNull().default("0"),
  isActive: boolean("is_active").notNull().default(true),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const homepageAboutImages = pgTable("homepage_about_images", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  image: text("image").notNull(),
  alt: text("alt").notNull(),
  order: text("order").notNull().default("0"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Insert schemas
export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
});

export const insertCompanyStatsSchema = createInsertSchema(companyStats).omit({
  id: true,
  updatedAt: true,
});

export const insertHeroSchema = createInsertSchema(heroContent).omit({
  id: true,
  updatedAt: true,
});

export const insertAboutSchema = createInsertSchema(aboutContent).omit({
  id: true,
  updatedAt: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  updatedAt: true,
});

export const insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  updatedAt: true,
});

export const insertContactInfoSchema = createInsertSchema(contactInfo).omit({
  id: true,
  updatedAt: true,
});

export const insertFooterSchema = createInsertSchema(footerContent).omit({
  id: true,
  updatedAt: true,
});

export const insertAboutMilestoneSchema = createInsertSchema(aboutMilestones).omit({
  id: true,
  updatedAt: true,
});

export const insertAboutValueSchema = createInsertSchema(aboutValues).omit({
  id: true,
  updatedAt: true,
});

export const insertHeaderSchema = createInsertSchema(headerContent).omit({
  id: true,
  updatedAt: true,
});

export const insertHomepageSectionsSchema = createInsertSchema(homepageSections).omit({
  id: true,
  updatedAt: true,
});

export const insertHowItWorksStepSchema = createInsertSchema(howItWorksSteps).omit({
  id: true,
  updatedAt: true,
});

export const insertSocialLinkSchema = createInsertSchema(socialLinks).omit({
  id: true,
  updatedAt: true,
});

export const insertFooterLinkSchema = createInsertSchema(footerLinks).omit({
  id: true,
  updatedAt: true,
});

export const insertHeaderLinkSchema = createInsertSchema(headerLinks).omit({
  id: true,
  updatedAt: true,
});

export const insertRoomCategorySchema = createInsertSchema(roomCategories).omit({
  id: true,
  updatedAt: true,
});

export const insertHomepageAboutHighlightSchema = createInsertSchema(homepageAboutHighlights).omit({
  id: true,
  updatedAt: true,
});

export const insertHomepageAboutImageSchema = createInsertSchema(homepageAboutImages).omit({
  id: true,
  updatedAt: true,
});

// Types
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;
export type InsertCompanyStats = z.infer<typeof insertCompanyStatsSchema>;
export type CompanyStats = typeof companyStats.$inferSelect;
export type InsertHero = z.infer<typeof insertHeroSchema>;
export type HeroContent = typeof heroContent.$inferSelect;
export type InsertAbout = z.infer<typeof insertAboutSchema>;
export type AboutContent = typeof aboutContent.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;
export type Service = typeof services.$inferSelect;
export type InsertTestimonial = z.infer<typeof insertTestimonialSchema>;
export type Testimonial = typeof testimonials.$inferSelect;
export type InsertContactInfo = z.infer<typeof insertContactInfoSchema>;
export type ContactInfo = typeof contactInfo.$inferSelect;
export type InsertFooter = z.infer<typeof insertFooterSchema>;
export type FooterContent = typeof footerContent.$inferSelect;
export type InsertAboutMilestone = z.infer<typeof insertAboutMilestoneSchema>;
export type AboutMilestone = typeof aboutMilestones.$inferSelect;
export type InsertAboutValue = z.infer<typeof insertAboutValueSchema>;
export type AboutValue = typeof aboutValues.$inferSelect;
export type InsertHeader = z.infer<typeof insertHeaderSchema>;
export type HeaderContent = typeof headerContent.$inferSelect;
export type InsertHomepageSections = z.infer<typeof insertHomepageSectionsSchema>;
export type HomepageSections = typeof homepageSections.$inferSelect;
export type InsertHowItWorksStep = z.infer<typeof insertHowItWorksStepSchema>;
export type HowItWorksStep = typeof howItWorksSteps.$inferSelect;
export type InsertSocialLink = z.infer<typeof insertSocialLinkSchema>;
export type SocialLink = typeof socialLinks.$inferSelect;
export type InsertFooterLink = z.infer<typeof insertFooterLinkSchema>;
export type FooterLink = typeof footerLinks.$inferSelect;
export type InsertHeaderLink = z.infer<typeof insertHeaderLinkSchema>;
export type HeaderLink = typeof headerLinks.$inferSelect;
export type InsertRoomCategory = z.infer<typeof insertRoomCategorySchema>;
export type RoomCategory = typeof roomCategories.$inferSelect;
export type InsertHomepageAboutHighlight = z.infer<typeof insertHomepageAboutHighlightSchema>;
export type HomepageAboutHighlight = typeof homepageAboutHighlights.$inferSelect;
export type InsertHomepageAboutImage = z.infer<typeof insertHomepageAboutImageSchema>;
export type HomepageAboutImage = typeof homepageAboutImages.$inferSelect;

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
