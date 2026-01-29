import { Elysia } from "elysia";

export const logger = (app: Elysia) =>
  app
    .derive(() => ({ start: performance.now() }))

    .onAfterHandle(({ request, set, start }) => {
      const duration = (performance.now() - start).toFixed(2);
      console.log(`[${request.method}] ${request.url} - ${set.status} (${duration}ms)`);
    });