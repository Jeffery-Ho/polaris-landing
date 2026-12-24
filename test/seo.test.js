import test from "node:test";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { buildZh } from "../scripts/build-zh.mjs";
import { buildSitemap, canReadGitLastmod, hreflangHtml, SITEMAP_PAGES } from "../scripts/sitemap.mjs";
import { breadcrumbListNode, breadcrumbRef } from "../scripts/breadcrumb-jsonld.mjs";
import { allFaqIds, faqItems, faqPageEntities, faqRef, homeFaqIds } from "../scripts/faq-data.mjs";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const definition = "Polaris is a Chrome extension with a free plan that automatically generates a table of contents showing questions, headings, and sections in the sidebar. Click an item to jump directly to the corresponding content.";
const platforms = ["ChatGPT", "Claude", "Gemini", "Grok", "Doubao", "Kimi", "Qwen", "Yuanbao", "Diandian AI", "Manus", "DeepSeek"];
const decode = (value) => value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const byType = (graph, type) => graph.find((node) => [].concat(node["@type"]).includes(type));
const graphOf = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];

test("homepage meta follows the SEO spec", async () => {
  const home = await read("index.html");
  assert.match(home, /<title>Polaris: AI Chat Navigator — ChatGPT Table of Contents<\/title>/);
  assert.match(home, /<meta name="description" content="Add a clickable table of contents beside long ChatGPT, Claude and Gemini chats\. Jump to any question or heading\. Runs locally\. Free to start\.">/);
  assert.match(home, /<link rel="canonical" href="https:\/\/polaris-ai\.work\/">/);
  for (const tag of ["og:locale", "og:image:width", "og:image:height", "og:image:alt"]) assert.match(home, new RegExp(`property="${tag}"`));
  assert.match(home, /name="twitter:image:alt" content="Polaris homepage: Navigate long AI conversations, with the Table of Contents beside a ChatGPT answer"/);
  assert.match(home, /<meta property="og:image" content="https:\/\/polaris-ai\.work\/assets\/polaris-website-preview\.jpg">/);
  assert.match(home, /<meta name="twitter:image" content="https:\/\/polaris-ai\.work\/assets\/polaris-og-home\.jpg">/);
  assert.match(home, /<meta property="og:image:width" content="1200">/);
  assert.match(home, /<meta property="og:image:height" content="1200">/);
  const shareImage = await readFile(new URL("../assets/polaris-website-preview.jpg", import.meta.url));
  assert.equal(shareImage.readUInt16BE(0), 0xffd8);
  assert.match(home, /<link rel="alternate" hreflang="en" href="https:\/\/polaris-ai\.work\/">/);
  assert.match(home, /<link rel="alternate" hreflang="zh-CN" href="https:\/\/polaris-ai\.work\/zh\/">/);
  assert.match(home, /<link rel="alternate" hreflang="x-default" href="https:\/\/polaris-ai\.work\/">/);
  assert.match(home, /<link rel="alternate" type="text\/plain" href="https:\/\/polaris-ai\.work\/llms\.txt" title="llms\.txt">/);
});

test("homepage exposes the definition, platforms, FAQ and alt text as crawlable HTML", async () => {
  const home = await read("index.html");
  const visible = home.slice(home.indexOf("<body"));
  assert.ok(visible.includes(definition), "definition sentence in visible text");
  assert.match(home, /id="faq"/);
  const platformAnswer = visible.match(/<details class="faq-item" id="platforms">[\s\S]*?<\/details>/);
  assert.ok(platformAnswer, "#platforms FAQ entry");
  for (const platform of platforms) assert.ok(platformAnswer[0].includes(platform), platform);
  assert.doesNotMatch(home, /<img[^>]*alt=""/);
  assert.doesNotMatch(home, /gpt-voyager/);
  const h1 = home.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal(h1.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), "Table of contents for long AI conversations.", "one crawlable copy of the H1");
  const heroDescription = home.match(/<p class="sr-only" id="hero-description"[^>]*>([^<]*)<\/p>/);
  assert.ok(heroDescription, "hero description for the platform marks");
  assert.ok(heroDescription[1].startsWith(definition), "hero description opens with the definition");
  // Chrome Web Store rejected a full platform list as keyword spam; hidden text must not repeat it either.
  assert.ok(platforms.filter((platform) => heroDescription[1].includes(platform)).length <= 4, "hidden hero description names only a few platforms");
  assert.match(home, /<h1 id="hero-title"[^>]*aria-describedby="hero-description"/);
  assert.doesNotMatch(home, /edge markers/i, "homepage does not describe page-edge markers");
  assert.doesNotMatch(home, /heading markers/i, "homepage does not name heading markers");
  assert.doesNotMatch(home, /hover to preview/i, "homepage does not describe a hover preview");
  assert.doesNotMatch(home, /标题标记/, "homepage does not name 标题标记");
});

test("JSON-LD describes the app, FAQ and both install paths, matching visible text", async () => {
  const home = await read("index.html");
  const graph = graphOf(home);
  const app = byType(graph, "SoftwareApplication");
  assert.equal(app.name, "Polaris: AI Chat Navigator");
  assert.equal(app.alternateName, "Polaris");
  assert.equal(app.description, definition);
  for (const field of ["url", "applicationCategory", "operatingSystem", "browserRequirements", "softwareVersion", "featureList", "screenshot", "offers"]) assert.ok(app[field], field);
  const version = JSON.parse(await read("site-version.json")).softwareVersion;
  assert.equal(app.softwareVersion, version);
  assert.match(version, /^\d+\.\d+\.\d+$/);
  assert.equal(app.isAccessibleForFree, true);
  assert.ok(app.offers.some((offer) => offer.price === "0"));
  assert.equal(byType(graph, "Organization").contactPoint.email, "support@polaris-ai.work");
  const productHunt = "https://www.producthunt.com/products/polaris-ai-chat-navigator";
  const org = byType(graph, "Organization");
  assert.ok(org.sameAs.includes(productHunt), "Organization sameAs includes canonical Product Hunt");
  assert.ok(app.sameAs.includes(productHunt), "SoftwareApplication sameAs includes canonical Product Hunt");
  for (const node of graph) for (const link of node.sameAs || []) {
    assert.doesNotMatch(link, /Polaris-for-Web/);
    assert.doesNotMatch(link, /[?&]launch=/);
  }
  const footer = home.slice(home.indexOf('id="footer"'));
  assert.match(
    footer,
    /href="https:\/\/www\.producthunt\.com\/products\/polaris-ai-chat-navigator"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*>Product Hunt<\/a>/
  );
  assert.doesNotMatch(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1], /Polaris-for-Web/, "structured data links the current repository");
  assert.ok(!graph.some((node) => node.aggregateRating), "no unearned aggregateRating");
  const faq = byType(graph, "FAQPage");
  const page = byType(graph, "WebPage");
  assert.equal(faq.url, "https://polaris-ai.work/");
  assert.deepEqual(page.mainEntity, faqRef("https://polaris-ai.work/"));
  assert.equal(faq.mainEntity.length, homeFaqIds.length, "homepage JSON-LD only lists FAQs shown on the homepage");
  assert.deepEqual(faq.mainEntity.map((item) => item.name), homeFaqIds.map((id) => faqItems[id].en.q));
  for (const question of faq.mainEntity) {
    assert.ok(home.includes(`>${question.name}</summary>`), question.name);
    assert.ok(decode(home).includes(`>${question.acceptedAnswer.text}</p>`), `answer: ${question.name}`);
  }
  assert.doesNotMatch(JSON.stringify(faq), /Does Pro need renewing/);
  assert.match(home, /<a\b[^>]*href="faq\/"[^>]*>[\s\S]*?data-i18n="faq\.more"/);
  assert.match(home, /<a class="header-link" href="faq\/">[\s\S]*?data-i18n="nav\.faq"/);
  assert.equal(graph.filter((node) => node["@type"] === "HowTo").length, 2);
  const beforeFooter = home.slice(home.indexOf("<body"), home.indexOf('id="footer"'));
  assert.match(beforeFooter, /href="chatgpt-table-of-contents\/"[^>]*>[\s\S]*?ChatGPT table of contents/);
  assert.match(beforeFooter, /href="claude-conversation-navigator\/"[^>]*>[\s\S]*?Claude conversation navigator/);
});

test("sitemap lists every public page with lastmod and never the /v2/ preview", async () => {
  const sitemap = await read("sitemap.xml");
  for (const page of SITEMAP_PAGES) {
    assert.ok(sitemap.includes(`<loc>${page.loc}</loc>`), page.loc);
  }
  // ECS runner has no git, so checkout is a REST archive. Squash-merges also rewrite
  // git dates. Check the committed sitemap; when git exists, compare URLs/hreflang only.
  if (canReadGitLastmod()) {
    const stripLastmod = (xml) => xml.replace(/<lastmod>[^<]*<\/lastmod>/g, "<lastmod></lastmod>");
    assert.equal(stripLastmod(sitemap), stripLastmod(buildSitemap()), "run node scripts/sync-sitemap.mjs after content edits");
  }
  const urls = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  assert.ok(urls.length >= 8);
  for (const url of urls) assert.match(url, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/, url);
  assert.doesNotMatch(sitemap, /\/v2\//);
  assert.match(sitemap, /<loc>https:\/\/polaris-ai\.work\/llms\.txt<\/loc>/);
  const home = await read("index.html");
  assert.match(home, /<figure class="hero-browser" data-nosnippet>/, "demo figures stay out of snippets");
});

test("llms.txt, robots and structured data follow the SEO spec", async () => {
  const llms = await read("llms.txt");
  assert.match(llms, /^# Polaris: AI Chat Navigator$/m, "llms.txt opens with the product name");
  assert.match(llms, /^- Table of Contents: automatically generate a table of contents showing questions, headings, and sections in the sidebar\. Click an item to jump directly to the corresponding content and navigate between earlier questions and responses\.$/m, "llms.txt describes the sidebar table of contents");
  assert.doesNotMatch(llms, /marker/i, "llms.txt does not name a Marker");
  assert.doesNotMatch(llms, /edge markers?/i, "llms.txt does not describe page-edge markers");
  assert.doesNotMatch(llms, /hover preview/i, "llms.txt does not describe a hover preview");
  assert.match(llms, /US\$7\.99.*CNY 42/, "llms.txt states both regional prices");
  assert.match(llms, /https:\/\/polaris-ai\.work\//, "llms.txt links the canonical site");

  const robots = await read("robots.txt");
  assert.match(robots, /Disallow: \/v2\//, "robots.txt excludes the v2 preview");

  const home = await read("index.html");
  const graph = graphOf(home);
  assert.ok(
    !graph.some((node) => [].concat(node["@type"]).includes("VideoObject")),
    "no VideoObject while the homepage has no video"
  );
  assert.doesNotMatch(home, /<video/, "homepage has no video element");
  assert.doesNotMatch(home, /polaris-introduction\.mp4/, "homepage does not link the unused introduction MP4");
  assert.doesNotMatch(home, /Polaris AI introduction/);
  const config = await read("support-config.js");
  assert.doesNotMatch(config, /videoSource|\.mp4/, "support-config does not point at a video file");
});

test("shared footer chrome links the canonical Product Hunt page", async () => {
  const ph = /href="https:\/\/www\.producthunt\.com\/products\/polaris-ai-chat-navigator"[^>]*target="_blank"[^>]*rel="noopener noreferrer"[^>]*>Product Hunt<\/a>/;
  for (const path of ["faq/index.html", "zh/faq/index.html", "contact/index.html", "release-notes/index.html", "zh/index.html"]) {
    const html = await read(path);
    assert.match(html.slice(html.indexOf('id="footer"')), ph, path);
    assert.doesNotMatch(html, /producthunt\.com\/products\/polaris-ai-chat-navigator\?/);
  }
});

test("zh/index.html is the up-to-date Chinese rendering of the homepage", async () => {
  const [home, zh] = await Promise.all([read("index.html"), read("zh/index.html")]);
  assert.equal(zh, buildZh(home), "run node scripts/build-zh.mjs after editing index.html");
  assert.match(zh, /<html lang="zh-CN" data-page-locale="zh-CN">/);
  assert.match(zh, /<link rel="canonical" href="https:\/\/polaris-ai\.work\/zh\/">/);
  assert.match(zh, /<meta property="og:image" content="https:\/\/polaris-ai\.work\/assets\/polaris-og-home-zh\.jpg">/);
  assert.match(zh, /<meta property="og:image:height" content="630">/);
  assert.match(zh, /<meta name="twitter:image" content="https:\/\/polaris-ai\.work\/assets\/polaris-og-home-zh\.jpg">/);
  assert.equal((await readFile(new URL("../assets/polaris-og-home-zh.jpg", import.meta.url))).readUInt16BE(0), 0xffd8);
  assert.match(zh, /hreflang="en" href="https:\/\/polaris-ai\.work\/"/);
  assert.match(zh, /hreflang="zh-CN" href="https:\/\/polaris-ai\.work\/zh\/"/);
  assert.match(zh, /<title>[^<]*[\u4e00-\u9fff][^<]*<\/title>/);
  const zhH1 = zh.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1];
  assert.equal(zhH1.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), "长篇 AI 对话目录 一键 跳转。", "Chinese homepage H1 includes keyword");
  assert.match(zh, /href="\/zh\/faq\/"/);
  assert.match(zh, /href="\/zh\/chatgpt-table-of-contents\/"/);
  assert.match(zh, /href="\/zh\/claude-conversation-navigator\/"/);
  assert.match(zh, /<details class="faq-item" id="platforms"><summary[^>]*>[^<]*[\u4e00-\u9fff]/);
  assert.doesNotMatch(zh, /(?:src|href)="(?!https?:|\/|#|mailto:)[^"]+"/, "site URLs are root-absolute one level down");
  const data = JSON.parse(zh.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const faq = byType(data["@graph"], "FAQPage");
  const page = byType(data["@graph"], "WebPage");
  assert.equal(faq.inLanguage, "zh-CN");
  assert.equal(faq.url, "https://polaris-ai.work/zh/");
  assert.deepEqual(page.mainEntity, faqRef("https://polaris-ai.work/zh/"));
  assert.ok(!data["@graph"].some((entry) => [].concat(entry["@type"]).includes("VideoObject")));
  assert.doesNotMatch(zh, /<video/);
  assert.doesNotMatch(zh, /polaris-introduction\.mp4/);
  assert.match(faq.mainEntity[0].name, /[\u4e00-\u9fff]/);
  assert.doesNotMatch(zh, /标题标记/, "zh homepage does not name 标题标记");
  assert.doesNotMatch(zh, /悬停标记/, "zh homepage does not describe a hover preview");
  assert.doesNotMatch(zh, /页面边缘的标记/, "zh homepage does not describe page-edge markers");
});

test("use-case landing pages have dedicated EN and ZH URLs, JSON-LD, and links", async () => {
  const sitemap = await read("sitemap.xml");
  const home = await read("index.html");
  const zhHome = await read("zh/index.html");
  for (const slug of ["chatgpt-table-of-contents", "claude-conversation-navigator", "gemini-table-of-contents", "deepseek-table-of-contents"]) {
    const enUrl = `https://polaris-ai.work/${slug}/`;
    const zhUrl = `https://polaris-ai.work/zh/${slug}/`;
    for (const [path, locale, canonical] of [
      [`${slug}/index.html`, "en", enUrl],
      [`zh/${slug}/index.html`, "zh-CN", zhUrl]
    ]) {
      const page = await read(path);
      assert.match(page, new RegExp(`<html lang="${locale}" data-page-locale="${locale}">`), path);
      assert.match(page, new RegExp(`<link rel="canonical" href="${canonical.replace(/[./]/g, "\\$&")}">`), path);
      assert.ok(page.includes(hreflangHtml(canonical, "dedicated")), `${path} hreflang`);
      assert.doesNotMatch(page, /\?lang=zh-CN/, `${path} does not use query-param hreflang`);
      assert.doesNotMatch(page, /data-legal-locale=/, `${path} does not toggle language via JS DOM hiding`);
      assert.doesNotMatch(page, /noindex/, path);
      assert.match(page, /Polaris: AI Chat Navigator/, path);
      if (path === "chatgpt-table-of-contents/index.html") {
        assert.match(page, /<title>ChatGPT Table of Contents \(TOC\): Sidebar for Long Chats · Polaris<\/title>/);
        assert.match(page, /<meta name="description" content="Add a ChatGPT table of contents \(TOC\) sidebar to long chats\. Click a heading or question to jump there, and filter headings as you type\. Free to start on Chrome, Edge and Firefox\.">/);
        assert.doesNotMatch(page, /ChatGPT Export and ChatGPT Table of Contents/);
      }
      if (path === "zh/chatgpt-table-of-contents/index.html") {
        assert.match(page, /<title>ChatGPT 长对话目录（TOC）侧边栏导航 · Polaris<\/title>/);
        assert.match(page, /<meta name="description" content="在 chatgpt.com 侧边栏生成 ChatGPT 目录（TOC）。列出问题和各级标题，点击即可跳到对应小节，也能输入关键词筛选标题。支持 Chrome、Edge、Firefox，本地运行，免费开始。">/);
      }
      if (path === "claude-conversation-navigator/index.html") {
        assert.match(page, /<title>Claude Conversation Navigator &amp; Table of Contents · Polaris<\/title>/);
        assert.match(page, /<meta name="description" content="Add a Claude conversation navigator to claude\.ai: a sidebar table of contents of questions, headings and sections\. Click to jump\. Free on Chrome, Edge, Firefox\.">/);
      }
      if (path === "gemini-table-of-contents/index.html") {
        assert.match(page, /<title>Gemini Table of Contents \(TOC\) — Free Chrome Extension · Polaris<\/title>/);
      }
      if (path === "deepseek-table-of-contents/index.html") {
        assert.match(page, /<title>DeepSeek Table of Contents \(TOC\) — Free Chrome Extension · Polaris<\/title>/);
      }
      assert.match(page, /<!-- site-header:start -->/, path);
      assert.doesNotMatch(page, /<img[^>]*alt=""[^>]*src="(?:\.\.\/)+assets/, path);
      assert.ok(page.includes('href="../faq/"'), `${path} links to the FAQ`);
      const data = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
      const faq = byType(data["@graph"], "FAQPage");
      const webpage = byType(data["@graph"], "WebPage");
      assert.equal(faq.inLanguage, locale, path);
      assert.equal(faq.url, canonical, path);
      assert.deepEqual(webpage.mainEntity, faqRef(canonical), path);
      for (const item of faq.mainEntity) {
        assert.ok(page.includes(`<summary>${item.name}</summary>`), `${path}: ${item.name}`);
        assert.ok(page.includes(item.acceptedAnswer.text), `${path}: ${item.name}`);
      }
      assert.ok(sitemap.includes(`<loc>${canonical}</loc>`), `${canonical} in sitemap`);
      assert.doesNotMatch(page, /edge markers/i, `${path} does not describe page-edge markers`);
      assert.doesNotMatch(page, /hover to preview/i, `${path} does not describe a hover preview`);
      assert.doesNotMatch(page, /标题标记/, `${path} does not name 标题标记`);
    }
    assert.ok(home.includes(`href="${slug}/"`), `${slug} linked from the homepage`);
    assert.ok(zhHome.includes(`href="/zh/${slug}/"`), `/zh/${slug}/ linked from zh homepage`);
  }
  const chatgptEn = await read("chatgpt-table-of-contents/index.html");
  const chatgptZh = await read("zh/chatgpt-table-of-contents/index.html");
  assert.match(chatgptEn, /ChatGPT conversation navigator disappeared or missing\?/);
  assert.match(chatgptZh, /ChatGPT 右侧对话导航消失或不见了？/);
  assert.ok(sitemap.includes("<loc>https://polaris-ai.work/zh/</loc>"));
});

test("the FAQ pages host dedicated EN and ZH URLs with matching FAQPage JSON-LD", async () => {
  for (const [path, locale, htmlLang, canonical] of [
    ["faq/index.html", "en", "en", "https://polaris-ai.work/faq/"],
    ["zh/faq/index.html", "zh", "zh-CN", "https://polaris-ai.work/zh/faq/"]
  ]) {
    const page = await read(path);
    assert.match(page, new RegExp(`<html lang="${htmlLang}" data-page-locale="${htmlLang}">`), path);
    assert.match(page, new RegExp(`<link rel="canonical" href="${canonical.replace(/[./]/g, "\\$&")}">`), path);
    assert.ok(page.includes(hreflangHtml(canonical, "dedicated")), path);
    assert.doesNotMatch(page, /\?lang=zh-CN/, path);
    assert.doesNotMatch(page, /data-legal-locale=/, path);
    const data = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    const faq = byType(data["@graph"], "FAQPage");
    const webpage = byType(data["@graph"], "WebPage");
    assert.equal(faq.inLanguage, htmlLang, path);
    assert.equal(faq.url, canonical, path);
    assert.deepEqual(webpage.mainEntity, faqRef(canonical), path);
    assert.deepEqual(faq.mainEntity, faqPageEntities(locale));
    for (const id of allFaqIds()) {
      assert.ok(page.includes(`<summary>${faqItems[id][locale].q}</summary>`), `${path}: ${faqItems[id][locale].q}`);
      assert.ok(page.includes(faqItems[id][locale].a), `${path}: ${faqItems[id][locale].q}`);
    }
    assert.doesNotMatch(page, /Polaris AI(?!-Chat-Navigator)/, path);
    assert.doesNotMatch(page, /<video/, path);
    if (locale === "en") {
      assert.match(page, /<title>ChatGPT Navigator Missing or TOC Gone\? · Polaris FAQ<\/title>/);
      assert.match(page, /<meta name="description" content="What to do when the ChatGPT navigator or table of contents goes missing, plus answers on heading filters, Pro, and how Polaris keeps chats local\.">/);
      assert.match(page, /<h2 id="search-en">Heading search<\/h2>/);
      assert.match(page, /href="\.\.\/chatgpt-table-of-contents\/">ChatGPT table of contents<\/a>/);
      assert.match(page, /href="\.\.\/claude-conversation-navigator\/">Claude conversation navigator<\/a>/);
      assert.doesNotMatch(page, /in-chat search/i);
    } else {
      assert.match(page, /<title>常见问题：ChatGPT 长对话目录 · Polaris<\/title>/);
      assert.match(page, /<h2 id="search-zh">标题筛选<\/h2>/);
    }
  }
});

test("topic, legal, blog and contact pages expose hreflang for their language variants", async () => {
  const dedicated = [
    ["chatgpt-table-of-contents/index.html", "https://polaris-ai.work/chatgpt-table-of-contents/"],
    ["zh/chatgpt-table-of-contents/index.html", "https://polaris-ai.work/zh/chatgpt-table-of-contents/"],
    ["claude-conversation-navigator/index.html", "https://polaris-ai.work/claude-conversation-navigator/"],
    ["zh/claude-conversation-navigator/index.html", "https://polaris-ai.work/zh/claude-conversation-navigator/"],
    ["gemini-table-of-contents/index.html", "https://polaris-ai.work/gemini-table-of-contents/"],
    ["zh/gemini-table-of-contents/index.html", "https://polaris-ai.work/zh/gemini-table-of-contents/"],
    ["deepseek-table-of-contents/index.html", "https://polaris-ai.work/deepseek-table-of-contents/"],
    ["zh/deepseek-table-of-contents/index.html", "https://polaris-ai.work/zh/deepseek-table-of-contents/"],
    ["faq/index.html", "https://polaris-ai.work/faq/"],
    ["zh/faq/index.html", "https://polaris-ai.work/zh/faq/"]
  ];
  for (const [path, canonical] of dedicated) {
    const page = await read(path);
    assert.ok(page.includes(hreflangHtml(canonical, "dedicated")), path);
    assert.doesNotMatch(page, /\?lang=zh-CN/, path);
  }
  const bilingual = [
    ["privacy.html", "https://polaris-ai.work/privacy.html"],
    ["terms.html", "https://polaris-ai.work/terms.html"],
    ["safety.html", "https://polaris-ai.work/safety.html"],
    ["refund.html", "https://polaris-ai.work/refund.html"],
    ["contact/index.html", "https://polaris-ai.work/contact/"],
    ["release-notes/index.html", "https://polaris-ai.work/release-notes/"]
  ];
  for (const [path, canonical] of bilingual) {
    const page = await read(path);
    assert.ok(page.includes(hreflangHtml(canonical)), path);
    assert.match(page, new RegExp(`hreflang="zh-CN" href="${canonical.replace(/[./]/g, "\\$&")}\\?lang=zh-CN"`));
  }
  for (const [path, canonical] of [
    ["blog/index.html", "https://polaris-ai.work/blog/"],
    ["blog/why-i-built-polaris/index.html", "https://polaris-ai.work/blog/why-i-built-polaris/"]
  ]) {
    const page = await read(path);
    assert.ok(page.includes(hreflangHtml(canonical, "zh-only")), path);
    assert.doesNotMatch(page, /\?lang=en"/);
  }
  for (const [path, canonical] of [
    ["blog/claude-long-chat-table-of-contents/index.html", "https://polaris-ai.work/blog/claude-long-chat-table-of-contents/"],
    ["zh/blog/claude-long-chat-table-of-contents/index.html", "https://polaris-ai.work/zh/blog/claude-long-chat-table-of-contents/"],
    ["blog/chatgpt-navigator-disappeared/index.html", "https://polaris-ai.work/blog/chatgpt-navigator-disappeared/"],
    ["zh/blog/chatgpt-navigator-disappeared/index.html", "https://polaris-ai.work/zh/blog/chatgpt-navigator-disappeared/"]
  ]) {
    const guide = await read(path);
    assert.ok(guide.includes(hreflangHtml(canonical, "dedicated")), path);
    assert.match(guide, /class="blog-summary"/, path);
  }
});

const breadcrumbPages = {
  "chatgpt-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/chatgpt-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/" },
      { name: "ChatGPT Table of Contents", item: "https://polaris-ai.work/chatgpt-table-of-contents/" }
    ]
  },
  "zh/chatgpt-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/zh/chatgpt-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/zh/" },
      { name: "ChatGPT 长对话目录", item: "https://polaris-ai.work/zh/chatgpt-table-of-contents/" }
    ]
  },
  "claude-conversation-navigator/index.html": {
    canonical: "https://polaris-ai.work/claude-conversation-navigator/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/" },
      { name: "Claude Conversation Navigator", item: "https://polaris-ai.work/claude-conversation-navigator/" }
    ]
  },
  "zh/claude-conversation-navigator/index.html": {
    canonical: "https://polaris-ai.work/zh/claude-conversation-navigator/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/zh/" },
      { name: "Claude 对话导航", item: "https://polaris-ai.work/zh/claude-conversation-navigator/" }
    ]
  },
  "gemini-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/gemini-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/" },
      { name: "Gemini Table of Contents", item: "https://polaris-ai.work/gemini-table-of-contents/" }
    ]
  },
  "zh/gemini-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/zh/gemini-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/zh/" },
      { name: "Gemini 长对话目录", item: "https://polaris-ai.work/zh/gemini-table-of-contents/" }
    ]
  },
  "deepseek-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/deepseek-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/" },
      { name: "DeepSeek Table of Contents", item: "https://polaris-ai.work/deepseek-table-of-contents/" }
    ]
  },
  "zh/deepseek-table-of-contents/index.html": {
    canonical: "https://polaris-ai.work/zh/deepseek-table-of-contents/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/zh/" },
      { name: "DeepSeek 长对话目录", item: "https://polaris-ai.work/zh/deepseek-table-of-contents/" }
    ]
  },
  "faq/index.html": {
    canonical: "https://polaris-ai.work/faq/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/" },
      { name: "FAQ", item: "https://polaris-ai.work/faq/" }
    ]
  },
  "zh/faq/index.html": {
    canonical: "https://polaris-ai.work/zh/faq/",
    crumbs: [
      { name: "Polaris", item: "https://polaris-ai.work/zh/" },
      { name: "常见问题", item: "https://polaris-ai.work/zh/faq/" }
    ]
  }
};

test("every BreadcrumbList is named and linked from WebPage so path rich results are not unnamed", async () => {
  const root = fileURLToPath(new URL("..", import.meta.url));
  const found = [];
  // readdir({ recursive: true }) works on the ECS runner's Node 20; fs.glob does not.
  const htmlPaths = (await readdir(root, { recursive: true })).filter((path) => (
    path.endsWith(".html") && !path.startsWith("vendor/") && !path.startsWith("node_modules/")
  ));
  for (const path of htmlPaths) {
    const html = await read(path);
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!match) continue;
    const data = JSON.parse(match[1]);
    const graph = data["@graph"] || [data];
    const lists = graph.filter((node) => node["@type"] === "BreadcrumbList");
    if (!lists.length) continue;
    found.push(path);

    const spec = breadcrumbPages[path];
    assert.ok(spec, `${path} has BreadcrumbList; add it to breadcrumbPages or drop the trail`);
    assert.equal(lists.length, 1, `${path} should declare one BreadcrumbList`);
    assert.deepEqual(lists[0], breadcrumbListNode(spec.canonical, spec.crumbs), path);
    const page = graph.find((node) => [].concat(node["@type"]).includes("WebPage"));
    assert.ok(page, `${path} WebPage`);
    assert.deepEqual(page.breadcrumb, breadcrumbRef(spec.canonical), `${path} WebPage.breadcrumb`);
  }
  assert.deepEqual(found.sort(), Object.keys(breadcrumbPages).sort());
});

test("breadcrumb helper names the last crumb and returns a WebPage ref", () => {
  const url = "https://polaris-ai.work/chatgpt-table-of-contents/";
  const node = breadcrumbListNode(url, breadcrumbPages["chatgpt-table-of-contents/index.html"].crumbs);
  assert.equal(node["@id"], "https://polaris-ai.work/chatgpt-table-of-contents/#breadcrumb");
  assert.equal(node.name, "ChatGPT Table of Contents");
  assert.deepEqual(breadcrumbRef(url), { "@id": node["@id"] });
  assert.throws(() => breadcrumbListNode(url, [{ name: "Polaris", item: "https://polaris-ai.work/" }]));
});
