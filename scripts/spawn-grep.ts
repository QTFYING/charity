/**
 * 场景一：全量缓冲 (Buffer/Text)
 * 适用场景：输出内容较少（如读取配置、Grep 搜索结果），希望一次性拿到字符串
*/

// 示例：使用 grep 搜索当前目录下包含 "version" 的行
const proc = Bun.spawn(["grep", "-r", "version", "."], {
  cwd: "./",        // 指定工作目录
  stdin: "inherit", // 继承父进程的标准输入
  stdout: "pipe",   // 捕获标准输出
});

// 🔥 架构师技巧：利用 Response API 直接转换流
// Bun 的 stdout 是标准的 ReadableStream，所以可以直接喂给 Response
const output = await new Response(proc.stdout).text();

console.log("--- 📊 Grep Search Results ---");
console.log(output.trim() || "No matches found.");


/**
 * 场景二：流式处理 (Streaming)
 * 适用场景：处理 GB 级日志 (huge-log.txt)、实时数据管道。此方式内存占用极低，因为数据是分块（Chunk）进入内存的，处理完即释放。
*/

// 示例：模拟读取一个巨大的日志文件
const fileProc = Bun.spawn(["cat", "huge-log.txt"], {
  stdout: "pipe",
});

console.log("--- 🌊 Streaming Output ---");

const decoder = new TextDecoder();

// ✅ 架构师写法：利用 Async Iterator 消费流
// chunk 类型为 Uint8Array (二进制数据)
for await (const chunk of fileProc.stdout) {
  // 业务逻辑层：在这里处理数据块
  // 例如：实时写入数据库、WebSocket 推送、或正则匹配
  const textChunk = decoder.decode(chunk);

  console.log(`[Chunk Received] Size: ${chunk.length} bytes`);
  // console.log(textChunk); // 根据需要打印内容
}

// 等待进程完全退出（可选，但在脚本中是好习惯）
await fileProc.exited;
console.log("--- Stream Finished ---");
