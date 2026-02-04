import type { ErrorLike } from "bun";
import { insertLog } from "./db"; // 引入 SQLite
// import { uploadFile } from "./storage"; // 引入 S3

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
      try {
        // 1. 解析 FormData (Bun 原生支持)
        const formdata = await req.formData();
        const file = formdata.get("avatar");

        if (!(file instanceof File)) {
          return new Response("No file uploaded", { status: 400 });
        }

        // 2. 模拟上传 S3 (这里暂用写本地文件演示，逻辑一致)
        const filename = `uploads/${Date.now()}_${file.name}`;
        await Bun.write(filename, file);
        // await s3.file(filename).write(file) ⬅️  如果是 S3，就是

        // 3. 写入 SQLite 元数据
        insertLog.run({
          $path: filename,
          $duration: 0,
          $created_at: Date.now(),
        });

        return Response.json({ status: "success", path: filename });
      } catch {
        return new Response("Upload failed", { status: 500 });
      }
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
