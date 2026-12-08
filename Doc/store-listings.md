# Store listings and off-site copy

Updated 2026-12-08 (synced with Linear `POL-16`). Paste these into the store dashboards by hand; nothing here is published automatically. Keeps the `POL-16` conversion structure, feature disclaimers, and OpenAI non-affiliation notice, while adding the 11-platform scope (single sentence to avoid keyword-spam rejection), Free vs Pro differences, and missing-navigator / privacy FAQs.

## Current state (checked 2026-11-17)

| Store | Name | Short description | Long description | Privacy policy |
|---|---|---|---|---|
| Firefox Add-ons (AMO API v5) | Polaris: AI Chat Navigator | Old text: "Show heading markers for supported AI web answers and jump to headings from the right edge." | **Empty** (`description: null`) | **Not set** (`has_privacy_policy: false`) |
| Chrome Web Store | Polaris: AI Chat Navigator | Sync with summary below | Sync with EN/ZH copy below | Check link |
| Edge Add-ons | — | Not checked here | Not checked here | Not checked here |

AMO also shows `support_url` as `https://polaris-ai.work` (no trailing slash) and a support email that differs from `support@polaris-ai.work`. Point support to `https://polaris-ai.work/contact/`, and decide which email the stores should show.

Chrome Web Store has rejected a full list of platforms as keyword spam once before. Keep the full 11-platform list to the single sentence under `SUPPORTED PLATFORMS` and do not repeat it elsewhere in the description.

## Name (all stores)

Polaris: AI Chat Navigator

## Short description (Summary)

- EN (129 chars, ≤132 chars for Chrome): `ChatGPT table of contents & navigator extension: search, outlines, and Markdown/HTML export. Also works on Claude, Gemini & more.`
- ZH: `告别反复滚动，为 ChatGPT、Claude、Gemini 等长对话提供目录、搜索、大纲与 Markdown / HTML 导出的浏览器扩展。`

## Long description, English

```markdown
# Polaris — ChatGPT Navigator & TOC for Long Chats

Navigate long ChatGPT conversations without endless scrolling.

Polaris is a browser extension that makes long ChatGPT conversations easier to navigate, search, read, and export. With an automatic table of contents, chat search, interactive outlines, and export tools, you can quickly find earlier answers and focus on the content that matters.

Whether you're studying, coding, researching, or working on complex projects, Polaris helps you stay organized and work with lengthy conversations more efficiently.

## FEATURES

### 🧭 CHATGPT NAVIGATOR & TABLE OF CONTENTS

Tired of scrolling through long ChatGPT conversations to find an earlier answer?

Polaris automatically generates a ChatGPT Table of Contents (TOC), making it easy to navigate between questions, headings, and answer sections.

✅ Automatically generate a table of contents

✅ View questions, headings, and sections in the sidebar

✅ Jump directly to a selected section

✅ Navigate between earlier questions and responses

✅ Explore long conversations without endless scrolling

### 🔎 CHATGPT CHAT SEARCH

Looking for a specific topic in your current ChatGPT conversation?

Polaris helps you search headings and sections to quickly locate relevant content.

✅ Search headings and sections by keyword

✅ Find matching chapters within the current chat

✅ Jump directly to matching sections

✅ Locate important topics without manually scrolling

Search works with available headings and sections in the current conversation. It does not search across your entire chat history.

### 📑 CHATGPT OUTLINE

Read long ChatGPT responses like structured documents.

Polaris provides an interactive, hierarchical outline that lets you focus on individual chapters and return to their original locations.

✅ View responses as structured outlines

✅ Expand and collapse chapters

✅ Focus on specific sections

✅ Read selected content directly in the sidebar

✅ Jump to the corresponding section in the original conversation

✅ Copy individual chapters

### 📚 CHATGPT LONG CHAT

Working with hundreds of messages in one ChatGPT conversation?

Polaris helps make long chats easier to navigate, read, and revisit.

✅ Organize loaded conversation content into a navigable view

✅ Navigate earlier questions and responses

✅ Browse available content through the table of contents

✅ Read loaded sections in Outline mode

✅ Find relevant chapters without repeatedly scrolling

Long Conversation Mode is a Pro feature. It works with conversation content available to Polaris and does not extend ChatGPT's context window or accelerate AI response generation.

### 📤 CHATGPT EXPORT — MARKDOWN & HTML

Found a useful ChatGPT conversation you want to save?

Export ChatGPT to Markdown or HTML, or copy individual chapters for later use.

✅ Export ChatGPT to Markdown (.md)

✅ Export ChatGPT to HTML (.html)

✅ Copy individual chapters

✅ Save available conversation content locally

✅ Use a suggested continuation prompt when needed

Markdown is useful for documentation, notes, and editing. HTML provides a readable format that can be opened in a browser.

Exports include messages that have been loaded and are available to Polaris. Older messages that have not been loaded may not be included.

━━━━━━━━━━━━━━━━━━━━

## SUPPORTED PLATFORMS

Works across 11 AI chat platforms: ChatGPT, Claude, Gemini, Grok, Doubao, Kimi, Qwen, Yuanbao, Diandian AI, Manus, and DeepSeek.

## FREE & PRO

**Free**
- Use on 2 supported platforms at a time (switch anytime)
- Table of Contents, Outline, and in-chat search for messages already loaded on the page
- Up to 3 successful Markdown or HTML exports per day
- No account or payment details required

**Pro (one-time purchase, no subscription)**
- Unlocks all 11 supported platforms at once
- Long Conversation Mode: keeps more earlier messages in current-page memory so you can still jump to them in very long chats
- Unlimited Markdown and HTML exports (also unlimited during the 7-day Pro trial)
- Activates up to 3 browsers/profiles at a time
- One-time price: US$7.99 (CN¥42 on mainland China networks)

━━━━━━━━━━━━━━━━━━━━

## FREQUENTLY ASKED QUESTIONS

**Q: The conversation navigator on the right of ChatGPT disappeared or is missing. Can Polaris help?**

A: Yes. On long or older threads, ChatGPT loads messages on demand, so its built-in right-side navigator often disappears or shows only recent turns. Polaris builds an independent Table of Contents in the sidebar without relying on ChatGPT's built-in navigator.

**Q: Can I jump to an earlier answer in ChatGPT?**

A: Yes. Polaris generates a table of contents that lets you navigate between questions, headings, and answer sections.

**Q: Can I search within a ChatGPT conversation?**

A: Yes. Polaris searches available headings and sections within your current conversation. It does not provide full-text search across all messages or your entire chat history.

**Q: Can I read individual chapters?**

A: Yes. Outline mode lets you focus on specific chapters, read content in the sidebar, and jump back to the original conversation.

**Q: Does Polaris support long ChatGPT chats?**

A: Yes. Polaris helps you navigate and read loaded content in long conversations. With Pro Long Conversation Mode, more earlier messages stay available in page memory. It does not increase ChatGPT's context window.

**Q: Can I export my ChatGPT conversations?**

A: Yes. You can export available conversation content to Markdown or HTML, or copy individual chapters. Free includes up to 3 successful exports per day; Pro is unlimited.

**Q: Does Polaris upload my chat content?**

A: No. Polaris reads only the chat page you currently have open and builds its navigation locally in your browser. Conversation content is never sent to the developer or any third party. Pro license checks use a random installation identifier, never your chats.

━━━━━━━━━━━━━━━━━━━━

## MAKE LONG CHATGPT CONVERSATIONS EASIER TO USE

Spend less time scrolling and more time working with your conversations.

Navigate with a ChatGPT TOC, find topics with chat search, read through interactive outlines, and save useful content in Markdown or HTML.

**Polaris — Find your way through long ChatGPT conversations.**

Website: https://polaris-ai.work/
Privacy policy: https://polaris-ai.work/privacy.html
Support: https://polaris-ai.work/contact/

Polaris is an independent browser extension and is not affiliated with, endorsed by, or sponsored by OpenAI or any other AI provider.
```

## Long description, Simplified Chinese

```markdown
# Polaris — 让 ChatGPT 长对话更容易使用

告别无休止的滚动，轻松找到 ChatGPT 对话中的重要内容。

Polaris 是一款专为长对话设计的浏览器扩展程序，让你可以快速浏览、查找、阅读和保存 ChatGPT 对话。不论对话有多长，都能通过清晰的目录、便捷的搜索和大纲视图，轻松找到需要的信息。

无论是学习、编程、研究，还是处理复杂项目，Polaris 都能帮助你快速回顾之前的回答，聚焦重要内容，让每一次对话都更有价值。

## 核心功能

### 🧭 对话导航 — 长对话，一键跳转

还在为了查找之前的某个回答，反复向上滚动页面吗？

Polaris 会自动为 ChatGPT 对话生成目录，将问题、标题和回答章节清晰地展示在侧边栏，让你轻松找到想看的内容。

✅ 自动生成对话目录
✅ 清晰展示问题、标题和回答章节
✅ 点击目录，快速跳转到对应位置
✅ 在之前的问题和回答之间轻松切换
✅ 无需反复滚动，也能快速浏览长对话

### 🔎 对话内搜索 — 想找什么，一搜就到

记得之前聊过某个话题，却找不到具体位置？

只需输入关键词，Polaris 就能帮你查找当前对话中匹配的标题和章节，并快速跳转到相应内容。

✅ 输入关键词，快速查找标题和章节
✅ 清晰显示当前对话中的匹配结果
✅ 点击搜索结果，直接定位内容
✅ 无需逐条翻找，轻松找到相关主题

搜索仅针对当前对话中可访问的标题和章节，不支持跨历史对话搜索，也不提供所有消息的全文搜索。

### 📑 大纲阅读 — 展开章节，聚焦重点

ChatGPT 的回答太长，想只看其中某个部分？

Polaris 可以将回答整理成层级清晰的大纲，让你像阅读文档一样浏览内容。想看哪一节，就展开哪一节，还能随时跳回原始对话。

✅ 将长回答整理成清晰的大纲结构
✅ 自由展开或折叠章节
✅ 聚焦阅读感兴趣的部分
✅ 直接在侧边栏查看章节内容
✅ 一键定位到原始对话中的对应位置
✅ 复制需要的章节内容

### 📚 长对话模式 — 聊了上百条，也能接着读

一段 ChatGPT 对话积累了大量消息，回顾起来越来越困难？

Polaris 可以帮助你更方便地浏览和阅读长对话中已经加载的内容，让之前讨论过的话题更容易查找和回顾。

✅ 将已加载的对话内容整理成清晰的导航结构
✅ 快速找到之前的问题和回答
✅ 通过目录浏览可访问的历史内容
✅ 在大纲模式中阅读已加载的章节
✅ 减少反复滚动，轻松回顾长对话

长对话模式属于 Pro 功能，仅处理 Polaris 当前可访问的对话内容。该功能不会增加 ChatGPT 的上下文窗口，也不会加快 AI 生成回答的速度。

### 📤 内容导出 — 好回答，随时留存

遇到值得收藏的回答，想保存下来以后继续使用？

Polaris 支持将 ChatGPT 对话保存为 Markdown 或 HTML 文件，也可以只复制需要的章节，方便整理笔记、保存资料或后续编辑。

✅ 将对话导出为 Markdown（.md）文件
✅ 将对话导出为 HTML（.html）文件
✅ 单独复制指定章节
✅ 将可访问的对话内容保存到本地
✅ 根据需要使用续聊提示词，帮助延续之前的对话

Markdown 适合整理笔记、编写文档和后续编辑。

HTML 适合保存可阅读的内容结构，可以直接使用浏览器打开。

导出内容仅包含当前已加载且 Polaris 可以访问的消息。尚未加载的较早消息可能不会包含在导出文件中。

━━━━━━━━━━━━━━━━━━━━

## 支持的平台

支持 11 个主流 AI 对话平台：ChatGPT、Claude、Gemini、Grok、豆包、Kimi、通义千问、元宝、点点 AI、Manus 和 DeepSeek。

## 免费版与 Pro 区别

**免费版**
- 同时在 2 个已支持平台上使用（可随时切换）
- 提供当前页面已加载消息的目录、大纲与搜索功能
- 每天最多成功导出 3 次 Markdown / HTML
- 无需登录或填写支付信息

**Pro（一次买断，不订阅）**
- 解锁全部 11 个已支持平台
- 长对话模式：在当前页内存中保留更多早先消息，便于超长对话目录跳转
- 不限次数导出 Markdown / HTML（7 天 Pro 试用期间同样不限次数）
- 同一许可证最多同时激活 3 个浏览器 / Profile
- 一次买断价：中国大陆网络 ¥42，其他地区 US$7.99

━━━━━━━━━━━━━━━━━━━━

## 常见问题

**Q：ChatGPT 右侧的对话导航 / 目录消失或不见了，Polaris 能解决吗？**

A：可以。ChatGPT 在超长或旧对话里会按需加载消息，官方右侧导航经常消失或不完整。Polaris 不依赖官方导航，会在侧边栏独立生成目录，点击即可直达原文。

**Q：Polaris 是什么？**

A：Polaris 是一款 AI 对话导航浏览器插件，帮助你通过自动目录、对话内搜索、大纲阅读和内容导出等功能，更高效地使用长对话。

**Q：可以快速找到 ChatGPT 之前的回答吗？**

A：可以。Polaris 会自动生成对话目录，你可以点击问题或章节，直接跳转到对应位置，不必反复滚动页面。

**Q：可以搜索 ChatGPT 对话内容吗？**

A：可以。Polaris 支持通过关键词查找当前对话中可访问的标题和章节。但不支持跨历史对话搜索，也不提供所有消息的全文搜索。

**Q：大纲模式有什么作用？**

A：大纲模式可以将长回答整理成层级清晰的结构。你可以展开指定章节、直接阅读其中的内容，也可以跳转回原始对话中的对应位置。

**Q：Polaris 支持很长的 ChatGPT 对话吗？**

A：支持。Polaris 可以帮助你浏览和阅读长对话中已加载的内容；开启 Pro 长对话模式后可在当前页内存保留更多早期消息。但它不会扩展 ChatGPT 的上下文窗口。

**Q：可以保存或导出 ChatGPT 对话吗？**

A：可以。Polaris 支持将当前可访问的对话内容导出为 Markdown 或 HTML 文件，也可以单独复制需要的章节。免费版每天最多成功导出 3 次，Pro 不限次数。

**Q：Polaris 会上传我的对话内容吗？**

A：不会。Polaris 只读取你当前打开页面上的回答，并在浏览器本地生成导航，对话内容不会发送给开发者或任何第三方。Pro 许可证校验只使用随机安装标识，不涉及对话内容。

━━━━━━━━━━━━━━━━━━━━

## 让每一段 ChatGPT 长对话都更有价值

不再为了寻找某个重要回答而反复滚动页面。

快速浏览对话目录，搜索感兴趣的主题，展开大纲聚焦阅读，再将有价值的内容保存下来。

**Polaris — 让每一段 ChatGPT 长对话都有迹可循。**

官方网站：https://polaris-ai.work/zh/
隐私政策：https://polaris-ai.work/privacy.html
支持与联系：https://polaris-ai.work/contact/

Polaris 是独立开发的浏览器扩展程序，与 OpenAI 或其他 AI 厂商不存在隶属关系，也未获得其认可或赞助。
```

## Firefox-specific fields

- Summary (≤250 chars): use the English short description above.
- Description: the English long description; add the Chinese one as the zh-CN localization.
- Privacy policy: AMO accepts the policy text itself, not only a link. Paste the extension section of `privacy.html` and keep the link to `https://polaris-ai.work/privacy.html`.
- Homepage: `https://polaris-ai.work/`. Support site: `https://polaris-ai.work/contact/`.

## Screenshots

Use the five 1280×800 frames in `polaris-cws-screenshots-en/` on all three stores (Table of Contents, Markers, Outline, Search, Where it works). They are illustrations built from the website's demos, not captures of the live extension. Replace them with real captures on chatgpt.com and claude.ai when you have them, and use the same captures on the two landing pages.

## GitHub README and off-site mentions

Use the full name and link to the website. Suggested opening for the extension repository README:

```
# Polaris: AI Chat Navigator

A browser extension that adds a Table of Contents, an Outline, in-chat search, and Markdown/HTML export to long AI chat answers on ChatGPT, Claude, Gemini and more. Conversations are processed locally.

- Website: https://polaris-ai.work/
- Chrome Web Store · Edge Add-ons · Firefox Add-ons: links on https://polaris-ai.work/#install
- Use cases: [ChatGPT table of contents](https://polaris-ai.work/chatgpt-table-of-contents/), [Claude conversation navigator](https://polaris-ai.work/claude-conversation-navigator/)
```

When answering related community questions (for example "how to navigate long ChatGPT answers" or "ChatGPT conversation navigator disappeared"), write "Polaris: AI Chat Navigator" in full and link the matching landing page, not the homepage alone. This helps tell it apart from other products called "Polaris AI".
