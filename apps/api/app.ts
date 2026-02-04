import { swagger } from "@elysiajs/swagger";
import { Elysia, t } from "elysia";
import { logger } from "./src/plugins/logger";

const app = new Elysia()
  .use(logger)
  .use(
    swagger({
      documentation: {
        info: { title: "Bun Arch Course API", version: "1.0.0" },
      },
    }),
  )
  .get("/", () => "Hello World")
  .post("/sign-in", ({ body }) => body, {
    body: t.Object({
      username: t.String(),
      password: t.String(),
    }),
    detail: {
      summary: "登录",
      description: "登录接口",
    },
  })
  .listen(Bun.env.PORT || 3000);

console.log(`🦊 Elysia is running at ${app.server?.url}`);

export type App = typeof app;
