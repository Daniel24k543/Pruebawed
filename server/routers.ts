import { systemRouter } from "./_core/systemRouter";
import { router } from "./_core/trpc";
import { newsletterRouter } from "./routers/newsletter";
import { authRouter } from "./routers/auth";

export const appRouter = router({
  system: systemRouter,
  auth: authRouter,
  newsletter: newsletterRouter,
});

export type AppRouter = typeof appRouter;
