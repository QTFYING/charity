const pkg = await Bun.file("./package.json").json();
console.log(`Current Project: ${pkg.name}`);

// 2. 写入：返回 Promise<bytesWritten>
// 能够直接写入 String, Blob, ArrayBuffer, Response 等
const bytes = await Bun.write(
  "./version.txt",
  `Version: ${pkg.version}\nBuild Time: ${Date.now()}`
);

console.log(`Wrote ${bytes} bytes to version.txt`);