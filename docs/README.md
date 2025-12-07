# Monorepo 脚手架（可复制模板 + 快速上手）

> 目标：从现有 PdProject 提炼一套可复用骨架，复制即可起新项目；保留核心约定（oRPC、Cookie+Redis 认证、数据库审计字段、国内镜像、Docker 支撑）。

脚手架模板与文档统一放在 `scaffold/`：`scaffold/template` 为可复制模板，`scaffold/docs` 存放说明与验证指南。

## 1. 目录骨架

复制 `scaffold/template/` 后的结构（可按需删除不需要的 app）：

```
scaffold/template/
├── apps/
│   ├── api/          # Hono + oRPC/tRPC 服务入口
│   ├── web/          # Next.js 前台（可选）
│   └── admin/        # Next.js 管理后台（可选）
├── packages/
│   ├── db/           # Prisma schema 与 client 生成位（示例）
│   ├── ui/           # UI 组件占位（可接 shadcn/ui）
│   ├── validation/   # Zod schema
│   └── types/        # 共享类型
├── package.json      # 根脚本：dev/build/lint/test/db
├── pnpm-workspace.yaml
├── turbo.json
├── tsconfig.base.json
├── env.template      # 环境变量模板
├── Dockerfile        # 最小生产镜像示例
└── docker-compose.yml# 本地依赖（Postgres/Redis/MinIO 等，可裁剪）
```

## 2. 栈与关键约定

- 包管理与构建：pnpm + Turborepo，workspace = `apps/*`, `packages/*`.
- 认证：基于 Cookie；访问令牌存 Redis；登录设置 Cookie，登出清空 Cookie。
- oRPC/tRPC：前端调用使用 procedure path（如 `/api/orpc/web/aiHealth/getHealthProfile`）而非路由 path。
- 数据库：所有表需 `created_by`, `updated_by` 字段（审计必备）。
- 环境：依赖 `env.template` → `.env`；包含 Postgres/Redis/MinIO/邮件等默认端口。
- 国内镜像：推荐 `registry.npmmirror.com`。
- Docker：`docker-compose.yml` 负责基础设施；应用容器可按需启用。
- Lint/TypeScript：统一 `tsconfig.base.json` 路径别名，`eslint`/`prettier` 由 `packages/config` 提供。

## 3. 模板文件速览

- `package.json`：根脚本 `dev`（turbo dev）、`build`、`lint`、`type-check`、`test`、`db:migrate/seed/reset`（指向 `packages/db/prisma/schema.prisma`）。
- `turbo.json`：`build` 依赖 `^db:generate`，`dev`/`dev:basic` 关闭缓存，`globalDependencies` 包含 `.env*local`.
- `tsconfig.base.json`：`paths` 约定 `@app/ui|types|validation|db|config/*`。
- `apps/api/src/index.ts`：Hono + oRPC 示例，包含 Cookie 解析、Redis 客户端占位、健康检查路由。
- `apps/web`/`apps/admin`：Next.js 占位（`page.tsx` 简单输出），可直接跑 `pnpm --filter=@app/web dev`。
- `packages/db/prisma/schema.prisma`：示例模型，包含 `created_by/updated_by` 字段；`packages/db/src/client.ts` 导出 PrismaClient。
- `packages/validation`/`packages/types`：Zod + 类型占位。
- `Dockerfile`/`docker-compose.yml`：最小镜像与本地依赖（Postgres/Redis/MinIO/MailHog）；可按需删改。
- `env.template`：预置数据库/Redis/MinIO/端口变量。

## 4. 快速上手（复制即用）

```bash
# 复制模板
cp -r scaffold/template my-new-app
cd my-new-app

# 配置镜像源（可选，国内建议）
pnpm config set registry https://registry.npmmirror.com/

# 安装依赖
pnpm install

# 准备环境变量
cp env.template .env

# 启动基础设施（如需）
docker-compose up -d

# 生成 Prisma client
pnpm db:generate

# 开发模式（所有 app）
pnpm dev        # 等同 turbo dev
# 或按应用
pnpm --filter=@app/web dev
pnpm --filter=@app/admin dev
pnpm --filter=@app/api dev
```

## 5. 可选扩展

- 前端：接入 shadcn/ui（保持 `@app/ui` 作为组件出口），Tailwind 配置放 `packages/config/tailwind`。
- API：补充 oRPC 业务 routers，前端使用 procedure path 调用；登录时写 Cookie，令牌存 Redis。
- 数据：按业务扩展 Prisma schema，但保留 `created_by/updated_by`。
- 部署：调整 `Dockerfile` 为多阶段，或添加 CI/CD（GitHub Actions）。

## 6. 迁移现有项目的最小步骤

1. 拷贝 `scaffold/template/` 为新目录。
2. 粘贴/迁移业务代码到对应 app/package。
3. 校正依赖（在各 package.json 内补充具体依赖版本）。
4. 运行 `pnpm install` → `pnpm db:generate` → `pnpm dev` 验证。
5. 如需生产部署，补充 `.env` 中的生产变量并构建镜像。

## 7. 术语对照

- oRPC procedure path：`/api/orpc/<scope>/<router>/<procedure>`。
- 审计字段：`created_by`（创建人标识），`updated_by`（最后更新人标识）。

复制本模板后即可快速拉起一个保持相同工程约定的全栈项目。需要更轻量时，删除不需要的 app/package 和对应 workspace 条目即可。

