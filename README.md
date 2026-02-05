# Charity Monorepo 慈善项目

本项目采用现代化的 Monorepo 架构管理，集成了 API 服务、后台管理系统、移动端 H5 以及官方网站。

## 🏗 项目结构

| 目录         | 服务名称      | 技术栈                                       | 端口   | 说明                              |
| :----------- | :------------ | :------------------------------------------- | :----- | :-------------------------------- |
| `apps/api`   | **后端 API**  | [ElysiaJS](https://elysiajs.com/) + Bun      | `3000` | 高性能后端服务，支持 Swagger 文档 |
| `apps/admin` | **后台管理**  | React 18 + [Ant Design](https://ant.design/) | `5173` | 企业级后台管理系统                |
| `apps/h5`    | **移动端 H5** | React 18 + [NutUI](https://nutui.jd.com/)    | `5174` | 面向 C 端用户的移动端网页         |
| `apps/web`   | **官方网站**  | Vue 3 + TypeScript                           | `5175` | 响应式官方门户网站                |

> **注意**: 端口号可能会根据启动顺序自动递增（由 Vite 管理）。

## 🚀 技术亮点

- **全栈 TypeScript**: 前后端共享类型定义，开发体验极佳。
- **本地 HTTPS**: 集成 `mkcert`，全线服务支持 HTTP/2 和安全上下文（Secure Context）。
- **统一依赖管理**: 使用 `bun` workspaces 管理依赖，节省磁盘空间，安装速度极快。
- **构建工具**: 所有前端项目均采用 [Vite](https://vitejs.dev/)，极速冷启动。

## 🛠 快速开始

### 1. 环境准备

确保本机已安装 [Bun](https://bun.sh/) 和 [mkcert](https://github.com/FiloSottile/mkcert)。

```bash
# 安装 mkcert (macOS)
brew install mkcert nss

# 生成并信任根证书
mkcert -install
```

### 2. 初始化项目

```bash
# 1. 安装依赖
bun install

# 2. 生成本地 HTTPS 证书（一次性）
# 证书将生成在 apps/api/certs 目录下，供所有服务共享
mkdir -p apps/api/certs
cd apps/api/certs
mkcert localhost
cd ../../..
```

> **常见问题**: 如果遇到权限错误（EACCES），请运行修复命令：
> `sudo chown -R $(whoami) .`

### 3. 启动服务

您可以选择启动所有服务，或单独启动某个服务。

```bash
# 启动所有服务 (API + Admin + H5 + Web)
bun run dev

# 单独启动后端
bun run dev:api

# 单独启动前端
bun run dev:h5    # 移动端
bun run dev:web   # 官网
cd apps/admin && bun run dev # 后台
```

## 🔒 HTTPS 配置

本项目默认启用了 HTTPS。

- 证书位置: `apps/api/certs/localhost.pem`
- 配置方式:
  - **API**: 在 `src/index.ts` 中加载证书。
  - **前端**: 在 `vite.config.ts` 中通过 `server.https` 引用共享证书。

## 📦 常用命令

- `bun install`: 安装所有依赖
- `bun run lint`: 运行 ESLint 检查
- `bun run format`: 使用 Prettier 格式化代码
