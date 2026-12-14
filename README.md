# 婚礼出席登记

Vite + React 前端，Hono + Cloudflare Workers 后端。

## 逐屏编辑

- 把照片放到 `src/react-app/assets/cover/`，在 `src/react-app/invitation.ts` 中用 `import wedding from './assets/cover/wedding.jpg'` 引入，再将它加入 `photos` 数组，例如 `{ src: wedding, x: 50, y: 45 }`。两个数值表示横向和纵向裁切位置的百分比。单张照片往返平移，多张照片按顺序淡入。
- 首屏位于 `src/react-app/cover/`。在 `App.tsx` 的 `article` 内按阅读顺序添加后续区块。向下翻屏始终定位到这个容器的顶部。
- 图案 SVG 来自 [gettingmarried.fyi](https://gettingmarried.fyi/)，公开发布前请确认授权或换成自己的图案。Wanted Sans 的许可见 `src/react-app/assets/cover/Wanted-OFL.txt`。

## 本地运行

```bash
npm ci
cp .dev.vars.example .dev.vars
npm run dev
```

在 `.dev.vars` 中填入飞书应用配置（该文件已被 Git 忽略）：

- `FEISHU_APP_ID`、`FEISHU_APP_SECRET`：应用凭证。
- `FEISHU_TABLE_ID`：数据表 ID。
- `FEISHU_WIKI_TOKEN`：知识库链接 `/wiki/` 后的 token。
- `FEISHU_BASE_TOKEN`：可选，直接指定多维表格 app_token；设置后无需解析知识库。

飞书表格字段为 `姓名`、`出席人数`，当前两列均为文本类型，人数会转成字符串写入。应用须拥有新增记录、目标表格编辑权限；使用知识库链接时还须拥有知识库节点读取权限。

## 请求流程

前端 `src/react-app/AttendanceForm.tsx` 向 `POST /api/hello` 提交：

```json
{ "name": "张三", "attendanceCount": 2 }
```

`src/worker/index.ts` 校验姓名及 1–999 的整数人数，通过 `src/worker/feishu.ts` 写入飞书。写入成功才返回成功消息；无效输入返回 400，飞书调用失败返回 502，详细原因打印在后端日志。

## 验证和部署

```bash
npm run lint
npm run build
```

在 Cloudflare 项目的 Workers 设置中配置同名环境变量，将 `FEISHU_APP_SECRET` 设为 Secret。也可使用 CLI 逐项配置：

```bash
npx wrangler secret put FEISHU_APP_ID
npx wrangler secret put FEISHU_APP_SECRET
npx wrangler secret put FEISHU_WIKI_TOKEN
npx wrangler secret put FEISHU_TABLE_ID
npm run deploy
```

`.dev.vars` 只供本地使用，不会随部署上传。密钥不应配置为 `VITE_` 前缀变量，避免被打包到浏览器。
