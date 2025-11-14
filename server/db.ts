import { eq, or, desc, asc, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, couples, moments, drawings, diaryEntries, calendarEvents, privateRooms, customizations } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Couple queries
 */
export async function getCoupleByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(couples)
    .where(
      or(
        eq(couples.userId1, userId),
        eq(couples.userId2, userId)
      )
    )
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function createCouple(userId1: number, userId2: number, coupleCode: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(couples).values({
    userId1,
    userId2,
    coupleCode,
  });
  
  return result;
}

/**
 * Moments queries
 */
export async function getMomentsByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(moments)
    .where(eq(moments.coupleId, coupleId))
    .orderBy(desc(moments.createdAt));
}

export async function createMoment(coupleId: number, title: string, description: string | null, createdBy: number, type: string = "photo") {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(moments).values({
    coupleId,
    title,
    description,
    createdBy,
    type,
  });
  
  return result;
}

/**
 * Drawings queries
 */
export async function getDrawingsByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(drawings)
    .where(eq(drawings.coupleId, coupleId))
    .orderBy(desc(drawings.createdAt));
}

export async function createDrawing(coupleId: number, drawingData: string, title: string | null, createdBy: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(drawings).values({
    coupleId,
    drawingData,
    title,
    createdBy,
  });
  
  return result;
}

/**
 * Diary entries queries
 */
export async function getDiaryEntriesByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(diaryEntries)
    .where(eq(diaryEntries.coupleId, coupleId))
    .orderBy(desc(diaryEntries.entryDate));
}

export async function createDiaryEntry(coupleId: number, title: string, content: string, mood: string | null, createdBy: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(diaryEntries).values({
    coupleId,
    title,
    content,
    mood,
    createdBy,
  });
  
  return result;
}

/**
 * Calendar events queries
 */
export async function getCalendarEventsByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(calendarEvents)
    .where(eq(calendarEvents.coupleId, coupleId))
    .orderBy(asc(calendarEvents.eventDate));
}

export async function createCalendarEvent(coupleId: number, title: string, description: string | null, eventDate: Date, eventType: string, createdBy: number, reminder: number = 1) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(calendarEvents).values({
    coupleId,
    title,
    description,
    eventDate,
    eventType,
    createdBy,
    reminder,
  });
  
  return result;
}

/**
 * Private rooms queries
 */
export async function getPrivateRoomsByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(privateRooms)
    .where(eq(privateRooms.coupleId, coupleId))
    .orderBy(desc(privateRooms.createdAt));
}

export async function createPrivateRoom(coupleId: number, roomName: string, description: string | null, roomType: string) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(privateRooms).values({
    coupleId,
    roomName,
    description,
    roomType,
  });
  
  return result;
}

/**
 * Customizations queries
 */
export async function getCustomizationsByCouple(coupleId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(customizations)
    .where(eq(customizations.coupleId, coupleId));
}

export async function createCustomization(coupleId: number, themeName: string, primaryColor: string | null, secondaryColor: string | null, accentColor: string | null) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.insert(customizations).values({
    coupleId,
    themeName,
    primaryColor,
    secondaryColor,
    accentColor,
  });
  
  return result;
}

/**
 * Statistics queries
 */
export async function getCoupleStatistics(coupleId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const momentCount = await db
    .select({ count: sql`COUNT(*)` })
    .from(moments)
    .where(eq(moments.coupleId, coupleId));
  
  const drawingCount = await db
    .select({ count: sql`COUNT(*)` })
    .from(drawings)
    .where(eq(drawings.coupleId, coupleId));
  
  const diaryCount = await db
    .select({ count: sql`COUNT(*)` })
    .from(diaryEntries)
    .where(eq(diaryEntries.coupleId, coupleId));
  
  const eventCount = await db
    .select({ count: sql`COUNT(*)` })
    .from(calendarEvents)
    .where(eq(calendarEvents.coupleId, coupleId));
  
  return {
    moments: Number(momentCount[0]?.count || 0),
    drawings: Number(drawingCount[0]?.count || 0),
    diaryEntries: Number(diaryCount[0]?.count || 0),
    events: Number(eventCount[0]?.count || 0),
  };
}
