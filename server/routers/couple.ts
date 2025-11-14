import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  getCoupleByUserId,
  createCouple,
  getMomentsByCouple,
  createMoment,
  getDrawingsByCouple,
  createDrawing,
  getDiaryEntriesByCouple,
  createDiaryEntry,
  getCalendarEventsByCouple,
  createCalendarEvent,
  getPrivateRoomsByCouple,
  createPrivateRoom,
  getCustomizationsByCouple,
  createCustomization,
  getCoupleStatistics,
} from "../db";

const generateCoupleCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

export const coupleRouter = router({
  // Get or create couple for current user
  getOrCreate: protectedProcedure.mutation(async ({ ctx }) => {
    const couple = await getCoupleByUserId(ctx.user.id);
    if (couple) {
      return couple;
    }
    
    // Create a new couple (waiting for partner to join)
    const coupleCode = generateCoupleCode();
    await createCouple(ctx.user.id, ctx.user.id, coupleCode);
    
    const newCouple = await getCoupleByUserId(ctx.user.id);
    return newCouple;
  }),

  // Get current couple
  getCurrent: protectedProcedure.query(async ({ ctx }) => {
    return await getCoupleByUserId(ctx.user.id);
  }),

  // Get couple statistics
  getStatistics: protectedProcedure.query(async ({ ctx }) => {
    const couple = await getCoupleByUserId(ctx.user.id);
    if (!couple) return null;
    return await getCoupleStatistics(couple.id);
  }),

  // Moments
  moments: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getMomentsByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          type: z.enum(["photo", "drawing", "memory"]).default("photo"),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createMoment(
          couple.id,
          input.title,
          input.description || null,
          ctx.user.id,
          input.type
        );
      }),
  }),

  // Drawings
  drawings: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getDrawingsByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          drawingData: z.string(),
          title: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createDrawing(
          couple.id,
          input.drawingData,
          input.title || null,
          ctx.user.id
        );
      }),
  }),

  // Diary entries
  diary: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getDiaryEntriesByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          content: z.string().min(1),
          mood: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createDiaryEntry(
          couple.id,
          input.title,
          input.content,
          input.mood || null,
          ctx.user.id
        );
      }),
  }),

  // Calendar events
  calendar: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getCalendarEventsByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          description: z.string().optional(),
          eventDate: z.date(),
          eventType: z.enum(["anniversary", "birthday", "date", "holiday"]),
          reminder: z.number().default(1),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createCalendarEvent(
          couple.id,
          input.title,
          input.description || null,
          input.eventDate,
          input.eventType,
          ctx.user.id,
          input.reminder
        );
      }),
  }),

  // Private rooms
  rooms: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getPrivateRoomsByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          roomName: z.string().min(1),
          description: z.string().optional(),
          roomType: z.enum(["chat", "gallery", "notes", "memories"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createPrivateRoom(
          couple.id,
          input.roomName,
          input.description || null,
          input.roomType
        );
      }),
  }),

  // Customizations
  customizations: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const couple = await getCoupleByUserId(ctx.user.id);
      if (!couple) return [];
      return await getCustomizationsByCouple(couple.id);
    }),

    create: protectedProcedure
      .input(
        z.object({
          themeName: z.enum(["Christmas", "Winter", "Romantic", "Golden"]),
          primaryColor: z.string().optional(),
          secondaryColor: z.string().optional(),
          accentColor: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const couple = await getCoupleByUserId(ctx.user.id);
        if (!couple) throw new Error("No couple found");
        
        return await createCustomization(
          couple.id,
          input.themeName,
          input.primaryColor || null,
          input.secondaryColor || null,
          input.accentColor || null
        );
      }),
  }),
});
