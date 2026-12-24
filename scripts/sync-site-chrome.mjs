#!/usr/bin/env node
// Apply the shared header and footer (scripts/site-chrome.mjs) to every page except the
// homepage and the generated release notes page (scripts/sync-release-notes.mjs does that one).
//
//   node scripts/sync-site-chrome.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { applyChrome } from "./site-chrome.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pages = [
  ["privacy.html", "", "en"],
  ["terms.html", "", "en"],
  ["refund.html", "", "en"],
  ["safety.html", "", "en"],
  ["support/index.html", "../", "en"],
  ["checkout-return/index.html", "../", "en"],
  ["contact/index.html", "../", "en"],
  ["faq/index.html", "../", "en"],
  ["zh/faq/index.html", "../../", "zh-CN"],
  ["blog/index.html", "../", "en"],
  ["chatgpt-table-of-contents/index.html", "../", "en"],
  ["zh/chatgpt-table-of-contents/index.html", "../../", "zh-CN"],
  ["claude-conversation-navigator/index.html", "../", "en"],
  ["zh/claude-conversation-navigator/index.html", "../../", "zh-CN"],
  ["gemini-table-of-contents/index.html", "../", "en"],
  ["zh/gemini-table-of-contents/index.html", "../../", "zh-CN"],
  ["deepseek-table-of-contents/index.html", "../", "en"],
  ["zh/deepseek-table-of-contents/index.html", "../../", "zh-CN"],
  ["blog/claude-long-chat-table-of-contents/index.html", "../../", "en"],
  ["zh/blog/claude-long-chat-table-of-contents/index.html", "../../../", "zh-CN"],
  ["blog/chatgpt-navigator-disappeared/index.html", "../../", "en"],
  ["zh/blog/chatgpt-navigator-disappeared/index.html", "../../../", "zh-CN"],
  ["blog/why-i-built-polaris/index.html", "../../", "en"]
];

for (const [page, prefix, locale] of pages) {
  const path = join(site, page);
  writeFileSync(path, applyChrome(readFileSync(path, "utf8"), prefix, locale));
  console.log(`site chrome → ${page}`);
}
