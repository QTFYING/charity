import type { ErrorLike } from "bun";

const server = Bun.serve({
  port: 3000,

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response("Home Page");
    }

    if (url.pathname === "/json") {
      return Response.json({ msg: "Hello from Native Bun", time: Date.now() });
    }

    if (req.method === "POST" && url.pathname === "/upload") {
      const filePath = "./uploaded-file.dat";
      const reqBody = await req.arrayBuffer();
      await Bun.write(filePath, reqBody);
      const file = Bun.file(filePath);
      return new Response(`Saved ${file.size} bytes`);
    }

    return new Response("Not Found", { status: 404 });
  },

  // 4. 错误处理
  error(error: ErrorLike) {
    return new Response(`<pre>${error}\n${error.stack}</pre>`, {
      headers: { "Content-Type": "text/html" },
    });
  },
});

console.log(`🦊 Native Server running at ${server.url}`);