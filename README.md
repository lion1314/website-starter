# Website Starter · 海外个人站（最快上线）

> 前端 **Vite + React** · 后端 **Node / Express + SQLite** · 部署 **Vercel + Railway**

一个带后台数据的全栈起步模板：前端发请求、后端用 SQLite 存数据、两端可独立部署。

> **环境要求**：Node **≥ 22.5**（后端使用 Node 内置的 `node:sqlite`，**无需安装任何原生模块**，跨平台零编译）。若用更老的 Node，请升级或改回 `better-sqlite3`。

## 目录结构

```
website-starter/
├─ frontend/        Vite + React 界面（部署到 Vercel）
│  ├─ src/
│  │  ├─ App.jsx    界面 + 调用 API
│  │  ├─ api.js     封装 fetch
│  │  └─ index.css  样式
│  ├─ vite.config.js  含本地 /api 代理
│  └─ package.json
├─ backend/         Express + SQLite API（部署到 Railway）
│  ├─ server.js     路由与启动
│  ├─ db.js         SQLite 初始化
│  └─ package.json
└─ package.json     根脚本：一键装依赖 + 同时起前后端
```

## 本地运行

在项目根目录执行：

```bash
npm install      # 自动安装 backend + frontend 依赖（postinstall）
npm run dev      # 同时启动前端(5173) + 后端(3001)
```

打开 http://localhost:5173 即可看到界面，添加的数据会写入后端 SQLite。

## 环境变量

- `frontend/.env.example` → 复制为 `.env`
  - `VITE_API_URL`：生产环境后端地址。本地开发留空，由 Vite 代理转发 `/api`。
- `backend/.env.example` → 复制为 `.env`
  - `PORT`：服务端口（Railway 会自动注入）
  - `DB_PATH`：SQLite 文件位置，默认 `./data.db`
  - `FRONTEND_URL`：CORS 白名单，填前端域名

## 部署

### 1. 后端 → Railway
1. 新建 Project，关联本 Git 仓库，Root Directory 设为 `backend`。
2. Railway 自动 `npm install` + `npm start`，并注入 `PORT`。
3. Variables 里加 `FRONTEND_URL = 你的 Vercel 域名`。
4. 部署后复制 Railway 分配的服务 URL（如 `https://xxx.railway.app`）。

### 2. 前端 → Vercel
1. 导入仓库，Framework 选 **Vite**，Root Directory 设为 `frontend`。
2. Build Command：`npm run build`，Output Directory：`dist`。
3. Environment Variables 加 `VITE_API_URL = 上面的 Railway URL`。
4. Deploy，拿到 Vercel 域名。

### 3. 收尾
把 Vercel 域名填回 Railway 的 `FRONTEND_URL`，完成跨域放行。此时访问 Vercel 域名即是一个线上全栈站点。

## API

| 方法 | 路径 | 说明 |
|------|------|------|
| GET  | `/api/items` | 获取全部数据（按 id 倒序） |
| POST | `/api/items` | 新增一条，`body: { "name": "..." }` |
| GET  | `/api/health`| 健康检查 |

## 后续可扩展

- 加登录鉴权（JWT / Session）
- 换 PostgreSQL（Railway 一键起数据库实例）
- 加图片上传、分页、搜索
- 接 Vercel/ Railway 自带日志与监控
