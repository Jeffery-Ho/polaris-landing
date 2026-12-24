// Sitemap and hreflang helpers. lastmod comes from git history of the page sources.
import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ORIGIN = "https://polaris-ai.work";
const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function canReadGitLastmod() {
  try {
    const toplevel = execFileSync("git", ["-C", site, "rev-parse", "--show-toplevel"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    return resolve(toplevel) === site;
  } catch {
    return false;
  }
}

export function gitLastmod(...files) {
  const today = new Date().toISOString().slice(0, 10);
  const dates = files.map((file) => {
    const dirty = execFileSync("git", ["-C", site, "status", "--porcelain", "--", file], { encoding: "utf8" }).trim();
    if (dirty) return today;
    try {
      return execFileSync("git", ["-C", site, "log", "-1", "--format=%cs", "--", file], { encoding: "utf8" }).trim();
    } catch {
      return "";
    }
  }).filter(Boolean);
  if (!dates.length) throw new Error(`no git lastmod for ${files.join(", ")}`);
  return dates.sort().at(-1);
}

export function bilingualAlternates(canonical) {
  const zh = `${canonical}?lang=zh-CN`;
  return [
    { hreflang: "en", href: canonical },
    { hreflang: "zh-CN", href: zh },
    { hreflang: "x-default", href: canonical }
  ];
}

export function dedicatedAlternates(slug) {
  const en = slug ? `${ORIGIN}/${slug}/` : `${ORIGIN}/`;
  const zh = slug ? `${ORIGIN}/zh/${slug}/` : `${ORIGIN}/zh/`;
  return [
    { hreflang: "en", href: en },
    { hreflang: "zh-CN", href: zh },
    { hreflang: "x-default", href: en }
  ];
}

export function chineseOnlyAlternates(canonical) {
  return [
    { hreflang: "zh-CN", href: canonical },
    { hreflang: "x-default", href: canonical }
  ];
}

export function englishOnlyAlternates(canonical) {
  return [
    { hreflang: "en", href: canonical },
    { hreflang: "x-default", href: canonical }
  ];
}

const homeAlternates = dedicatedAlternates("");
const chatgptAlternates = dedicatedAlternates("chatgpt-table-of-contents");
const claudeAlternates = dedicatedAlternates("claude-conversation-navigator");
const geminiAlternates = dedicatedAlternates("gemini-table-of-contents");
const deepseekAlternates = dedicatedAlternates("deepseek-table-of-contents");
const blogNavigatorAlternates = dedicatedAlternates("blog/chatgpt-navigator-disappeared");
const blogClaudeTocAlternates = dedicatedAlternates("blog/claude-long-chat-table-of-contents");
const faqAlternates = dedicatedAlternates("faq");

export const SITEMAP_PAGES = [
  { loc: `${ORIGIN}/`, files: ["index.html", "zh/index.html"], alternates: homeAlternates },
  { loc: `${ORIGIN}/zh/`, files: ["index.html", "zh/index.html"], alternates: homeAlternates },
  { loc: `${ORIGIN}/chatgpt-table-of-contents/`, files: ["chatgpt-table-of-contents/index.html"], alternates: chatgptAlternates },
  { loc: `${ORIGIN}/zh/chatgpt-table-of-contents/`, files: ["zh/chatgpt-table-of-contents/index.html"], alternates: chatgptAlternates },
  { loc: `${ORIGIN}/claude-conversation-navigator/`, files: ["claude-conversation-navigator/index.html"], alternates: claudeAlternates },
  { loc: `${ORIGIN}/zh/claude-conversation-navigator/`, files: ["zh/claude-conversation-navigator/index.html"], alternates: claudeAlternates },
  { loc: `${ORIGIN}/gemini-table-of-contents/`, files: ["gemini-table-of-contents/index.html"], alternates: geminiAlternates },
  { loc: `${ORIGIN}/zh/gemini-table-of-contents/`, files: ["zh/gemini-table-of-contents/index.html"], alternates: geminiAlternates },
  { loc: `${ORIGIN}/deepseek-table-of-contents/`, files: ["deepseek-table-of-contents/index.html"], alternates: deepseekAlternates },
  { loc: `${ORIGIN}/zh/deepseek-table-of-contents/`, files: ["zh/deepseek-table-of-contents/index.html"], alternates: deepseekAlternates },
  { loc: `${ORIGIN}/privacy.html`, files: ["privacy.html"], alternates: bilingualAlternates(`${ORIGIN}/privacy.html`) },
  { loc: `${ORIGIN}/terms.html`, files: ["terms.html"], alternates: bilingualAlternates(`${ORIGIN}/terms.html`) },
  { loc: `${ORIGIN}/safety.html`, files: ["safety.html"], alternates: bilingualAlternates(`${ORIGIN}/safety.html`) },
  { loc: `${ORIGIN}/refund.html`, files: ["refund.html"], alternates: bilingualAlternates(`${ORIGIN}/refund.html`) },
  { loc: `${ORIGIN}/release-notes/`, files: ["release-notes/index.html", "assets/release-notes.js"], alternates: bilingualAlternates(`${ORIGIN}/release-notes/`) },
  { loc: `${ORIGIN}/blog/`, files: ["blog/index.html"], alternates: chineseOnlyAlternates(`${ORIGIN}/blog/`) },
  { loc: `${ORIGIN}/blog/claude-long-chat-table-of-contents/`, files: ["blog/claude-long-chat-table-of-contents/index.html"], alternates: blogClaudeTocAlternates },
  { loc: `${ORIGIN}/zh/blog/claude-long-chat-table-of-contents/`, files: ["zh/blog/claude-long-chat-table-of-contents/index.html"], alternates: blogClaudeTocAlternates },
  { loc: `${ORIGIN}/blog/chatgpt-navigator-disappeared/`, files: ["blog/chatgpt-navigator-disappeared/index.html"], alternates: blogNavigatorAlternates },
  { loc: `${ORIGIN}/zh/blog/chatgpt-navigator-disappeared/`, files: ["zh/blog/chatgpt-navigator-disappeared/index.html"], alternates: blogNavigatorAlternates },
  { loc: `${ORIGIN}/blog/why-i-built-polaris/`, files: ["blog/why-i-built-polaris/index.html"], alternates: chineseOnlyAlternates(`${ORIGIN}/blog/why-i-built-polaris/`) },
  { loc: `${ORIGIN}/contact/`, files: ["contact/index.html"], alternates: bilingualAlternates(`${ORIGIN}/contact/`) },
  { loc: `${ORIGIN}/faq/`, files: ["faq/index.html", "scripts/faq-data.mjs"], alternates: faqAlternates },
  { loc: `${ORIGIN}/zh/faq/`, files: ["zh/faq/index.html", "scripts/faq-data.mjs"], alternates: faqAlternates },
  { loc: `${ORIGIN}/llms.txt`, files: ["llms.txt"] }
];

export function hreflangHtml(canonical, mode = "bilingual") {
  let alternates;
  if (mode === "zh-only") {
    alternates = chineseOnlyAlternates(canonical);
  } else if (mode === "en-only") {
    alternates = englishOnlyAlternates(canonical);
  } else if (mode === "dedicated") {
    const slug = canonical.replace(`${ORIGIN}/`, "").replace(/^zh\//, "").replace(/\/$/, "");
    alternates = dedicatedAlternates(slug);
  } else {
    alternates = bilingualAlternates(canonical);
  }
  return alternates.map((link) => `<link rel="alternate" hreflang="${link.hreflang}" href="${link.href}">`).join("\n  ");
}

export function buildSitemap() {
  const urls = SITEMAP_PAGES.map((page) => {
    const lastmod = gitLastmod(...page.files);
    const alts = (page.alternates || [])
      .map((link) => `    <xhtml:link rel="alternate" hreflang="${link.hreflang}" href="${link.href}"/>`)
      .join("\n");
    const extra = alts ? `\n${alts}` : "";
    return `  <url>\n    <loc>${page.loc}</loc>\n    <lastmod>${lastmod}</lastmod>${extra}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
