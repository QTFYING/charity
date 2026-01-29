import { Elysia } from "elysia";
import { logger } from "./src/plugins/logger";

const app = new Elysia()
    .use(logger)
    .get("/", () => "Hello World")
    .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.url}`);

export type App = typeof app;