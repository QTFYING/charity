import { $ } from "bun";

// 1. 像写 Bash 一样写 TS
await $`echo "🚀 Starting release process..."`;

// 2. 获取输出 (text)
// 这里我们模拟获取 git commit hash
const commitHash = await $`git rev-parse --short HEAD`.text();
console.log(`Commit: ${commitHash.trim()}`);

// 3. 管道操作与错误处理
// 如果命令失败（exit code != 0），Bun 会自动抛出异常，无需手动检查 if (err)
try {
  await $`mkdir -p dist`;
  await $`ls -la src/*.ts`.pipe($`wc -l`); // 管道操作
} catch (err) {
  console.error("Build failed:", err);
}