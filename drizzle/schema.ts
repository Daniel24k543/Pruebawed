import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Couples table - Represents a couple relationship
 */
export const couples = mysqlTable("couples", {
  id: int("id").autoincrement().primaryKey(),
  userId1: int("userId1").notNull().references(() => users.id),
  userId2: int("userId2").notNull().references(() => users.id),
  coupleCode: varchar("coupleCode", { length: 16 }).notNull().unique(),
  nickname1: varchar("nickname1", { length: 100 }),
  nickname2: varchar("nickname2", { length: 100 }),
  startDate: timestamp("startDate"),
  theme: varchar("theme", { length: 50 }).default("default"),
  isPrivate: int("isPrivate").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Couple = typeof couples.$inferSelect;
export type InsertCouple = typeof couples.$inferInsert;

/**
 * Moments table - Shared moments/memories between couples
 */
export const moments = mysqlTable("moments", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: text("imageUrl"),
  type: varchar("type", { length: 50 }).default("photo"), // photo, drawing, memory
  createdBy: int("createdBy").notNull().references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Moment = typeof moments.$inferSelect;
export type InsertMoment = typeof moments.$inferInsert;

/**
 * Drawings table - Shared whiteboard drawings
 */
export const drawings = mysqlTable("drawings", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  drawingData: text("drawingData").notNull(), // JSON string of drawing strokes
  title: varchar("title", { length: 255 }),
  createdBy: int("createdBy").notNull().references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Drawing = typeof drawings.$inferSelect;
export type InsertDrawing = typeof drawings.$inferInsert;

/**
 * Diary entries table - Couple's diary/journal
 */
export const diaryEntries = mysqlTable("diary_entries", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  mood: varchar("mood", { length: 50 }), // happy, sad, excited, romantic, etc
  createdBy: int("createdBy").notNull().references(() => users.id),
  entryDate: timestamp("entryDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type DiaryEntry = typeof diaryEntries.$inferSelect;
export type InsertDiaryEntry = typeof diaryEntries.$inferInsert;

/**
 * Calendar events table - Important dates and anniversaries
 */
export const calendarEvents = mysqlTable("calendar_events", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  eventDate: timestamp("eventDate").notNull(),
  eventType: varchar("eventType", { length: 50 }).notNull(), // anniversary, birthday, date, holiday
  reminder: int("reminder").default(1), // days before event
  createdBy: int("createdBy").notNull().references(() => users.id),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CalendarEvent = typeof calendarEvents.$inferSelect;
export type InsertCalendarEvent = typeof calendarEvents.$inferInsert;

/**
 * Private rooms table - Exclusive spaces for couples
 */
export const privateRooms = mysqlTable("private_rooms", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  roomName: varchar("roomName", { length: 255 }).notNull(),
  description: text("description"),
  roomType: varchar("roomType", { length: 50 }).notNull(), // chat, gallery, notes, memories
  isActive: int("isActive").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type PrivateRoom = typeof privateRooms.$inferSelect;
export type InsertPrivateRoom = typeof privateRooms.$inferInsert;

/**
 * Customizations table - Theme and personalization settings
 */
export const customizations = mysqlTable("customizations", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  themeName: varchar("themeName", { length: 100 }).notNull(), // Christmas, Winter, Romantic, Golden
  primaryColor: varchar("primaryColor", { length: 7 }), // hex color
  secondaryColor: varchar("secondaryColor", { length: 7 }),
  accentColor: varchar("accentColor", { length: 7 }),
  backgroundImage: text("backgroundImage"),
  isActive: int("isActive").default(1),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Customization = typeof customizations.$inferSelect;
export type InsertCustomization = typeof customizations.$inferInsert;

/**
 * Features table - Track which features are being used
 */
export const features = mysqlTable("features", {
  id: int("id").autoincrement().primaryKey(),
  coupleId: int("coupleId").notNull().references(() => couples.id),
  featureName: varchar("featureName", { length: 100 }).notNull(),
  usageCount: int("usageCount").default(0),
  lastUsed: timestamp("lastUsed"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Feature = typeof features.$inferSelect;
export type InsertFeature = typeof features.$inferInsert;