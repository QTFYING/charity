import { Elysia, t } from "elysia";
import { logger } from "./src/plugins/logger";

const app = new Elysia()
    .use(logger)
    .get("/", () => "Hello World")
    .post('/sign-in', ({ body }) => body, {
        body: t.Object({
            username: t.String(),
            password: t.String()
        })
    })
    .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.url}`);

export type App = typeof app;