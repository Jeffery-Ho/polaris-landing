// Canonical FAQ copy for AEO. The dedicated /faq/ page is generated from this file.
// Homepage shows only `homeFaqIds`. Keep answers as plain text so FAQPage JSON-LD can match.

export const homeFaqIds = ["n1", "n2", "s1", "l1", "e1", "l2"];

export const faqSections = [
  { id: "navigator", en: "Navigator", zh: "导航", items: ["n1", "n2", "n3"] },
  { id: "privacy", en: "Privacy", zh: "隐私", items: ["l2"] },
  { id: "search", en: "Heading search", zh: "标题筛选", items: ["s1", "s2"] },
  { id: "outline", en: "Outline", zh: "大纲", items: ["o1", "o2"] },
  { id: "long-chat", en: "Long chats", zh: "长对话", items: ["l1", "l3"] },
  { id: "export", en: "Export", zh: "导出", items: ["e1", "e2", "e3"] },
  { id: "install", en: "Install and Pro", zh: "安装与 Pro", items: ["what", "sites", "zip", "browsers", "free", "devices", "renewal"] }
];

export const faqItems = {
  n1: {
    en: {
      q: "ChatGPT conversation navigator disappeared or missing on the right — what can I do?",
      a: "On long or older chats, ChatGPT loads messages on demand and rolls out UI changes, so the built-in right-side conversation navigator / table of contents often disappears, goes missing, or shows only recent turns — clearing cache or reloading rarely brings it back. Polaris: AI Chat Navigator is a separate browser extension that builds its own sidebar table of contents (questions, headings, and sections) without relying on ChatGPT's built-in navigator. Click any item to jump directly to the original text; with Polaris Pro Long conversation mode, earlier messages are also kept available in page memory. Works in Chrome, Edge, and Firefox."
    },
    zh: {
      q: "ChatGPT 右侧的对话导航 / 目录消失或不见了，怎么办？",
      a: "在较长或较早的对话里，ChatGPT 网页会按需加载消息并调整界面，官方右侧对话导航 / 目录经常消失、不见或只显示最近几轮，清缓存或重新登录通常也无法恢复。Polaris: AI Chat Navigator 是独立浏览器扩展，不依赖官方导航，会在侧边栏自己生成目录（提问、标题、小节），点击即可直达原文；开启 Polaris Pro 长对话模式后，还能在当前页内存中保留更早的消息便于跳转。支持 Chrome、Edge、Firefox。"
    }
  },
  n2: {
    en: {
      q: "Is there an extension that adds a table of contents / TOC to ChatGPT?",
      a: "Yes. Polaris automatically generates a table of contents beside the conversation on chatgpt.com; click an item to jump to it. The same extension also works on Claude, Gemini, Grok, Doubao, Kimi, Qwen, Yuanbao, Diandian AI, Manus, and DeepSeek — 11 platforms in total. The free plan can use 2 platforms at a time."
    },
    zh: {
      q: "有没有给 ChatGPT 加目录 / TOC 的插件？",
      a: "有。Polaris 会在 chatgpt.com 对话旁自动生成目录，点击即可跳转；同一扩展也支持 Claude、Gemini、Grok、豆包、Kimi、通义千问、元宝、点点 AI、Manus 和 DeepSeek，共 11 个平台。免费版可同时用 2 个平台。"
    }
  },
  n3: {
    en: {
      q: "How do I jump back to an earlier question in a long chat?",
      a: "After you install Polaris, open or refresh the conversation. The sidebar table of contents lists your questions and the headings in the answers. Click any item to jump there instead of scrolling up."
    },
    zh: {
      q: "长对话里怎么快速回到之前某个提问？",
      a: "安装 Polaris 后打开或刷新对话，侧边栏目录会列出你的提问和回答里的标题。点任意一项跳到对应位置，不用一直往上滑。"
    }
  },
  s1: {
    en: {
      q: "Why doesn't Ctrl+F find anything in a long ChatGPT chat?",
      a: "In very long chats the page often only mounts part of the messages, so the browser's find command searches only what is currently loaded. Use Polaris to filter by questions, AI replies, or pinned items while searching loaded page text in the Table of Contents and Outline, step through matches one by one, and try Long conversation mode to search retained earlier messages."
    },
    zh: {
      q: "为什么在长 ChatGPT 对话里 Ctrl+F 搜不到？",
      a: "超长对话里页面往往只挂载一部分消息，浏览器查找只搜当前已加载内容。用 Polaris 可直接检索页面正文，并按提问、回答或星标筛选并逐条步进跳转；开启长对话模式后还能搜索保留下来的更早消息。"
    }
  },
  s2: {
    en: {
      q: "How do I search inside the current ChatGPT conversation?",
      a: "ChatGPT's own search is mainly for finding chats across your history. Polaris can filter headings and sections in the current conversation's Table of Contents and Outline by keyword, then jump to a match."
    },
    zh: {
      q: "ChatGPT 怎么在当前对话里搜索？",
      a: "ChatGPT 自带搜索主要是跨聊天找会话。Polaris 可在当前对话的目录和大纲里按关键词筛选标题与小节并跳转。"
    }
  },
  o1: {
    en: {
      q: "What is the difference between Table of Contents and Outline?",
      a: "In Polaris, Table of Contents lists questions, headings, and sections in the sidebar so you can jump to them. Outline expands a long answer by heading level so you can read it section by section, search, copy a single section, or export as Markdown or HTML."
    },
    zh: {
      q: "目录和大纲有什么区别？",
      a: "在 Polaris 中，目录用于列出提问、标题和小节并快速跳转；大纲按层级展开长回答，可逐节阅读、搜索、复制单节或导出为 Markdown / HTML。"
    }
  },
  o2: {
    en: {
      q: "How do I read or copy only one section of a long answer?",
      a: "Open the Polaris Outline, expand the long answer by section, and select that section to read or copy it."
    },
    zh: {
      q: "长回答里怎么只读或只复制某一节？",
      a: "打开 Polaris 的大纲视图，按小节展开长回答，选中需要的那一节即可阅读或复制。"
    }
  },
  l1: {
    en: {
      q: "Earlier messages in a very long chat do not appear in the table of contents. What can I do?",
      a: "Polaris Free covers messages already loaded on the page and includes a free Long conversation mode trial on 1 long chat per day. Polaris Pro unlocks unlimited Long conversation mode to keep earlier messages across all chats. It does not enlarge the AI's context window. Retained messages live only in the current page's memory; they are cleared when you refresh or switch chats, and they are not written to disk, synced, or uploaded."
    },
    zh: {
      q: "超长对话里更早的消息进不了目录怎么办？",
      a: "Polaris 免费版覆盖页面已加载消息，并每日提供 1 次长对话模式免费体验；购买 Polaris Pro 可在所有超长对话中不限次数开启（不扩大 AI 上下文）。保留的消息仅存于当前页内存，刷新或切换会话即清除，不写磁盘、不同步、不上传。"
    }
  },
  l2: {
    en: {
      q: "Does Polaris upload my chat content?",
      a: "No. Polaris reads the answers on the page you have open and builds its navigation locally in your browser. Conversation content is not sent to the developer or to third-party servers. Messages kept by Long conversation mode live only in the current page's memory and are cleared when you refresh or switch chats; they are not written to disk, synced or uploaded. Pro license checks use a random installation identifier, not your chats. See the privacy policy for full details."
    },
    zh: {
      q: "Polaris 会上传我的对话内容吗？",
      a: "不会。Polaris 只读取你当前打开页面上的回答，并在浏览器本地生成导航；对话内容不会发送给开发者或任何第三方服务器。长对话模式保留的消息只在当前页内存中，刷新或切换会话即清除，不写磁盘、不同步、不上传。Pro 许可证校验只使用随机的安装标识，不涉及对话内容。详见隐私政策。"
    }
  },
  l3: {
    en: {
      q: "What kind of long chats need Polaris most?",
      a: "Polaris is most useful for research, coding, planning, and long chats where you keep asking follow-up questions and need to go back to one passage. A few short turns usually do not need it."
    },
    zh: {
      q: "什么样的长对话最需要 Polaris？",
      a: "Polaris 最适合调研、写代码、写方案以及需要多轮追问、反复回看某一段的长对话；如果只是短聊几句通常用不到。"
    }
  },
  e1: {
    en: {
      q: "How do I export a ChatGPT conversation as Markdown or HTML?",
      a: "In the Polaris Outline you can copy a single section, print/save to PDF, generate a Context Handoff bundle, or export as Markdown or HTML. The free plan includes up to 3 Markdown or HTML exports per day plus 1 daily Handoff or PDF trial; Pro unlocks unlimited exports, PDF print views, Handoff, and Pinned-only exports. Everything runs locally in your browser."
    },
    zh: {
      q: "怎么把 ChatGPT 对话导出成 Markdown 或 HTML？",
      a: "在 Polaris 的大纲中可复制单节、打印另存为 PDF、一键生成续聊上下文，或导出为 Markdown / HTML。免费版每日可导出 3 次文件并共享 1 次续聊或 PDF 体验；Pro 解锁无限次全部导出、PDF 与「仅星标」局部精选导出，全程本地完成不上传。"
    }
  },
  e2: {
    en: {
      q: "Why are earlier messages missing from the export?",
      a: "Polaris exports include only messages that are currently loaded and readable on the page. Load more history first, or turn on Polaris Pro Long conversation mode, then export again."
    },
    zh: {
      q: "为什么导出里没有更早的消息？",
      a: "Polaris 导出只包含当前页面能读到的已加载消息；可先加载更多历史记录，或开启 Polaris Pro 长对话模式后再导出。"
    }
  },
  e3: {
    en: {
      q: "How do I continue the conversation in another AI after exporting?",
      a: "Click Handoff in the Polaris Outline toolbar (or copy the continuation prompt in the export dialog) to package the conversation context with a ready-to-paste recap prompt for a new AI chat."
    },
    zh: {
      q: "导出后怎么在另一个 AI 里接着聊？",
      a: "点击 Polaris 大纲顶栏的「续聊上下文」（或在导出弹窗复制续聊提示词），即可连同精简 Markdown 上下文与开场指令一键复制，直接粘贴进新对话接着聊。"
    }
  },
  what: {
    en: {
      q: "What is Polaris?",
      a: "Polaris is a Chrome extension with a free plan that automatically generates a table of contents showing questions, headings, and sections in the sidebar. Click an item to jump directly to the corresponding content. The Outline lets you read one long answer section by section."
    },
    zh: {
      q: "什么是 Polaris？",
      a: "Polaris 是一款提供免费版的 Chrome 扩展：它会在侧边栏自动生成目录，列出提问、标题和小节，点击一项即可跳到对应内容。在大纲里可以逐节阅读一条长回答。"
    }
  },
  sites: {
    en: {
      q: "Which AI chat sites does Polaris support?",
      a: "Polaris works on ChatGPT, Claude, Gemini, Grok, Doubao, Kimi, Qwen, Yuanbao, Diandian AI, Manus, and DeepSeek."
    },
    zh: {
      q: "Polaris 支持哪些 AI 对话网站？",
      a: "Polaris 支持 ChatGPT、Claude、Gemini、Grok、豆包、Kimi、通义千问、元宝、点点 AI、Manus 和 DeepSeek。"
    }
  },
  zip: {
    en: {
      q: "Can I install Polaris without a browser store?",
      a: "Yes. Download the Polaris ZIP package from the homepage and unzip it. Open chrome://extensions, turn on Developer mode, click Load unpacked, and select the unzipped Polaris folder. Then refresh your AI chat page."
    },
    zh: {
      q: "不通过应用商店，也能安装 Polaris 吗？",
      a: "可以。在 Polaris 官网下载 ZIP 安装包并解压；打开 chrome://extensions，开启开发者模式，点击“加载已解压的扩展程序”，选择解压后的 Polaris 文件夹，然后刷新 AI 对话页面。"
    }
  },
  browsers: {
    en: {
      q: "Does Polaris work on Edge or Firefox?",
      a: "Yes. Polaris is available for Chrome, Microsoft Edge, and Firefox. Use the install links on the homepage to open each official store listing."
    },
    zh: {
      q: "Polaris 支持 Edge 或 Firefox 吗？",
      a: "支持。Polaris 提供 Chrome、Microsoft Edge 和 Firefox 版本，可通过官网的安装链接打开各自的官方商店页面。"
    }
  },
  free: {
    en: {
      q: "Is Polaris free?",
      a: "Yes. Polaris Free automatically enables your first 2 platforms, includes 1 free Long conversation mode trial per day, up to 3 pins per chat, 1 daily Handoff or PDF trial, and up to 3 Markdown or HTML exports per day. Polaris Pro is a one-time purchase (US$7.99 worldwide, or CN¥42 in mainland China) that unlocks all 11 platforms, unlimited Long chats, unlimited pins with Pinned-only exports, and unlimited Handoff, PDF, and exports."
    },
    zh: {
      q: "Polaris 免费吗？",
      a: "可以免费使用。Polaris 免费版自动启用前 2 个常用平台，每日提供 1 次长对话模式体验、每对话 3 个星标、每日 1 次续聊上下文或 PDF 体验及 3 次文件导出。Polaris Pro 一次买断（中国大陆 ¥42，其他地区 US$7.99），解锁全部 11 个平台、无限长对话、无限星标与「仅星标」局部导出及不限次数续聊/PDF/文件导出。"
    }
  },
  devices: {
    en: {
      q: "How many browsers can I use Polaris Pro on?",
      a: "Up to 3 browsers at a time, and you can share your Polaris Pro license with friends. Each browser profile counts separately, so Dia’s Work and Default count as 2. When all 3 are in use, Polaris lists them so you can deactivate one. You can redeem or recover your license from Polaris settings."
    },
    zh: {
      q: "Polaris Pro 可以在几个浏览器上使用？",
      a: "Polaris Pro 最多同时激活 3 个浏览器，可与朋友分享。同一浏览器的每个 Profile 单独计算，例如 Dia 的 Work 和 Default 算 2 个。名额用完时，Polaris 会列出已激活的浏览器，选一个停用即可。兑换和找回许可证都在 Polaris 设置里。"
    }
  },
  renewal: {
    en: {
      q: "Does Polaris Pro need renewing?",
      a: "No. Polaris Pro is a one-time purchase, with no subscription or automatic renewal."
    },
    zh: {
      q: "Polaris Pro 需要续费吗？",
      a: "不需要。Polaris Pro 只需购买一次，没有订阅或自动续费。"
    }
  }
};

export const faqPageMeta = {
  en: {
    title: "FAQ: ChatGPT Table of Contents · Polaris",
    description: "How Polaris adds a ChatGPT table of contents when the built-in navigator disappears, filters headings in the current chat, outlines long answers, and keeps chats local. Install, Pro, and privacy answers.",
    h1: "Frequently asked questions",
    lead: "How Polaris navigates long AI chats, filters headings in the current conversation, outlines answers, and exports — and what stays in your browser."
  },
  zh: {
    title: "常见问题：ChatGPT 长对话目录 · Polaris",
    description: "Polaris 如何在 ChatGPT 右侧导航消失时生成目录、在当前对话里按标题筛选、用大纲阅读长回答，以及对话如何留在本地。含安装、Pro 与隐私说明。",
    h1: "常见问题",
    lead: "Polaris 如何为长对话做导航、按标题筛选、大纲和导出，以及哪些内容只留在你的浏览器里。"
  }
};

export const faqRelatedHtml = {
  en: `    <p class="faq-related">Using ChatGPT? See the <a href="../chatgpt-table-of-contents/">ChatGPT table of contents</a> page. Using Claude? See the <a href="../claude-conversation-navigator/">Claude conversation navigator</a>. Product overview and install are on the <a href="../">homepage</a>.</p>`,
  zh: `    <p class="faq-related">在用 ChatGPT？查看 <a href="../chatgpt-table-of-contents/">ChatGPT 长对话目录</a>。在用 Claude？查看 <a href="../claude-conversation-navigator/">Claude 对话导航</a>。产品介绍和安装见<a href="../">首页</a>。</p>`
};

export function allFaqIds() {
  return faqSections.flatMap((section) => section.items);
}

export function faqPageEntities(locale = "en") {
  return allFaqIds().map((id) => ({
    "@type": "Question",
    name: faqItems[id][locale].q,
    acceptedAnswer: { "@type": "Answer", text: faqItems[id][locale].a }
  }));
}

export function homeFaqEntities() {
  return homeFaqIds.map((id) => ({
    "@type": "Question",
    name: faqItems[id].en.q,
    acceptedAnswer: { "@type": "Answer", text: faqItems[id].en.a }
  }));
}

export function faqId(pageUrl) {
  return `${pageUrl}#faq`;
}

export function faqRef(pageUrl) {
  return { "@id": faqId(pageUrl) };
}

export function faqPageNode(pageUrl, entities, extras = {}) {
  return {
    "@type": "FAQPage",
    "@id": faqId(pageUrl),
    url: pageUrl,
    inLanguage: extras.inLanguage || "en",
    ...(extras.name ? { name: extras.name } : {}),
    ...(extras.description ? { description: extras.description } : {}),
    mainEntity: entities
  };
}
