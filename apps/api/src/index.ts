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

  .listen({
    port: Bun.env.PORT || 3000,
    tls: {
      cert: await Bun.file("certs/localhost.pem").text(),
      key: await Bun.file("certs/localhost-key.pem").text(),
    },
  });

console.log(`🦊 Elysia is running at ${app.server?.url}`);

export type App = typeof app;
