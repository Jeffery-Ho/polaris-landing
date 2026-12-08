#!/usr/bin/env node
// Write faq/index.html from scripts/faq-data.mjs, then apply the shared chrome.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { breadcrumbListNode, breadcrumbRef } from "./breadcrumb-jsonld.mjs";
import { applyChrome } from "./site-chrome.mjs";
import { faqItems, faqPageEntities, faqPageMeta, faqPageNode, faqRef, faqRelatedHtml, faqSections } from "./faq-data.mjs";

const ORIGIN = "https://polaris-ai.work";
const URL = `${ORIGIN}/faq/`;
const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const escape = (value) => value
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

const details = (id, locale) => {
  const item = faqItems[id][locale];
  return `      <details><summary>${escape(item.q)}</summary><p>${escape(item.a)}</p></details>`;
};

const article = (locale) => {
  const meta = faqPageMeta[locale];
  const lang = locale === "zh" ? "zh-CN" : "en";
  const sections = faqSections.map((section) => `    <section class="faq-group" aria-labelledby="${section.id}-${locale}">
      <h2 id="${section.id}-${locale}">${escape(section[locale])}</h2>
${section.items.map((id) => details(id, locale)).join("\n")}
    </section>`).join("\n\n");
  return `  <article class="faq-page" lang="${lang}" data-legal-locale="${lang}" data-title="${escape(meta.title)}" data-description="${escape(meta.description)}">
    <header>
      <h1>${escape(meta.h1)}</h1>
      <p class="faq-lead">${escape(meta.lead)}</p>
    </header>
${sections}
${faqRelatedHtml[locale]}
  </article>`;
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#page`,
      url: URL,
      name: faqPageMeta.en.title,
      description: faqPageMeta.en.description,
      inLanguage: ["en", "zh-CN"],
      isPartOf: { "@id": `${ORIGIN}/#website` },
      breadcrumb: breadcrumbRef(URL),
      mainEntity: faqRef(URL)
    },
    breadcrumbListNode(URL, [
      { name: "Polaris", item: `${ORIGIN}/` },
      { name: "FAQ", item: URL }
    ]),
    faqPageNode(URL, faqPageEntities(), {
      name: faqPageMeta.en.title,
      description: faqPageMeta.en.description
    })
  ]
};

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(faqPageMeta.en.title)}</title>
  <meta name="description" content="${escape(faqPageMeta.en.description)}">
  <link rel="canonical" href="${URL}">
  <link rel="alternate" hreflang="en" href="${URL}">
  <link rel="alternate" hreflang="zh-CN" href="${URL}?lang=zh-CN">
  <link rel="alternate" hreflang="x-default" href="${URL}">
  <link rel="icon" type="image/png" sizes="32x32" href="../icons/polaris-icon-32.png?v=73794ca8">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Polaris: AI Chat Navigator">
  <meta property="og:title" content="${escape(faqPageMeta.en.title)}">
  <meta property="og:description" content="${escape(faqPageMeta.en.description)}">
  <meta property="og:url" content="${URL}">
  <link rel="stylesheet" href="../assets/theme.css?v=ba69e01a">
  <link rel="stylesheet" href="../assets/faq.css">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
<main class="faq-main" id="main-content">
${article("en")}
${article("zh")}
</main>
</body>
</html>
`;

const out = join(site, "faq", "index.html");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, applyChrome(html, "../"));
console.log("faq page → faq/index.html");
