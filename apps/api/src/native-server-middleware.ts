export const businessHandler = async (req: Request): Promise<Response> => {
  const url = new URL(req.url);

  // 模拟耗时操作
  if (url.pathname === "/slow") {
    await Bun.sleep(100); // 睡 100ms
    return new Response("I am slow");
  }

  if (url.pathname === "/") {
    return new Response("Home Page");
  }

  return new Response("Not Found", { status: 404 });
};


export const withTimingLogger = (next: (req: Request) => Promise<Response>) => {
  return async (req: Request): Promise<Response> => {
    // A. 前置逻辑 (Pre-processing)
    const start = performance.now();
    const method = req.method;
    const url = new URL(req.url).pathname;

    // B. 执行业务逻辑 (类似于 Koa 的 await next())
    const response = await next(req);

    // C. 后置逻辑 (Post-processing)
    const duration = (performance.now() - start).toFixed(2);
    const status = response.status;

    // 打印日志: [GET] /path - 200 (12.34ms)
    console.log(`[${method}] ${url} - ${status} (${duration}ms)`);

    // D. 返回响应
    return response;
  };
};

Bun.serve({
  port: 3000,
  fetch: withTimingLogger(businessHandler),
});

console.log("🦊 Native Server with Middleware running at http://localhost:3000");