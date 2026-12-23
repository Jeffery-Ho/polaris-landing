# Changelog

## 2026-12-23

- SEO / entity linking：在首页 `Organization` 与 `SoftwareApplication` JSON-LD 的 `sameAs` 中加入 Product Hunt 规范页 `https://www.producthunt.com/products/polaris-ai-chat-navigator`（不含 `?launch=`）；页脚「安装与帮助」在 GitHub Issues 旁增加同 URL 的 `Product Hunt` 外链（`target="_blank" rel="noopener noreferrer"`），不改主安装 CTA。联系页 `ContactPage` 的 `sameAs` 仍只收录联系渠道，未加入该目录页。同步 `scripts/site-chrome.mjs`、子页页脚与 `zh/index.html`。验证：`node --test test/*.test.js`。
- SEO / CTR：按已批准文案更新英文 Claude 页、FAQ 页与首页的搜索摘要，并同步 `og` / `twitter`（若有）与 JSON-LD `WebPage`（及同文案的 `FAQPage.name`）。不改 H1、正文、URL、canonical、hreflang、sitemap，以及 `/chatgpt-table-of-contents/`、英文博客文和所有 `/zh/` 标题与描述。
  - `/claude-conversation-navigator/`：`<title>` 改为 `Claude Conversation Navigator & Table of Contents · Polaris`（59）；description 改为 160 字符。
  - `/faq/`：`<title>` 改为 `ChatGPT Navigator Missing or TOC Gone? · Polaris FAQ`（52）；description 改为 145 字符。源文件为 `scripts/faq-data.mjs`。
  - `/`：标题保持 `Polaris: AI Chat Navigator — ChatGPT Table of Contents`；description 改为 141 字符。
  - `/blog/` 仍为中文独立列表（`zh-only` hreflang），未把英文文混入中文卡片，避免破坏 canonical / 中文排版。
- 验证：核对上述 HTML 中 title、description、og、twitter 与 JSON-LD 字段与批准文案逐字一致；canonical / hreflang 未改；运行 `node --test test/*.test.js`（27/27 通过）。

## 2026-12-16

- SEO / TOC 页 CTR：按已批准文案更新 `/chatgpt-table-of-contents/` 与 `/zh/chatgpt-table-of-contents/` 的 `<title>`、meta description，并同步 `og:title` / `og:description` 与 JSON-LD `WebPage`（及同文案的 `FAQPage.name`）。不改 H1、正文、URL、canonical、hreflang、sitemap 与其他页面。
- 验证：核对两页 HTML 中 title、description、og 与 JSON-LD 字段与批准文案逐字一致；运行 `node --test test/*.test.js`。

## 2026-12-14

- 同步扩展 `1.10.0` 版本与最新 Free/Pro 付费卡点及功能描述：
  - 更新 `site-version.json`（`1.10.0`）与 `index.html` / `zh/index.html`、`llms.txt` 的 JSON-LD `softwareVersion`、`featureList` 与 `Offer` 描述。
  - 更新首页 `#pricing` Free 与 Pro 对比卡片：Free 标注自动绑定前 2 个平台、可拖拽页内入口、搜索范围筛选、每日 1 次长对话模式免费体验、每对话 3 个星标、每日 1 次续聊上下文/PDF 体验与每日 3 次文件导出；Pro 标注全部 11 个平台、无限长对话、无限星标与「仅星标」局部精选导出及不限次数续聊/PDF/文件导出。
  - 更新 `scripts/faq-data.mjs` 并运行 `scripts/sync-faq.mjs`、`scripts/sync-release-notes.mjs`、`scripts/build-zh.mjs` 与 `scripts/sync-sitemap.mjs` 同步生成 `/faq/`、`/zh/faq/`、`/release-notes/`、`assets/release-notes.js`、`zh/index.html` 与 `sitemap.xml`。
  - 更新 `index.html` 与 `zh/index.html` 的「从你已经在用的对话开始 / Start with the chat you already use」板块：改为 1120px 宽度的 2×2 卡片网格，展示 ChatGPT、Claude、Gemini、DeepSeek 四大主力平台图标、域名徽标与交互引导入口（匹配全站 Polaris Clay 卡片视觉语言）。
  - 验证：运行 `node --test test/*.test.js` 全部通过。

## 2026-12-10

- 英文首页的 Open Graph 分享图改为完整首屏截图，为 Notion 等近方形卡片留出裁切余量。验证：`node --test test/*.test.js`（27 项通过），并核对卡片尺寸下的画面。
- Blog / GEO：新增面向长尾排错词的中英文双语文章 `/blog/chatgpt-navigator-disappeared/` 与 `/zh/blog/chatgpt-navigator-disappeared/`（`Why the ChatGPT Conversation Navigator Disappears on Long Chats` / `ChatGPT 长对话右侧导航消失怎么办？原因与解决办法`），篇首加入 GEO 友好摘要卡片（`.blog-summary`），聚焦右侧导航消失与长对话 `Ctrl+F` 失效场景并与主专题页互补；同步更新 `blog/index.html`、`assets/blog.css`、`scripts/sitemap.mjs`、`sitemap.xml`、`scripts/sync-site-chrome.mjs`、`llms.txt` 与 `test/seo.test.js`。
- 验证：执行 `node scripts/sync-site-chrome.mjs && node scripts/sync-sitemap.mjs` 并运行 `node --test test/*.test.js`（27/27 通过）。
- SEO / 专题页 CTR 优化：更新 `/chatgpt-table-of-contents/`、`/zh/chatgpt-table-of-contents/`、`/claude-conversation-navigator/`、`/zh/claude-conversation-navigator/` 的 `<title>`、`meta description`、Open Graph 与 JSON-LD（`WebPage` / `FAQPage`），将 `TOC` 与 `Free Chrome Extension / 免费浏览器插件` 等高意图关键词前置，提升搜索结果点击率。
- SEO / 新增 Gemini 与 DeepSeek 专题页：按现有独立双语 URL 结构新增 `/gemini-table-of-contents/`、`/zh/gemini-table-of-contents/`、`/deepseek-table-of-contents/`、`/zh/deepseek-table-of-contents/`（含双向 `hreflang`、`canonical`、`WebPage` / `BreadcrumbList` / `FAQPage` JSON-LD、三浏览器安装入口与 FAQ）；同步接入 `sitemap.xml`、全站页脚（`scripts/site-chrome.mjs` / `index.html` / `zh/index.html`）、专题页互链、`llms.txt`、部署白名单（`deploy/release.sh` / `deploy/preview.sh`）及 `test/seo.test.js` / `test/ecs-deployment.test.js`。
- 验证：执行 `node scripts/sync-site-chrome.mjs && node scripts/sync-release-notes.mjs && node scripts/build-zh.mjs && node scripts/sync-sitemap.mjs` 并运行 `node --test test/*.test.js`（27/27 通过）。

## 2026-12-08

- SEO / 独立中文内页：将 `/chatgpt-table-of-contents/`、`/claude-conversation-navigator/`、`/faq/` 拆分为独立英文与中文网址（新增 `/zh/chatgpt-table-of-contents/`、`/zh/claude-conversation-navigator/`、`/zh/faq/`），不再通过 JS 隐藏 DOM 或 `?lang=zh-CN` 切换语言；同步双向 `hreflang`、`canonical`、中文 `WebPage`/`BreadcrumbList`/`FAQPage` JSON-LD、`sitemap.xml` 与 `/zh/` 站内链接；`assets/site.js` 对带 `data-page-locale` 的页面改为按 `hreflang` 跳转并兼容旧 `?lang=` 链接。
- SEO / 首页 H1 与痛点承接：首页英文 H1 更新为 `Table of contents for long AI conversations.`，中文 H1 更新为 `长篇 AI 对话目录，一键跳转。`；在现有 ChatGPT 专题页（中英文）与 FAQ（`n1`）中加强「ChatGPT conversation navigator disappeared / missing」场景说明，不新建独立页，暂缓 Gemini/DeepSeek 专题页。
- UI / 安装折叠区：首页 `#install-zip`（「Local installation / 本地安装」）移除原生三角 marker，统一为全站最新的圆角无框折叠风格（右侧极简 `+` / `−` 细线条图标、`var(--polaris-bg-subtle)` 悬停与展开态、平滑淡入）。
- 运营文档：`SEARCH_CONSOLE.md` 新增每周复盘表（含非品牌出词观察与外链进展两栏）；`Doc/store-listings.md` 按 Linear `POL-16` 骨架同步 Chrome/Edge/Firefox 商店描述（补齐 11 个平台范围、免费版/Pro 区别与导航消失/隐私 FAQ）；新增 `Doc/backlink-outreach.md` 记录竞品外链来源表与两个专题页分发文案草稿。
- 验证：执行 `node scripts/sync-faq.mjs && node scripts/sync-site-chrome.mjs && node scripts/build-zh.mjs && node scripts/sync-sitemap.mjs` 并运行 `node --test test/*.test.js`。
- 转化：首页（`/` 与 `/zh/`）首屏主按钮改为直达 Chrome 网上应用店，文案仍用现有「Install free / 免费安装」；`#install` 把商店卡放在第一位，ZIP 本地安装收入 `<details>`（摘要复用「Local installation / 本地安装（ZIP）」），版本差异说明移入折叠区。Firefox / Edge 商店切换保留在商店卡上。页脚与收尾处的「本地安装」链到 `#install-zip`。未改定价、功能、结构化数据含义，无视频。
- 验证：`node --test test/*.test.js`（Node 20）。
- SEO / CTR：按现有关键词（ChatGPT table of contents / TOC、Claude navigator、首页）重写标题与 meta，不改目标词。首页英/中：`Polaris: AI Chat Navigator — ChatGPT Table of Contents` / `— ChatGPT 长对话目录`，描述改成可点击目录、一键跳转、本地处理、免费三浏览器；`/chatgpt-table-of-contents/` 去掉标题里的 Export 堆砌；`/claude-conversation-navigator/` 改为 Long Chats 利益点；`/faq/` 标题与描述去掉「in-chat search」，Search 分组改为 Heading search / 标题筛选。og / twitter / `data-title` / `data-description` 同步；语言切换会改 description。
- 内链：首页正文新增 ChatGPT / Claude 用例入口，How it works 链到 TOC 页；页脚英文锚点改为 `ChatGPT table of contents` / `Claude conversation navigator`；专题页、FAQ、联系页、博客、版本说明互相链到 TOC、Claude、FAQ、首页。权威导向这两个落地页。
- 内容：TOC 页补上官方右侧导航在超长对话里会消失/不完整、Polaris 不依赖它、本地处理；Claude 页补上 claude.ai 没有当前对话目录、侧边栏导航与大纲、本地处理。不新增全文搜索承诺，无视频。
- Schema：调查确认 FAQPage 已在 HTML 里，但未从 WebPage.mainEntity 挂上（与此前 Breadcrumb 无名项同一类问题）。现为首页补 WebPage，FAQPage 增加 `@id` / `url` / `inLanguage`，`WebPage.mainEntity` 指向 `#faq`。覆盖 `/`、`/zh/`、`/faq/`、两个专题页。Q&A 仍与可见文案一致。站点无 VideoObject。
- 验证：`node --test test/*.test.js`。
- FAQ 文案与 AEO：优化 `/faq/` 与首页中英文 FAQ 文案，为各问答补齐明确的 `Polaris` / `Polaris Pro` 主语便于 AI 搜索摘取；按最新口径精简 `n3`、`s1`、`s2` 回答。
- UI / 导航：优化首页 FAQ、`/faq/` 独立页列表折叠设计与首页版本说明列表（均移除分割线，改用舒展留白与圆角结构区分条目，`/faq/` 条目与分组标题左边缘对齐；FAQ 移除原生三角 marker，右侧采用极简 `+` / `−` 细线条切换图标、左侧多行整齐对齐、悬停高亮与展开态统一为 `var(--polaris-bg-subtle)`）；移除全站 `:focus-visible` 选中边框并将 `::selection` 文本选中色改为明暗自适应中性色并刷新 CSS 缓存版本号；首页 FAQ 底部「See all FAQs / 查看全部常见问题」改为居中圆角描边 Pill 按钮，与下方版本说明按钮样式统一；全站顶部导航新增 `FAQ / 常见问题` 入口，指向 `/faq/`，并同步中英文首页与所有子页面。
- SEO：`BreadcrumbList` 补上 `@id`（canonical `#breadcrumb`）和 `name`（末项现有名称），`WebPage.breadcrumb` 指向该节点。覆盖 `/chatgpt-table-of-contents/`、`/claude-conversation-navigator/`、`/faq/`（FAQ 由 `scripts/sync-faq.mjs` 生成）。ListItem 名称与 URL 未改。站点无视频。
- ECS：自托管 runner 是 Node 20，`test/seo.test.js` 扫 HTML 改用 `readdir({ recursive: true })`，不再用 Node 22 的 `fs.glob`，避免合入后 Verify landing 失败、站点发不出去。
- AEO：新增独立 FAQ 页 `/faq/`（中文 `?lang=zh-CN`），收录完整问答（导航、搜索、大纲、长对话、导出，以及安装/Pro/隐私）。首页 `#faq` 只保留高意图条目（N1、N2、S1、L1、E1、隐私），并链到全文。首页与 FAQ 页的 FAQPage JSON-LD 各自只包含页面上实际展示的问题。页脚、联系页、sitemap 指向 `/faq/`。ChatGPT / Claude 专题页各补 1–2 条对应问答。无视频。
- 验证：`node --test test/*.test.js`。扫描全部含 `BreadcrumbList` 的 HTML，并对照 `scripts/breadcrumb-jsonld.mjs`。

## 2026-12-07

- ECS：self-hosted runner 没有 git，`actions/checkout` 只能下 REST 归档，`fetch-depth: 0` 无效。Verify landing 里 sitemap lastmod 比对因此 `spawnSync git ENOENT`。现改为：提交的 `sitemap.xml` 始终校验 lastmod 与页面列表；仅在有 git 工作区时比对 URL/hreflang（squash merge 会改写 git 日期，不再强比 lastmod）。无视频相关断言未改。
- SEO：sitemap 的 lastmod 改为按 git 历史生成（`scripts/sync-sitemap.mjs`），并列入 `llms.txt`。首页 JSON-LD `softwareVersion` 改为与 Chrome 网上应用店一致的 `1.9.1`，来源为 `site-version.json`。站点没有介绍视频：删除 VideoObject、首页与 `/zh/` 的 `<video>`、死代码播放逻辑、`support-config.js` 的 `videoSource`，以及未使用的 `assets/polaris-introduction.mp4`，避免 Search Console 再报视频富结果。专题页、法律页、联系页、版本说明增加 hreflang（中文为 `?lang=zh-CN`）；博客为中文页，使用 zh-CN / x-default。HTTP 到 HTTPS 由 Cloudflare 边缘负责，仓库无法改：需在 Cloudflare 控制台将该 zone 的 Always Use HTTPS 打开。
- 验证：`node --test test/*.test.js`。

## 2026-11-30

- 同步 GitHub 安装包 1.8.0(470) 和双语更新说明。官网套餐对比现列出免费版每天最多成功导出 3 次，Pro 和 7 天 Pro 试用均不限次数。

- 官网同步 GitHub 安装包 1.7.0(468)。中英文首页更新版本元数据，更新说明介绍 Pro 不限次数导出。

- 官网 Pro 按当前网络出口地区自动定价，一次买断：中国大陆 ¥42，其他地区 US$7.99。七天试用期间与到期后同价，Pro 导出不限次数。购买时由服务端复核网络地区与已显示的报价。

## 2026-11-24

- 官网同步 Polaris `1.6.10(460)`。首页与 `/zh/` 结构化数据 `softwareVersion` 更新为 `1.6.10`；双语更新说明新增 1.6.0「一份许可，最多 3 个浏览器」，共 93 条，保留已有记录的日期。1.6.1 至 1.6.10 为修复版本，扩展未新增更新说明条目。`release-notes.js` 缓存参数随内容更新；版本说明页页脚按当前全站模板重新生成。

## 2026-11-23

- llms.txt 重写：标题改为商店名「Polaris: AI Chat Navigator」，摘要以长 ChatGPT 对话的导航、搜索、阅读与导出为主。「Facts」拆为「Features」与「Scope」：Features 逐项说明目录、搜索（只搜当前对话的标题与段落，不做全文或跨历史搜索）、大纲、长对话模式（Pro，仅作用于已加载内容，不扩展上下文、不加速生成）、复制与导出（Markdown／HTML，未加载的早期消息可能不在其中，附续聊提示）；Scope 保留适用人群、支持平台、免费版限制与隐私说明，原「长对话模式与隐私」段并入其中。非关联声明改为明确不隶属于 OpenAI，也不隶属于其他 AI 厂商。定价段改为指向首页，价格仍写 $12.90／$19.99。SEO 测试的标题断言同步改为 `# Polaris: AI Chat Navigator`。

## 2026-11-22

- SEO：两个落地页调整标题与描述关键词。`/chatgpt-table-of-contents/` 标题改为「ChatGPT Export and ChatGPT Table of Contents」，描述突出当前对话标题搜索、跳转与 Markdown／HTML 导出，功能区标题改为「How the ChatGPT navigator works」，条目名改为 ChatGPT TOC／ChatGPT chat search／ChatGPT outline。`/claude-conversation-navigator/` 标题改为「Claude Outline and Conversation Navigator」，描述以 Claude outline 分节阅读为主，功能区标题改为「How to navigate a Claude outline」。og 标题与描述、`data-title` 同步；H1 与正文其余内容不变。sitemap 两页 lastmod 更新为 2026-11-22。

- SEO：首页与 `/zh/` 的结构化数据删除 `VideoObject`。首页的 `<video>` 已在首屏改用截图时删掉（526e4e1），但 JSON-LD 仍声明介绍视频，Search Console 会按声明去检查一个页面上并不存在的视频。测试改为：页面没有 `<video>` 时不得出现 `VideoObject`。`assets/polaris-introduction.mp4` 与缩略图文件保留。

## 2026-11-20

- 许可名额：扩展 1.6.0 起每份 Pro 许可最多同时激活 3 个浏览器，同一浏览器的每个 Profile 单独计算。首页与 `/zh/` 的定价卡各加一行（Free：任意浏览器可用，无需许可证；Pro：最多 3 个浏览器），购买说明去掉「任意设备兑换」，FAQ「Pro 能在其他设备上使用吗？」改为「Pro 可以在几个浏览器上使用？」并同步结构化数据，Pro offer 描述补充名额，付款返回页的「所有设备」改为 3 个浏览器。

## 2026-11-18

- 分享图：首页与 `/zh/` 的 `og:image`、`twitter:image` 原先指向 8 月 27 日旧版支持页的 `polaris-introduction-thumbnail.jpg`（旧界面，字幕有语法错误），Discord 等平台的链接预览因此显示旧图。现改为新版首屏截图：英文 `assets/polaris-og-home.jpg`，中文 `assets/polaris-og-home-zh.jpg`，均为 1200×630，并更新尺寸与 alt 文字。`scripts/build-zh.mjs` 为中文页单独设置分享图。结构化数据和介绍视频的缩略图未改，旧图文件保留。

- 文案：定义句由“免费的 Chrome 扩展”改为“提供免费版的 Chrome 扩展”（英文 `a free Chrome extension` → `a Chrome extension with a free plan`），覆盖首页首屏描述、FAQ、结构化数据、`/zh/` 与 llms.txt；两个落地页的 meta/og 描述同步去掉“Free browser extension”。Pro 为付费功能，原说法易被理解为完全免费。FAQ 中“免费版限 2 个平台、Pro 一次性购买”的说明不变。

## 2026-11-17

- SEO：新增独立中文首页 `/zh/`，由 `scripts/build-zh.mjs` 从首页中文词典生成静态 HTML，拥有中文标题、描述、canonical 与双向 hreflang（含 x-default），结构化 FAQ 为中文；首页语言菜单在 `/` 与 `/zh/` 之间跳转。sitemap 加入 `/zh/` 及 hreflang 备用链接；测试校验生成结果与首页同步。
- 新增落地页 `/chatgpt-table-of-contents/`（ChatGPT 长对话目录）与 `/claude-conversation-navigator/`（Claude 对话导航），中英文，包含截图、使用步骤、支持范围、免费版与 Pro 对比、隐私说明、FAQ 及三个商店入口；全站页脚加入链接，部署白名单与 sitemap 同步。截图目前为官网演示示意图，非扩展实拍。
- 首页 FAQ 新增「Polaris 适合谁？」（中英文与结构化数据同步）；llms.txt 补充事实清单（是什么、适合谁、支持平台、聊天数据处理、免费版限制）、Edge/Firefox 链接与落地页。
- `Doc/store-listings.md`：三个商店的名称、简短描述、中英文长描述草稿与 GitHub README 开头；记录 Firefox 长描述为空、未填隐私政策（经 AMO API 核实）。
- 视频地址改为根路径 `/assets/...`，供 `/zh/` 使用。

- 全站页脚底部在版权信息后新增备案号「粤ICP备2026142293号」，链接到 https://beian.miit.gov.cn/（新窗口打开），颜色与版权文字一致。子页面模板 `scripts/site-chrome.mjs` 同步修改；首页 `footer.css` 版本号更新以刷新缓存。
- 官网版本改为 Polaris `1.5.12(438)`：Firefox 商店里 1.5.11 版本号已被占用，扩展统一改发 1.5.12，代码与 1.5.11 相同。`softwareVersion` 同步为 `1.5.12`。
- 官网同步 Polaris `1.5.11(437)`。首页结构化数据 `softwareVersion` 更新为 `1.5.11`；双语更新说明重新同步，新增 1.1.0 至 1.5.0 的功能条目，共 92 条，保留已有记录的日期。1.5.11 为修复版本（扩展内 Pro 购买改用正式许可证服务），不新增更新说明条目。

## 2026-11-13

- 页脚署名去掉 by；统一静态分享描述与 SEO 描述，结构化 FAQ 随页面语言同步，llms.txt 补齐 Pro 长对话能力和内存隐私边界。

- 长对话模式口径同步扩展 1.2.0 之后的实际行为：首页功能卡改为「开启长对话模式，长对话里保留更多早先的回答，显示在目录中」，演示标签「完整对话」→「长对话模式」，定价卡、FAQ 与结构化数据不再承诺「读取完整对话」；定价对比区标题改为「看到更多对话」，对比图去掉具体数量，改为「仅显示最近的回复」对「更早的回复也能看到」；隐私要点卡改为「只在内存，从不保存」（中英文）。
- 隐私政策、使用条款、安全页移除已下线的做法：使用网页登录态同源请求历史、ChatGPT 页面桥接快照、本地 IndexedDB 100 MiB 压缩缓存与「清除会话缓存」。改为描述标准模式／长对话模式、仅在页面内存保留、经同意的遮罩下自动补齐（只用网站自身的列表机制，不调用网站接口、不读取凭据）、启动时删除旧缓存数据库，以及「清除并重建当前索引」等用户选择。三页更新日期改为 2026-11-12（中英文）。

## 2026-11-10

- Pricing：还原 Pro 卡双价格展示，并按试用规则写清：$12.90 为免费试用前 7 天价格，划线 $19.99 为之后的常规价。中英文、FAQ 与结构化数据同步。官网 Get Pro 改为请求生产 Worker 的 USD 12.90 结账（catalog `amount` 1290、`originalAmount` 1999）。结账脚本加 `?v=12a90`，避开 ESA 对旧 `checkout.js` 的缓存。

## 2026-11-09

- 官网直接购买和许可证领取共用结账模块的生产 Worker 地址，避免共享配置缺少支付地址时在发送请求前中断。
- 官网同步 Polaris `1.0.0(417)`。首页结构化数据更新为 `1.0.0`，双语更新说明新增正式版条目，共 87 条，保留已有记录的日期。安装按钮沿用扩展仓库的 Latest ZIP 下载地址。

## 2026-11-06

- SEO／商店合规：Chrome 应用商店因描述中罗列 11 个平台判定为关键词堆砌而驳回。官网首屏隐藏的 #hero-description 原本也罗列全部平台，属于隐藏关键词风险，现改为只提 ChatGPT、Claude、Gemini、DeepSeek 等常用 AI 对话网站（中英文）；完整列表只保留在可见的 FAQ 答案和结构化数据中。新增测试限制隐藏描述最多出现 4 个平台名。

- SEO：按审查建议修改。H1 只保留一份可抓取文字（去掉重复的隐藏句，标题图标 alt 置空）；ZIP 下载与 HowTo 改为 Polaris-AI-Chat-Navigator 仓库地址；结构化数据补充 Free／Pro 的价格说明（官网与安装后 7 天内 $12.90 欢迎价，之后 $19.99，一次买断）并与 FAQ 答案逐字一致（中英文）；所有演示区加 data-nosnippet，并注明「示例对话，市场数据均为虚构」；sitemap 首页与联系页 lastmod 更新为 2026-11-06。新增测试：H1 只出现一次、结构化数据不含旧仓库、sitemap 每项有 lastmod 且不含 /v2/。

- 演示文案：调研品类由小众的智能宠物硬件改为大众熟悉的消费电子「无线耳机」：2024 年约 600 亿元（1.2 亿副 × 均价 500 元），去重后修订为 520 亿元，2025 年预计 560 亿元；细分为主动降噪与开放式，竞品追问改为 A 品牌以旧换新，中英文同步。

- 演示文案：首屏、How it works 和 Features 里的「欧洲 14 天行程」全部改为与创始人故事一致的工作场景：智能宠物硬件行业调研（市场概况、市场规模测算及两种口径、竞品与定价），长对话追问改为竞品分析和去重后重算市场规模；数字与插图一致（120 亿元 → 修订 98 亿元 → 2025 年 105 亿元），搜索演示关键词改为「口径」/「Estimate」，中英文与页面默认 HTML 同步。

- How it works 配图：替换为提供的两张正式插图（目录：抱头抓狂、「3 / 14」搜索；大纲：扶额拖选、选过头、「3 / 8」），压缩为 1200×600 JPEG（约 120–130KB），懒加载并带描述性 alt。修复桌面端演示窗口下方多出一张插图的问题（手机端专用的故事副本此前未在桌面隐藏）。

- How it works 配图：窗口示意图看不懂，改为两张人物插图（SVG，线条风格，深浅主题都用浅色底板）。目录卡：用户抱头抓狂，屏幕上是长回答、「3 / 14」搜索框和上下滚动箭头；大纲卡：用户一手扶额、一手拖鼠标框选，选区溢出屏幕底部，右上角「3 / 8」。

- How it works：按博客文章里的真实经历改写成「之前 → 之后」的用户故事。目录卡讲「明明都在里面，就是找不着」（行业调研时市场数据改了一版又一版，往上滑、Ctrl+F 跳来跳去），配一张 Ctrl+F 搜出「市场规模 3 / 14」、三个版本数字并存的窗口插图；大纲卡讲「几千字的回答，你只要其中一段」，配一张跨屏框选选过了头、显示「第 3 / 8 屏」的插图；每张卡最后用粗体给出解决方式，下方实时演示窗口作为「之后」。手机上故事在窗口上方。中英文同步。

- 联系我们：「获取帮助」各项（邮件、GitHub Issues、Discord）不再显示地址，点击直接跳转；只有社交账号（X）保留账号显示。已核对页脚链接：首页内锚点直接定位到对应板块，从子页面跳回首页板块也直接落位，不会先回到顶部。

- 页脚：品牌说明改为 slogan「Navigate long AI conversations.」/「长篇 AI 对话，一键跳转。」，与首屏标题一致，首页与全部子页面同步。

- 联系我们：「获取帮助」新增 Discord 社区入口（discord.gg/cdrM7Xqmzh，中英文），并写入 ContactPage 结构化数据的 sameAs 与页面描述。

- 页头：深浅色切换按钮常驻浅灰底和细边框，不再只在悬停时出现背景（首页与子页面一致）。
- 首屏渐变：渐变向上延伸一整屏高度，页面底色在首屏附近取同色淡陶土、滚到下方后改为页脚色，下拉回弹时不再露出一段默认背景。

- 首屏动画：标题平台图标的入场与轮换、以及各演示窗口（首屏优先）的自动播放，改为等页面加载完成、字体就绪后再延迟 600ms 开始，避免页面还没渲染好动画就已播完；切换语言时图标入场仍即时播放。

- 首屏标题：核对平台图标与文字的基线对齐。英文图标底边已落在基线、顶边与大写字母等高，保持不变；中文汉字字面下沉，图标原本偏高约 4px，现在下移 0.08em 与汉字字面居中对齐。

- 演示窗口：How it works 和 Features 的窗口左上角由灰点改为 macOS 红黄绿三色，与首屏统一，深浅主题一致。

- Features 幻灯片：桌面端卡片改为固定高度（随视口在 560–660px 之间），演示窗口按面板高度自动加高，上下铺满，不再只按宽度缩放留出大片空白；修复「支持平台」中平台图标紧贴窗口的问题（恢复 24px 间距）。手机端保持原比例。

- Features：移除幻灯片下方的播放／暂停按钮（暂停只停轮播，卡片内演示仍在动，意义不大），保留自动切换和点状进度。

- Features：参照 Apple 功能介绍的幻灯片形式重做，一屏一个功能。全宽横向轨道，大圆角卡片居中吸附，左右露出相邻卡片（点击可切换）；卡片左侧为标签、新增的衬线短标题和说明，右侧为放大的实时演示，窄屏改为上下排列。下方为点状导航（当前项变为进度条）和播放／暂停按钮，进入视野后每 8 秒自动切换，减少动态效果时不自动播放；支持方向键与滑动。新增 6 个功能短标题（中英文）。底部浮动「免费试用」在导航控件可见时自动隐藏。

## 2026-11-05

- 移动端走查（390 宽）：商店安装卡片的标题与浏览器切换改为垂直居中对齐；收尾标题的点阵背景改为以标题为中心，不再偏到下方引导语；How it works 演示里「有问题，尽管问」输入框加上与窗口同色的底带和渐隐，回答文字不再从输入框四周透出；首页更新记录摘要在手机上显示两行，不再截成一行。

- 移动端：首屏与底部浮动的「免费试用」按钮在手机上缩短为 240px 宽、52px 高并居中，不再几乎撑满屏宽；桌面端保持 440px。

- 部署：新增 v2 分支预览。推送 v2 后在 ECS 上跑测试并发布到 https://polaris-ai.work/v2/（全部页面 noindex，不改 nginx），正式发布时保留预览链接；线上正式站仍只从 main 发布。

- 页头：首页不再显示右上角「免费试用」，避免与首屏按钮和底部浮动按钮重复；子页面保留，作为唯一的安装入口。

- 联系我们：去掉列表面板的点状底纹；站内页面（常见问题、博客、版本说明）不再显示网址小字，只保留邮箱、GitHub 和 X 的地址。

- 语言切换：从页头移到页脚底部版权旁，显示当前语言全称，菜单向上展开，首页与全部子页面一致。页头因此更简洁，手机上也能显示「免费试用」按钮（窄于 360px 才收进菜单）。

- 联系我们：移除标题下方的引导语，邮件支持不再单独高亮，所有渠道行样式一致。

- 页头：深浅色切换右侧新增赤陶色「免费试用」按钮，指向安装区，首页与全部子页面一致；窄于 560px 时收进菜单。

- 联系我们：重新设计为「获取帮助」「关注动态」两组列表，样式取自 Polaris 侧边栏（点阵面板加白色圆角行），每行有图标、标题与一句说明、右侧等宽字体显示真实地址或账号；邮件支持为唯一赤陶色强调行，悬停用 Marker 高亮。引导语改为「每条消息都会认真看」，删去「很多答案在常见问题里已经有了」。

- 配色：撤回蜂蜜黄方案，主按钮（首屏与浮动「免费试用」、「购买 Pro」）保持赤陶色；收尾 CTA 的「添加到 Chrome」改用侧边栏 Marker 的高亮样式（浅灰底、深描边、深色字），避免页面底部再出现一块赤陶色。收尾链接「其他安装方式」改为「本地安装」。

- 安装：商店安装卡片新增 4 步安装说明（打开商店页、添加并确认、固定到工具栏、刷新 AI 页面），随 Chrome／Edge／Firefox 切换对应按钮名称；底部新增淡陶土色备注，邀请用得顺手的用户在对应商店评分或留评价，中英文同步。收尾 CTA 中文引导句缩短并平衡换行。

- 中文本地化：首页中文文案逐条精修（定义句、长对话、FAQ、Features、Pricing、安装、页脚等），统一用「扩展」「目录」「大纲」「Marker」；导航「Pricing」改为「价格」，购买按钮改为「购买 Pro」。价格在中文页写作 US$12.90、原价 US$19.99、立省 US$7.09，并附约 ¥93（按 1 美元约 7.2 元估算，以实际扣款为准）；结构化数据仍为美元。中文版本说明里的 TOC、Outline 同步改为目录、大纲；子页面页脚中文同步。
- 安装：移除本地安装卡片上的「中国大陆推荐」标签，FAQ「在中国大陆怎么安装？」改为「不通过应用商店，也能安装吗？」，不再按地域划分。
- 首页「更新记录」标题改为与其他板块一致的居中大标题。
- 收尾 CTA：去掉卡片与矢量星空，只在标题后方保留一片渐隐的点阵。

- 修复：Features 首张长对话卡片的「长对话 · Pro」标签此前撑满整行，现收为贴合文字的小标签，并加淡陶土色底。

- 联系我们：新增 /contact/ 页面（中英文），点阵标题区加支持邮箱，三张主卡片（常见问题、邮件支持、GitHub Issues）和三个渠道入口（X、博客、版本说明），带 ContactPage 结构化数据；导航改为 Features、Pricing、Blog、Contact（隐私移出导航，保留在页面与页脚），页脚「联系我们」指向新页面；sitemap 与发布白名单同步。

- How it works：桌面端由左侧切换列表加右侧窗口，改为上方两张并排的功能卡片、下方一个加宽的浏览器窗口（最宽 1040×600）；点击卡片原地切换目录／大纲，不再滚动页面，自动演示随之切换；手机端保持原样。

- 子页面：隐私政策、使用条款、退款、安全说明、支持、支付返回、版本说明与博客统一使用首页的浮动导航胶囊和页脚（语言、主题、手机菜单一致），由 scripts/site-chrome.mjs 生成、sync-site-chrome.mjs 同步；assets/legal.js 由 assets/site.js 取代。
- 收尾 CTA：去掉夜空背景图，改为浅底卡片加矢量点缀（虚线轨道、淡色星座连线、陶土色北极星与光晕），深浅主题自适应。

- 博客：文章中的「章节视图」统一改为「大纲」（正文、配图说明与 alt）。

- 收尾 CTA：「Ready to stop scrolling?」改为夜空北极星背景卡片（与博客封面共用一张图，叠深色渐变），新增一句引导文案，三个商店按钮并列（添加到 Chrome 为主按钮，Edge、Firefox 为半透明描边按钮，均带官方图标与可抓取的描述性链接文字），手机上纵向铺满；中英文同步。

- 博客：新增 /blog/ 与首篇文章《找不到 ChatGPT 里的一个数字，我用一天做了个插件》（X 原文，含封面与两张配图、原文链接和 BlogPosting 结构化数据）；页头导航与页脚加入博客和版本说明入口，sitemap 与发布白名单同步。

- 版本说明：新增 /release-notes/ 全部版本页（中英文、按月分组、可按月跳转、可收录），首页改为最近 6 条的紧凑列表并链接到全部页；新增 scripts/sync-release-notes.mjs 从扩展仓库同步版本说明（git 历史取日期、统一目录／大纲命名），数据更新至 0.108.0。

- Pricing：Pro 卡的「Save $7.09」标签从标题行移到划线原价 $19.99 正上方，与现价并排，突出优惠。

- 按钮：首屏与底部浮动的「免费试用」按钮参照 Dia 改为 440×56 宽胶囊，手机上为屏宽减 32px。
- 修复：How it works 窗口在手机上恢复侧边栏在上、回答在下的单列布局，此前两列规则把回答区挤成单字换行。

- Features：新增首位宽卡片「长对话 · Pro」（AI 忘了，你还能找回来），文案写明 AI 会顾不上前文、页面只保留最近部分，Polaris 读取完整对话以便找回并交还上下文；演示从最新一轮滚回第一问、加载并跳到最早的回答，再从大纲导出 Markdown。Pricing 长对话说明精简，并改为适用于所有支持的平台。隐私政策中的平台范围待确认后另行更新。

- 首屏演示：去掉回答里的灰色占位横条，换成真实行程正文（每段车程、巴黎与瑞士、佛罗伦萨与罗马的逐日安排、两人预算分配，中英文）；ChatGPT 左侧栏的灰色方块换成新对话、搜索、资料库、探索图标。

- 演示图标：平台图标自带约 20% 白边，此前在浏览器标签、地址栏和侧边栏头部显示偏小；现统一按视觉大小设定（浏览器栏 20px 抵消留白、侧边栏平台徽标 24px 圆底撑满、Polaris 图标 17–22px），首屏与 Features 演示一致。

- SEO／AEO：首屏标题新增视觉隐藏的 #hero-description（定义句加完整平台列表，中英文），通过 aria-describedby 关联 H1，为平台图标提供可抓取、可朗读的语义；SEO 测试同步校验。

- 首屏下方：删除与首屏和 FAQ 重复的定义句及支持平台列表；#platforms 锚点改到 FAQ「支持哪些 AI 对话网站？」，从页脚点击会自动展开该问；SEO 测试改为校验 FAQ 中的定义句与平台列表。

- 首屏：标题下方新增一行说明「为长篇 AI 对话而做的浏览器扩展，支持 Chrome、Edge 和 Firefox」（英文同步），移除 See how it works 文字链接，只保留 Free trial 按钮。

- 修复：首屏演示容器缺少定位，光标坐标按外层首屏计算，偏到标题区；现已以演示容器为基准，并按箭头尖端偏移校正，首屏、Features 与 How it works 的光标均落在实际目录项、章节标题与按钮上。

- 演示文案：首屏、How it works 与 Features 中的对话统一改为「6 月两人 14 天欧洲行程」长规划（路线总览、每日行程、巴黎与瑞士、佛罗伦萨与罗马、预算与预订），表格、任务清单与搜索关键词同步，中英文一致；侧边栏图标补全 alt。

- 首屏：参照 Notion 产品页，介绍视频换成大尺寸浏览器窗口动画（ChatGPT 页面加真实 Polaris 侧边栏，依次演示回答生成时目录逐条出现、目录跳转、搜索、打开大纲），移除 Dia 式大半圆与背景字标，首屏文案保持原样；窄屏只显示窗口右侧以保证侧边栏可读。视频文字稿随视频一并移除。

- 更新记录：历史条目中的 Chapter View／章节视图／chapters 同样改为大纲（Outline），站内不再出现旧功能名。

- 命名统一：站内文案、OG 描述、定义句、FAQ、JSON-LD 功能列表、Features 卡片与视频文字稿中的 Chapter View／章节视图统一改为目录（Table of Contents）与大纲（Outline）；移除安装区「ZIP 版概念演示，目录／大纲对应导航／章节」的过时说明；更新记录历史条目保持原文。

- 安装区：商店切换改用 Chrome、Edge、Firefox 官方 SVG 图标（来自 MIT 许可的 alrra/browser-logos），替换此前的 CSS 示意图形。

- 安装区：商店卡片右上角新增 Chrome／Edge／Firefox 切换，标题、说明、按钮文字与链接随之切到对应官方商店，默认跟随访问者的浏览器，中英文同步。

- SEO／AEO：按 spec 改写 title、description、OG／Twitter（含图片尺寸、alt 与 og:locale）；首屏下新增定义句、11 个支持平台列表（#platforms）与依视频字幕整理的文字稿；新增 #faq 常见问题（含原 Pricing FAQ），与 FAQPage JSON-LD 逐字一致；JSON-LD 补全 Organization 联系方式、WebSite、SoftwareApplication（别名、版本 0.88.0、功能列表、Free／Pro 报价、商店 sameAs）、两条 HowTo；全站图片补描述性 alt，图标改名为 polaris-icon-*；sitemap 加 lastmod；仓库链接改为 Polaris-AI-Chat-Navigator；源站 Nginx 加 absolute_redirect off 修复 /support 跳转；新增 test/seo.test.js。

- 演示界面：按产品截图改为真实的 Chrome 侧边栏形态（标题栏、Polaris 字标与平台图标、设置齿轮、搜索框、目录｜大纲分段标签、点状底纹、灰色提问分组与白色卡片列表、当前项浅赤陶、底部 ↑ ◎ ↓ 浮钮；大纲为 Export 加可展开章节卡片；设置由齿轮进入），Features 六张卡片与 How it works 两个窗口统一使用。

- How it works：去掉左侧 01／02 序号；窗口改为真实界面：ChatGPT 页面补全正文与输入框，侧边栏换成扩展同款的目录／大纲／关于与设置胶囊、搜索 marker、用户提问胶囊和 marker 胶囊（当前项赤陶色），原有点击跳转、大纲折叠与自动演示保持不变。

- Features 演示：六张卡片统一改为「AI 对话页 + 真实 Polaris 侧边栏」，侧边栏按扩展源码还原（目录／大纲／关于与设置胶囊、搜索 marker、用户提问分组、marker 胶囊的悬停与选中、流式加载圈、大纲章节卡片、Marker 类型开关），使用扩展的真实中英文标签；窗口按 600×360 真实尺寸搭建后整体缩放进卡片。
- 收尾 CTA：去掉 Dia 式大半圆与底色块，改为纯居中排版。

- Pricing：按新方案改写 Free／Pro 权益，两栏同为六项逐行对照（平台数、TOC、Outline 导出 Markdown／HTML、对话留本机、深浅色、可调设置），Pro 的「全部平台」和「完整长对话 TOC」加粗突出；卡片下方新增长对话说明区，并排对比 Free 只见已加载回复与 Pro 可见全部回复，注明完整读取目前支持 ChatGPT 和 Gemini。

- Features：六张卡片的插图从静态骨架改为真实界面的自动操作演示（新增 assets/feature-demos.js），光标依次演示 Marker 跳转、章节切换、搜索筛选、流式生成、平台切换和 Marker 开关；只在卡片可见时播放，减少动态效果时显示静态画面。
- How it works：左侧列表改为 Dia 式衬线标题、未选中项灰显、去掉勾选清单；窗口进入视口即显示；自动光标在真实的目录和大纲窗口里点击演示，用户操作后暂停 12 秒。导航栏去掉 How it works，只保留 Features、Privacy、Pricing。

- 隐私区块：去掉 Dia 式虚线框与滚动开关条，改为与 Features 一致的 Polaris 风格：居中双行衬线标题、对比式引语和三张描边卡片（本地处理、只存本机不同步、由你掌控），文案均与隐私政策一致。

- 官网购买：Pricing 的 Get Pro 直接打开 Stripe 结账（官网统一 $12.90 买断），付款后在新增的 /checkout-return/ 页面显示许可证，可复制并在任意设备的 Polaris → 设置中兑换；返回页提供按结账邮箱找回许可证，不以跳转参数判断是否付款。扩展内购买仍按首次打开后 7 天 $12.90、之后 $19.99。
- 支付后端：改用扩展仓库的 license Worker（Stripe 测试模式），新增官网下单与凭浏览器内 claim token 取回许可证的接口；扩展结账返回地址改为 polaris-ai.work；许可证邮件优先使用 Cloudflare Email Sending 绑定。旧的 server/（USD 12）不再使用，未提交。
- 注意：官网当前连接的是测试 Worker，合入 main 前需替换为正式环境；Cloudflare 发件域名尚未开通。

- 官网 v2：参照 Dia 官网的叙事结构重排首页，沿用 Polaris Clay 设计体系。Hero 加入大号淡色 Polaris 字标，介绍视频放入产品窗口外壳，底部以大圆弧承接；How it works 标题改为“Polaris 读懂回答的层次”。
- 新增 Features 六卡 Bento（Marker、章节视图、搜索、边生成边导航、支持平台、Marker 设置）与 Privacy 虚线面板（开关标签横向滚动，内容与隐私政策一致），页尾新增收尾 CTA 圆弧区。
- 导航：中间胶囊改为 How it works／Features／Privacy，右上滚动后出现的 Free trial 胶囊改为底部居中常驻胶囊，接近安装区、收尾 CTA 和页脚时自动隐藏；页脚分组标题改为小号大写。
- 验证：7 项回归通过；1440／375／320px、中英文、浅深色检查无横向溢出和控制台报错。未合入 main，未发布线上。

- 官网：移除赞助区块与 PayPal 入口，清理对应样式、双语文案和初始化配置；安装区直接衔接更新记录，介绍视频、语言与主题切换保持正常。

- 移动端导航：header 改为随浅深色主题切换的全宽不透明底色，移除品牌外框及控件独立底色；保留原有触控范围、语言与主题切换、菜单和键盘焦点反馈，桌面导航保持原样。

- 政策页修复：底部导航随当前语言显示，中文仅显示中文、英文仅显示英文，移除中英文并排标签。

- 首页修复：平台图标改用文字基线对齐，移除旧的向下偏移，使图标与 Newsreader 标题的字形视觉中心一致。

- 视觉：全站同步 Polaris Clay，字标使用 Lora SemiBold Italic、标题使用 Newsreader、正文与操作使用 Inter；首页、功能示意、页脚和政策页共用暖纸／暖墨底色与赤陶色。
- 首页：移除主标题上方的中英文介绍，视频紧接按钮区，保留 28–48px 响应式间距；样式资源加入内容版本号。
- 发布范围：基于当前线上版本同步本轮视觉调整，保留现有功能示意、页脚和政策内容。
- 验证：7 项回归及 3 段内联脚本语法检查通过；375／1280px 中英文、浅深色共 8 组检查无横向溢出，按钮至视频间距为 32px。

- 品牌图标：同步扩展 dist/icons 中的最新陶土色星形图标，更新首页、功能示意图、页脚、结构化数据及四个政策页的 favicon，并为资源地址加入内容版本标记。

- 页脚调整：暂时隐藏产品分组中的“免费试用”，保留现有安装入口；作者署名恢复红色爱心，支持深浅色及无障碍文本。

- 页脚：采用品牌介绍、产品、安装与帮助、法律四列布局，支持中英文、浅深色主题和移动端分组。
- 入口：增加 Chrome、Edge、Firefox 正式商店安装链接；产品导航使用功能介绍、免费试用和更新日志；价格区上线前暂不展示价格入口，保留作者、联系邮箱与四项政策。
- 兼容：沿用现有分析设置授权逻辑，移除旧爱心节点的语言更新依赖，保证切换语言正常。


## 2026-11-04

- 官方规则：依据 OpenAI API、Sign in with ChatGPT 套餐用量及数据控制文档，更新中英文隐私政策、使用条款和安全说明。
- 边界：明确当前网页历史读取不提供 Responses 推理或套餐 OAuth 接入；套餐授权不含会话读取权限，官方文档、本地处理与用户同意不能代替平台许可。
- 推理与缓存：将公共 Responses 端点、store: false、stream: true 限定于相应套餐推理流程，区分本地缓存与厂商留存；未来接入须先满足平台资格、用户授权及披露要求。


## 2026-11-04

- 隐私政策：同步完整读取、缓存保留、复制导出及第三方关系，并保留官网分析、托管和外链支付披露。
- 法律与安全：新增使用条款、安全说明及退款政策；明确开源许可、第三方依赖、真实权限和本地缓存保护边界。
- 退款：未激活许可证购买后 14 天内可申请退款，激活后保留重复扣款、无法交付或激活等特定例外；激活不自动构成法定撤销权放弃。
- 入口：四个页面支持中英文及浅深色偏好，页脚、站点地图和静态部署清单同步更新；法律页面不初始化分析。
- 验证：7 项自动检查通过，四页中英文 375px 布局无横向溢出，浅深色显示与首页 375／768／1280px 页脚入口通过本地浏览器核对。

## 2026-11-04

- 官网：Pricing 改为 Free／Pro 双卡，桌面价格、权益与按钮对齐，移动端依次展示两卡；试用说明合并至标题下，精简重复对比表与底部购买区，保留 FAQ、Polaris 字体和陶土色，支持中英文与浅深色主题。
- 套餐：展示七天完整试用、$12.90 首次启用优惠与 $19.99 买断原价；Free 可用任意两个平台，Pro 包含长对话索引与不限设备。
- 接入：Get Pro 与免费入口引导安装并在 Polaris 内完成购买；官网不初始化试用、不虚构个人倒计时、不调用 Stripe 测试服务。
- 验证：静态脚本语法检查与现有 3 项下载、部署回归通过；375／768／1440px 中英文浅深色共 12 组布局、键盘焦点、FAQ 与安装跳转检查通过，页面脚本不运行时双卡和原生交互可用；中文标题按语义断行并补查至 320px，本轮未发布至线上。

## 2026-10-20

- 后端：新增独立的 Stripe 托管 Checkout 与 license key 服务，Polaris 一次性 US$12，授权全部功能、不限设备并包含后续更新；官网与扩展界面暂不改动。
- 可靠性：原始 webhook 签名与实际付款状态校验、固定 Price/数量/币种核对、事务去重、持久邮件重试，以及退款和争议后的授权状态核验。
- 安全：买家 HttpOnly cookie 查询订单、数据库仅保存许可证哈希、Ed25519 签名授权及测试/生产数据库隔离；敏感配置与服务源文件不进入静态站点发布目录。
- 验证：后端本地自动测试与语法检查通过；尚未使用真实 Stripe 测试密钥完成联调，未部署到 ECS，未启用正式收款。

## 2026-09-22

- 发布：下载按钮改用 GitHub Release 的固定 `latest/download/Polaris-AI.zip` 资产；扩展发布工作流先以 Draft Release 上传并校验版本 ZIP 与稳定别名，再发布到 Latest，避免 API 限流或资产上传竞态导致用户拿到旧包或 HTML 页面。
- 修复：下载按钮默认直达 `Polaris-AI-0.55.0-build-222.zip`；GitHub Latest Release API 被限流或拦截时继续下载该版本化 ZIP，不再回退到 HTML Release 页面。
- 部署：将 `polaris-ai.work` 的公网入口切换为阿里云 ESA，ECS 保留为静态源站；补充 NPM 源站 HTTPS、ACME 自动续期、ESA 回源配置和根域名 canonical 重定向流程。
- 部署：GitHub Actions Runner 增加可续传缓存与两阶段下载，避免官方安装包下载期间注册令牌过期。
- 修复：Runner 安装脚本兼容 Alibaba Cloud Linux 的旧版 `curl`，并在 Runner 根目录完成依赖检查及 systemd 服务安装。
- 安全：启用 ESA 源站防护，以 ECS 前缀列表限制 80/443 仅允许当前 ESA 回源 IPv4 网段，并记录先同步安全组再确认回源 IP 更新的维护顺序。

## 2026-09-14

- 部署：主站迁移至阿里云 ECS 的 Nginx 静态托管，`polaris-ai.work` 为唯一 canonical 域名，`www` 强制跳转至根域名；部署改为仓库专用 GitHub Actions runner 的原子 release 切换。
- 部署：当 ECS 已有边缘代理占用 80/443 时，原生 Nginx 改为仅监听 Docker 网桥 `172.17.0.1:8080`，由现有代理继续负责 TLS 和公网转发，避免中断既有服务。
- 分析：SLS STS 函数部署说明明确将严格 CORS 来源切换至 `https://polaris-ai.work`。
- SEO：主页、隐私页、支持页、Open Graph、Twitter、JSON-LD、sitemap、robots 和 Search Console 指引均改用新域名。

## 2026-09-11

- 发布：本地安装按钮和下载埋点改为解析主仓库 GitHub Latest Release 的版本化 ZIP 并直接下载；API 不可用时回退到 Release 页面，保留旧 ZIP 资源。
- 页面：Header 下方新增居中的当前支持平台横幅，标题使用普通字重，平台使用半角逗号分隔并同步 Polaris-for-Web README 的 9 个平台；语言入口改为带胶囊外框的翻译图标，并沿用主题规范颜色，图标上移 1px 与语言文字视觉居中；导航新增“更新记录”入口，并在赞赏区下方以安装教程同款卡片同步 Polaris 功能版本记录，默认展示最新 5 条，可展开全部并在底部收起。
- 归因：用户同意分析后，无 UTM 的首页访问及其后续 ZIP 下载统一记录为 `direct_share`/`direct`；UTM 和扩展同源入口继续保持更高优先级。
- 文档：同步说明直接归因也会包含书签、手动输入地址和被平台移除参数的链接，且不新增个人数据字段。

## 2026-09-09

- 埋点：Landing 到达事件不再要求 UTM；新增 `attribution_source` 和 `attribution_status`，缺少来源时明确记录 `unknown`/`missing`。
- 归因：新增同源 `/entry/extension/` 入口，扩展来源通过标签页级 `sessionStorage` 传递，避免依赖可能被浏览器清理的 UTM 参数。
- 兼容：浏览器分类增加可识别的 Arc；保留匿名设备、系统、视口和语言分类，不记录原始 User-Agent、完整 URL 或唯一标识。
- 发布：保留原有 ZIP URL，将其内容更新为扩展 `0.49.2(200)`，下载文件名同步更新为 `Polaris-AI-0.49.2-build-200.zip`。
- 文档：同步更新 SLS 索引字段、移动端查询示例、隐私说明、README 和 QA 记录。

## 2026-09-09

- 埋点：为 landing 到达和 ZIP 下载事件补充匿名设备、浏览器、系统、视口和语言分类；移动端在下载触摸操作开始时提前发起 SLS 请求，避免与浏览器下载处理产生竞态。
- 隐私：明确 `zip_download` 表示触发下载操作，不代表文件已成功保存；事件字段不包含原始 User-Agent、设备型号或 IP 地址。
- 下载：将本地 ZIP 下载后的文件名改为 `Polaris-AI-0.48.3-build-196.zip`，保留原始资源地址和下载埋点兼容性。
- 修复：Header 的 Download/下载 按钮改为纯色内底，主题渐变仅保留在边框与文字，移动端菜单继续保持无背景。
- 文案：将 Header 主按钮从“Install/安装”改为“Download/下载”，继续指向安装区域。
- 视觉：将本地安装标题旁的推荐 Badge 改为深浅主题自适应的黑白样式，去除渐变边框。
- 视觉：在本地安装标题右侧新增地区推荐 Badge，中文显示“中国大陆推荐”，英文显示“Recommended in Mainland China”。
- 国际化：中文 Footer 保留 “Made with” 英文表述，其余 Footer 文案继续本地化。
- 修复：安装按钮改为纯色内底，主题渐变仅保留在边框与文字，hover 不再填充渐变背景。

- 视觉：统一 Header、Hero 和安装区产品按钮为主题渐变文字与边框，hover 时仅使用纯色内底，不填充渐变背景。
- 排版：精简中文 Hero 标题并固定为两行，收紧中文专用字间距，避免单个汉字换行。
- 视觉：统一按钮为大圆角胶囊样式，保留按钮内部纯色和主题渐变边框/文字规则。
- 视觉：Hero banner 按钮恢复黑白风格，hover 使用黑白反转，不再显示主题渐变背景。
- 交互：统一 Header 和 Hero 锚点按钮的平滑滚动行为，并在开启减弱动画时自动使用无动画跳转。

## 2026-09-08

- 国际化：补齐简体中文能力区的 Chapter View 翻译，避免中文界面残留英文标题。
- 交互：移动端菜单取消当前安装项的白色选中背景和内部边框，保留菜单容器边界与键盘焦点提示。
- 视觉：将 Logo 粉紫强调色升级为橙、粉、蓝的主题渐变，仅用于编号、链接和交互强调状态。
- 主题：新增深色/浅色模式切换，首次访问跟随系统偏好，用户选择写入本地存储并在刷新后保持。
- 视觉：参考 Voyager 将语言控制改为导航外层的图标下拉菜单，并保留独立的胶囊主题开关。
- 修复：提高浅色模式下菜单入口 hover、focus 和展开状态的背景及图标对比度。
- 交互：统一导航、语言、主题、安装、视频、支持和页脚控件的 hover 反馈；焦点环改为深色白环、浅色黑环，并保留 ZIP 安装按钮的主题渐变样式。
- 交互：菜单按钮改为无边框图标，并增加三横线到关闭符号及菜单面板的过渡动效，同时使用随主题切换的高对比度焦点环。
- 设计：第二轮对齐 Vercel 的布局语言，将 Hero 改为左右分栏，能力区改为网格分隔，并统一使用低圆角、细边框和无渐变表面。
- 设计：移动端 Header 收敛为 Polaris Logo 加菜单图标，展开后显示安装、功能、GitHub 和语言切换，并支持 Escape 关闭与焦点回收。
- 设计：参考 Vercel 的极简信息层级，重构 landing page 为“产品价值、介绍视频、能力说明、安装选择、支持与隐私”的叙事结构，并改用黑色背景、白色文字、细边框和分层 CTA。
- 设计：保留 PayPal 支持入口的高对比橙色按钮，同时将链接、焦点和能力编号统一为 Logo 边框的粉紫色。
- 体验：顶部 Download 改为平滑滚动到安装区域，并将本地安装说明简化为四步操作。
- 体验：点击本地 ZIP 下载后显示短暂 loading 状态，避免重复点击并保留原生下载行为。
- 功能：接入阿里云 SLS WebTracking，记录 UTM 到达 landing page 和本地 ZIP 下载事件，并通过 STS 临时凭证发送。
- 部署：完成 `cn-hangzhou` 生产 SLS、RAM 和 FC 配置，并将 STS 接口地址写入 landing page。
- 功能：新增 Polaris 本地 ZIP 安装和 Chrome Web Store 安装入口，并提供四步本地安装说明。
- 功能：landing homepage 支持英语和简体中文切换，首次访问跟随浏览器语言，用户选择保存到浏览器本地。
- 设计：参考 Readmate 的宽版透明导航，将 Download 设为 header 主按钮，保留其他入口为次级链接。
- 资源：新增当前 `Polaris-for-Web-0.48.3-build-196.zip` 离线安装包。
- 部署：新增 GitHub Actions Pages 部署流程，`main` 分支更新后自动发布 landing page。
