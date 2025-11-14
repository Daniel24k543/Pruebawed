import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { eq } from "drizzle-orm";
import { newsletters } from "../../drizzle/schema";

export const newsletterRouter = router({
  subscribe: publicProcedure
    .input(
      z.object({
        email: z.string().email("Email inválido"),
        name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
      })
    )
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        // Check if email already exists
        const existing = await db
          .select()
          .from(newsletters)
          .where(eq(newsletters.email, input.email))
          .limit(1);

        if (existing.length > 0) {
          return {
            success: false,
            message: "Este email ya está suscrito",
          };
        }

        // Insert new subscriber
        await db.insert(newsletters).values({
          email: input.email,
          name: input.name,
          subscribedAt: new Date(),
          isActive: 1,
        });

        return {
          success: true,
          message: "¡Suscripción exitosa! Gracias por unirte a DuoLove",
        };
      } catch (error) {
        console.error("Newsletter subscription error:", error);
        throw new Error("Error al suscribirse al newsletter");
      }
    }),

  unsubscribe: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ input }) => {
      const db = await getDb();
      if (!db) {
        throw new Error("Database not available");
      }

      try {
        await db
          .update(newsletters)
          .set({ isActive: 0, unsubscribedAt: new Date() })
          .where(eq(newsletters.email, input.email));

        return { success: true, message: "Te has desuscrito correctamente" };
      } catch (error) {
        console.error("Unsubscribe error:", error);
        throw new Error("Error al desuscribirse");
      }
    }),

  getStats: publicProcedure.query(async () => {
    const db = await getDb();
    if (!db) {
      return { totalSubscribers: 0, activeSubscribers: 0 };
    }

    try {
      const result = await db
        .select({
          total: newsletters.id,
          active: newsletters.isActive,
        })
        .from(newsletters);

      const totalSubscribers = result.length;
      const activeSubscribers = result.filter((r) => r.active).length;

      return {
        totalSubscribers,
        activeSubscribers,
      };
    } catch (error) {
      console.error("Stats error:", error);
      return { totalSubscribers: 0, activeSubscribers: 0 };
    }
  }),
});
