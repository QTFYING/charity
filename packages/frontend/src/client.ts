import { treaty } from '@elysiajs/eden';
// 关键点：这是 纯类型导入 (import type)
// 只要我们在 Monorepo 配置了 dependencies，这里就能直接找到
import type { App } from '@app/backend/src/app';

// 初始化 Eden Treaty 客户端
// 泛型 <App> 告诉它后端的形状
export const client = treaty<App>('localhost:3000');