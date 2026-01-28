import { $ } from "bun";

const start = performance.now();

// 1. 清理
console.log("🧹 Cleaning dist...");
await $`rm -rf dist`;
await $`mkdir dist`;

// 2. 扫描 packages
// 此时我们用 Node API 扫描目录，或者用 Bun 的 Glob (Bun.Glob)
// 这里为了简单，假设我们要构建 packages/backend 和 packages/frontend
const packages = ["backend", "frontend"];

// 3. 并行构建
console.log("🏗️ Building packages...");
const buildResults = await Promise.all(
  packages.map(async (pkg) => {
    try {
      // 模拟进入目录构建
      await $`echo "Building ${pkg}..."`;
      // 实际场景可能是: await $`cd packages/${pkg} && bun run build`;
      return { package: pkg, status: "success" };
    } catch (e) {
      return { package: pkg, status: "failed" };
    }
  })
);

// 4. 写入报告
const report = {
  timestamp: Date.now(),
  duration: performance.now() - start,
  results: buildResults
};

await Bun.write("dist/build-report.json", JSON.stringify(report, null, 2));

console.log(`✅ Build complete in ${report.duration.toFixed(2)}ms`);
