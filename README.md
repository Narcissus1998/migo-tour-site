# Migo Tour — 单页官网

英文（默认）+ 繁体中文的入境游单页站点，基于 `astro-blog-starter-template` 的技术栈（Astro + Tailwind CSS + Cloudflare Pages）重建。

**一页到底，没有 Header、没有菜单、没有二级页面。** 全部内容在 `src/pages/index.astro` 中按区块组装，构建后输出单一 `dist/index.html`。

---

## 技术栈

| 项 | 说明 |
|---|---|
| 框架 | Astro 5（静态输出，无运行时框架） |
| 样式 | Tailwind CSS 4（`@theme` 设计变量 + `@layer components`） |
| 字体 | Fraunces Variable（标题）+ Inter Variable（正文），`@fontsource` 自托管；中文回落系统字体（PingFang TC / 微软正黑 / Noto Sans TC） |
| 语言 | 双语同页 + 内联脚本判定，无跳转、无刷新、无闪烁 |
| 表单 | Cloudflare Pages Function `/api/inquiry` → Resend 邮件 |
| 部署 | Cloudflare Pages（静态资源 + `/functions`） |

## 目录结构

```
site/
├─ src/
│  ├─ pages/index.astro            # 唯一的页面
│  ├─ layouts/Base.astro           # <head>、SEO、语言判定脚本
│  ├─ components/
│  │  ├─ Hero.astro                # 开屏
│  │  ├─ TrustBar.astro            # 平台信任条
│  │  ├─ About.astro               # 01 品牌自述 + 品牌故事
│  │  ├─ TwoWays.astro             # 02 双业务分岔（私人小团在左、团队企业在右）
│  │  ├─ CustomJourneys.astro      # 03 小团产品线
│  │  ├─ GroupCases.astro          # 04 团队案例 + 案例弹层
│  │  ├─ InquiryForm.astro         # 05 定制表单
│  │  ├─ Contact.astro             # 06 联系方式 + 企微二维码
│  │  ├─ FloatingCTA.astro         # 悬浮转化按钮
│  │  ├─ LangToggle.astro          # EN / 繁中
│  │  └─ SiteFooter.astro
│  ├─ data/content.ts              # 产品线、案例、目的地的双语数据
│  └─ styles/global.css            # 设计 token、组件类、动效
├─ public/images/                  # 压缩后的图片（webp/png）
├─ functions/
│  ├─ _middleware.ts               # 注入 <html data-geo="…">（IP 兜底）
│  └─ api/inquiry.ts               # 表单接收
├─ dist/                           # 构建产物（含 index.html）
└─ package.json
```

## 本地开发

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 输出 dist/
npm run preview    # 预览构建结果
```

> 本项目用 npm 安装（bun 安装时 `yargs-parser` 未被正确解包，会导致 `astro build` 报错）。

## 在线预览（GitHub Pages）

- 预览地址：<https://narcissus1998.github.io/migo-tour-site/>
- 仓库：<https://github.com/Narcissus1998/migo-tour-site>
- 结构：`main` 分支 = 源码；`gh-pages` 分支 = 构建产物（Pages 从这里发布）
- `gh-pages` 根目录带 `.nojekyll`：GitHub Pages 默认跑 Jekyll，会忽略 `_astro/` 这类下划线目录，加上该文件才能正常加载样式与字体

> GitHub Pages 是纯静态托管，`functions/` 不生效，因此预览环境的表单提交会失败 —— 失败时会提示并给一个「用 Email 寄出」的兜底链接。正式表单请部署到 Cloudflare Pages。

### 更新预览

```bash
node scripts/build-preview.mjs          # 以 /migo-tour-site/ 为 base 构建
cd dist && git init -b gh-pages && git add -A   && git commit -m "deploy"   && git remote add origin https://github.com/Narcissus1998/migo-tour-site.git   && git push -f origin gh-pages
```

`scripts/build-preview.mjs` 里固定了仓库名（用于 base 路径），改仓库名需同步修改。

> 如果 `git push` 连不上 github.com（连接被重置），可以用 GitHub REST API 提交同样的文件；本机已用这种方式完成发布。

## 部署（Cloudflare Pages）

1. 仓库根目录设为 `site/`。
2. Build command：`npm run build`；Output directory：`dist`。
3. Pages 会自动识别仓库根目录下的 `functions/`（Functions 与静态资源同域）。
4. 环境变量：

| 变量 | 必填 | 说明 |
|---|---|---|
| `RESEND_API_KEY` | 生产必填 | Resend 发送邮件；缺失时接口返回成功但不发信（本地可接受） |
| `INQUIRY_TO` | 建议 | 收件人，逗号分隔 |
| `INQUIRY_FROM` | 建议 | Resend 已验证的发件地址 |
| `TURNSTILE_SECRET` | 可选 | 设置后表单必须携带 `turnstileToken`（前端需同时接入 Turnstile 组件） |
| `ALLOWED_ORIGIN` | 可选 | 默认取请求 Origin |

## 语言判定

优先级（高 → 低）：

1. `?lang=zh-Hant` / `?lang=en`（显式指定，会记住）
2. `localStorage.migo_lang`（用户上次手动选择，365 天）
3. `navigator.languages`：`zh-*` → 繁中，`en-*` → 英文
4. `<html data-geo>`（Cloudflare `cf.country`）：仅当浏览器语言里**既无中文也无英文**时才参考，`HK / TW / MO` → 繁中
5. 默认英文

实现要点：

- 所有文案节点渲染两份 `<span data-en>` / `<span data-zh>`，`<head>` 内联脚本在首次绘制前写入 `<html data-lang>`，CSS 控制显隐（`display:none`），**无 FOUC**。
- 片段属性（`placeholder`、`<option>` 文本、`aria-pressed`）由脚本按 `data-ph-en` / `data-ph-zh`、`data-label-en` / `data-label-zh` 更新。
- 切换语言时同步更新 `<html lang>`、`<title>`、`<meta description>`、`og:locale`。
- 手工测试：`/?lang=zh-Hant`、`/?lang=en`，或改浏览器首选语言。

## 需要替换的内容

| 位置 | 现状 | 需要 |
|---|---|---|
| 联系方式 | 已填真实信息：`eva@migo-tour.com`、WhatsApp / 紧急联络 `+86 189 8228 4481`、企业微信添加链接 | 如需更换直接改 `Contact.astro` / `SiteFooter.astro` |
| 微信二维码 | 已用 `public/images/workwechat-qr.webp` | — |
| 首屏大图 | Unsplash 授权占位图（雪峰云海） | 川西实拍横图 ≥ 2560px |
| 品牌故事插图 | 已用 `public/images/brand-story.webp`（6 位旅人插画） | — |
| 7 条产品线配图 | Unsplash 授权占位图（九寨沟/冰川/熊猫/武隆/重庆/青岛/华山） | 自有或客户授权实拍 |
| 案例图片 | 你提供的 5 张现场照，已压缩 | 可再补每案例 2–3 张过程图 |
| 案例数据 | 客户名保留、人数模糊（100+ guests） | 核对年份与服务范围 |


**图片版权**：除 5 张案例照片与品牌插画外，其余均为 Unsplash License（可商用、无需署名）占位图，上线前建议换成实拍。

## 维护

- **新增产品线**：编辑 `src/data/content.ts` 的 `products`，图片放进 `public/images/`。
- **新增案例**：编辑 `groupCases`，弹层内容会自动带上（支持双语）。
- **改文案**：直接改对应组件里的 `data-en` / `data-zh`；产品与案例文案在 `content.ts`。
- **配色/字体**：`src/styles/global.css` 顶部的 `@theme`。
- **埋点建议**：`cta_plan_trip`、`cta_group_travel`、`case_open`、`form_submit`、`lang_switch`。

## 与 PRD 的对应

结构、区块顺序、双语文案、表单字段、验收标准见上一级目录 `PRD-页面结构-v1.md`（v1.2）。
