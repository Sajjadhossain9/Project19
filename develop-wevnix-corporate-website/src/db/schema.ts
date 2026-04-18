// Wevnix database schema
import { pgTable, serial, varchar, text, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";

export const pricingPlans = pgTable("pricing_plans", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  nameEn: varchar("name_en", { length: 100 }).notNull(),
  nameBn: varchar("name_bn", { length: 100 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(), // web, app, ecommerce, etc
  priceBdt: integer("price_bdt").notNull(),
  originalPriceBdt: integer("original_price_bdt"),
  featuresEn: jsonb("features_en").$type<string[]>().notNull(),
  featuresBn: jsonb("features_bn").$type<string[]>().notNull(),
  popular: boolean("popular").default(false),
  sortOrder: integer("sort_order").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  titleEn: varchar("title_en", { length: 150 }).notNull(),
  titleBn: varchar("title_bn", { length: 150 }).notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionBn: text("description_bn").notNull(),
  icon: varchar("icon", { length: 50 }).notNull(),
  category: varchar("category", { length: 50 }),
});

export const solutions = pgTable("solutions", {
  id: serial("id").primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  titleEn: varchar("title_en", { length: 150 }).notNull(),
  titleBn: varchar("title_bn", { length: 150 }).notNull(),
  descriptionEn: text("description_en").notNull(),
  descriptionBn: text("description_bn").notNull(),
  featuresEn: jsonb("features_en").$type<string[]>(),
  featuresBn: jsonb("features_bn").$type<string[]>(),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  url: varchar("url", { length: 300 }).notNull(),
  descriptionEn: text("description_en"),
  descriptionBn: text("description_bn"),
  imageUrl: varchar("image_url", { length: 500 }),
  tags: jsonb("tags").$type<string[]>(),
  featured: boolean("featured").default(true),
});

export const faqs = pgTable("faqs", {
  id: serial("id").primaryKey(),
  questionEn: text("question_en").notNull(),
  questionBn: text("question_bn").notNull(),
  answerEn: text("answer_en").notNull(),
  answerBn: text("answer_bn").notNull(),
  category: varchar("category", { length: 50 }),
  sortOrder: integer("sort_order").default(0),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 200 }),
  phone: varchar("phone", { length: 50 }).notNull(),
  service: varchar("service", { length: 100 }),
  message: text("message"),
  source: varchar("source", { length: 50 }).default("contact"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const admins = pgTable("admins", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 200 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  name: varchar("name", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export type PricingPlan = typeof pricingPlans.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Solution = typeof solutions.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Faq = typeof faqs.$inferSelect;
export type Lead = typeof leads.$inferSelect;