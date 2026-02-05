import { swagger } from "@elysiajs/swagger";
import { Elysia } from "elysia";

const app = new Elysia()
  .use(
    swagger({
      documentation: {
        info: { title: "Bun Arch Course API", version: "1.0.0" },
      },
    }),
  )
  .get("/", () => "Hello World")

  .listen(Bun.env.PORT || 3000);

console.log(`🦊 Elysia is running at ${app.server?.url}`);

export type App = typeof app;
