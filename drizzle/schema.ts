import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm"; // <--- ESTO FALTABA

// --- Tabla de Usuarios (Ya existía) ---
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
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

// --- Tabla de Newsletter (Ya existía) ---
export const newsletters = mysqlTable("newsletters", {
  id: int("id").autoincrement().primaryKey(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  subscribedAt: timestamp("subscribedAt").defaultNow().notNull(),
  unsubscribedAt: timestamp("unsubscribedAt"),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = typeof newsletters.$inferInsert;

// --- Tabla de Credenciales para Email/Password ---
export const credentials = mysqlTable("credentials", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("user_id").notNull(),
  email: varchar("email", { length: 320 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export type Credential = typeof credentials.$inferSelect;
export type InsertCredential = typeof credentials.$inferInsert;

// --- TUS NUEVAS TABLAS (Corregidas para MySQL) --- 📖 🎨

// 1. Diario
export const diaryEntries = mysqlTable("diary_entries", {
  id: int("id").autoincrement().primaryKey(), // Usamos int y autoincrement
  userId: int("user_id").notNull(),
  title: text("title"),
  content: text("content").notNull(),
  mood: varchar("mood", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow(),
});

// 2. Pizarra
export const drawings = mysqlTable("drawings", {
  id: int("id").autoincrement().primaryKey(), // Usamos int y autoincrement
  userId: int("user_id").notNull(),
  imageData: text("image_data").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// 3. Relaciones
export const credentialRelations = relations(credentials, ({ one }) => ({
  user: one(users, {
    fields: [credentials.userId],
    references: [users.id],
  }),
}));

export const diaryRelations = relations(diaryEntries, ({ one }) => ({
  author: one(users, {
    fields: [diaryEntries.userId],
    references: [users.id],
  }),
}));

export const drawingRelations = relations(drawings, ({ one }) => ({
  artist: one(users, {
    fields: [drawings.userId],
    references: [users.id],
  }),
}));