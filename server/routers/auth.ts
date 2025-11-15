import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { publicProcedure, router } from "../_core/trpc";
import { getDb } from "../db";
import { users, credentials } from "../../drizzle/schema";
import { eq } from "drizzle-orm";
import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import { getSessionCookieOptions } from "../_core/cookies";
import { sdk } from "../_core/sdk";
import crypto from "crypto";

// Función simple de hash (en producción usar bcrypt)
function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Almacenamiento temporal en memoria (para desarrollo sin BD)
const memoryStore = new Map<string, { 
  userId: number;
  name: string; 
  email: string; 
  passwordHash: string;
  openId: string;
}>();

let userIdCounter = 1;

export const authRouter = router({
  register: publicProcedure
    .input(
      z.object({
        name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
        email: z.string().email("Email inválido"),
        password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      
      // Intentar usar BD, si no está disponible usar memoria
      if (!db) {
        console.log("[Auth] Using in-memory storage (DB not available)");
        
        // Verificar si el email ya existe en memoria
        if (memoryStore.has(input.email)) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "Este email ya está registrado",
          });
        }

        // Crear openId único
        const openId = `email_${Buffer.from(input.email).toString('base64')}`;
        const userId = userIdCounter++;

        // Guardar en memoria
        memoryStore.set(input.email, {
          userId,
          name: input.name,
          email: input.email,
          passwordHash: hashPassword(input.password),
          openId,
        });

        // Crear sesión
        const sessionToken = await sdk.createSessionToken(openId, {
          name: input.name,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        return {
          success: true,
          message: "¡Cuenta creada exitosamente!",
          user: {
            name: input.name,
            email: input.email,
          },
        };
      }

      try {
        // Verificar si el email ya existe
        const existingCred = await db
          .select()
          .from(credentials)
          .where(eq(credentials.email, input.email))
          .limit(1);

        if (existingCred.length > 0) {
          throw new TRPCError({
            code: "CONFLICT",
            message: "Este email ya está registrado",
          });
        }

        // Crear openId único basado en el email
        const openId = `email_${Buffer.from(input.email).toString('base64')}`;

        // Insertar nuevo usuario
        const [userResult] = await db.insert(users).values({
          openId,
          name: input.name,
          email: input.email,
          loginMethod: "email",
          role: "user",
          lastSignedIn: new Date(),
        });

        // Obtener el ID del usuario insertado
        const userId = userResult.insertId;

        // Guardar credenciales
        await db.insert(credentials).values({
          userId: userId,
          email: input.email,
          passwordHash: hashPassword(input.password),
        });

        // Crear sesión
        const sessionToken = await sdk.createSessionToken(openId, {
          name: input.name,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        return {
          success: true,
          message: "¡Cuenta creada exitosamente!",
          user: {
            name: input.name,
            email: input.email,
          },
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        console.error("[Auth] Register error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Error al crear la cuenta",
        });
      }
    }),

  login: publicProcedure
    .input(
      z.object({
        email: z.string().email("Email inválido"),
        password: z.string().min(1, "La contraseña es requerida"),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const db = await getDb();
      
      // Intentar usar BD, si no está disponible usar memoria
      if (!db) {
        console.log("[Auth] Using in-memory storage for login (DB not available)");
        
        // Buscar en memoria
        const user = memoryStore.get(input.email);
        
        if (!user) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Email o contraseña incorrectos",
          });
        }

        // Verificar contraseña
        if (!verifyPassword(input.password, user.passwordHash)) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Email o contraseña incorrectos",
          });
        }

        // Crear sesión
        const sessionToken = await sdk.createSessionToken(user.openId, {
          name: user.name,
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        return {
          success: true,
          message: "¡Bienvenido de vuelta!",
          user: {
            name: user.name,
            email: user.email,
          },
        };
      }

      try {
        // Buscar credenciales por email
        const credResult = await db
          .select()
          .from(credentials)
          .where(eq(credentials.email, input.email))
          .limit(1);

        if (credResult.length === 0) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Email o contraseña incorrectos",
          });
        }

        const credential = credResult[0];

        // Verificar contraseña
        if (!verifyPassword(input.password, credential.passwordHash)) {
          throw new TRPCError({
            code: "UNAUTHORIZED",
            message: "Email o contraseña incorrectos",
          });
        }

        // Buscar usuario por ID
        const userResult = await db
          .select()
          .from(users)
          .where(eq(users.id, credential.userId))
          .limit(1);

        if (userResult.length === 0) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            message: "Error al buscar usuario",
          });
        }

        const user = userResult[0];

        // Actualizar última conexión
        await db
          .update(users)
          .set({ lastSignedIn: new Date() })
          .where(eq(users.id, user.id));

        // Crear sesión
        const sessionToken = await sdk.createSessionToken(user.openId, {
          name: user.name || "",
          expiresInMs: ONE_YEAR_MS,
        });

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie(COOKIE_NAME, sessionToken, {
          ...cookieOptions,
          maxAge: ONE_YEAR_MS,
        });

        return {
          success: true,
          message: "¡Bienvenido de vuelta!",
          user: {
            name: user.name,
            email: user.email,
          },
        };
      } catch (error) {
        if (error instanceof TRPCError) {
          throw error;
        }
        console.error("[Auth] Login error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Error al iniciar sesión",
        });
      }
    }),

  me: publicProcedure.query(({ ctx }) => ctx.user),

  logout: publicProcedure.mutation(({ ctx }) => {
    const cookieOptions = getSessionCookieOptions(ctx.req);
    ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
    return {
      success: true,
    };
  }),
});
