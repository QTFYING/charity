import { Database } from "bun:sqlite";

// 1. 初始化 (如果文件不存在会自动创建)
const db = new Database("mydb.sqlite", { create: true });

// 2. 架构师优化：开启 WAL 模式 (生产环境必备)
// 参考 SQLite 文档 [1]：这能显著提升并发性能
db.run("PRAGMA journal_mode = WAL;");
db.run("PRAGMA synchronous = NORMAL;"); // 在数据安全和性能之间取得平衡

// 3. 建表 (幂等操作)
db.run(`
  CREATE TABLE IF NOT EXISTS usage_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    path TEXT,
    duration REAL,
    created_at INTEGER
  )
`);

// 4. 高性能写入：预编译语句 (Prepared Statement)
// 编译 SQL 只需要一次，后续执行只需填充参数。防止 SQL 注入 + 提升速度。
const insertLog = db.prepare(
  "INSERT INTO usage_logs (path, duration, created_at) VALUES ($path, $duration, $created_at)",
);

// 5. 批量事务 (Transaction)
// 将多次写入合并为一次磁盘 IO
export interface Log {
  $path: string;
  $duration: number;
  $created_at: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const batchInsert = db.transaction((logs: any[]) => {
  for (const log of logs) {
    insertLog.run(log);
  }
  return logs.length;
});

export { batchInsert, db, insertLog };
