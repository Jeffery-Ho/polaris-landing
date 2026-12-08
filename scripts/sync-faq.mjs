#!/usr/bin/env node
// Write faq/index.html (en) and zh/faq/index.html (zh-CN) from scripts/faq-data.mjs,
// then apply the shared chrome for each locale.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { breadcrumbListNode, breadcrumbRef } from "./breadcrumb-jsonld.mjs";
import { applyChrome } from "./site-chrome.mjs";
import { faqItems, faqPageEntities, faqPageMeta, faqPageNode, faqRef, faqRelatedHtml, faqSections } from "./faq-data.mjs";

const ORIGIN = "https://polaris-ai.work";
const EN_URL = `${ORIGIN}/faq/`;
const ZH_URL = `${ORIGIN}/zh/faq/`;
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

function renderFaqPage(locale) {
  const zh = locale === "zh";
  const htmlLang = zh ? "zh-CN" : "en";
  const canonical = zh ? ZH_URL : EN_URL;
  const prefix = zh ? "../../" : "../";
  const meta = faqPageMeta[locale];
  const sections = faqSections.map((section) => `    <section class="faq-group" aria-labelledby="${section.id}-${locale}">
      <h2 id="${section.id}-${locale}">${escape(section[locale])}</h2>
${section.items.map((id) => details(id, locale)).join("\n")}
    </section>`).join("\n\n");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#page`,
        url: canonical,
        name: meta.title,
        description: meta.description,
        inLanguage: htmlLang,
        isPartOf: { "@id": `${ORIGIN}/#website` },
        breadcrumb: breadcrumbRef(canonical),
        mainEntity: faqRef(canonical)
      },
      breadcrumbListNode(canonical, [
        { name: "Polaris", item: zh ? `${ORIGIN}/zh/` : `${ORIGIN}/` },
        { name: zh ? "常见问题" : "FAQ", item: canonical }
      ]),
      faqPageNode(canonical, faqPageEntities(locale), {
        inLanguage: htmlLang,
        name: meta.title,
        description: meta.description
      })
    ]
  };

  const ogLocale = zh
    ? '  <meta property="og:locale" content="zh_CN">\n  <meta property="og:locale:alternate" content="en_US">'
    : '  <meta property="og:locale" content="en_US">\n  <meta property="og:locale:alternate" content="zh_CN">';

  const html = `<!doctype html>
<html lang="${htmlLang}" data-page-locale="${htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(meta.title)}</title>
  <meta name="description" content="${escape(meta.description)}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${EN_URL}">
  <link rel="alternate" hreflang="zh-CN" href="${ZH_URL}">
  <link rel="alternate" hreflang="x-default" href="${EN_URL}">
  <link rel="icon" type="image/png" sizes="32x32" href="${prefix}icons/polaris-icon-32.png?v=73794ca8">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Polaris: AI Chat Navigator">
${ogLocale}
  <meta property="og:title" content="${escape(meta.title)}">
  <meta property="og:description" content="${escape(meta.description)}">
  <meta property="og:url" content="${canonical}">
  <link rel="stylesheet" href="${prefix}assets/theme.css?v=ba69e01a">
  <link rel="stylesheet" href="${prefix}assets/faq.css">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
</head>
<body>
<main class="faq-main" id="main-content">
  <article class="faq-page" lang="${htmlLang}">
    <header>
      <h1>${escape(meta.h1)}</h1>
      <p class="faq-lead">${escape(meta.lead)}</p>
    </header>
${sections}
${faqRelatedHtml[locale]}
  </article>
</main>
</body>
</html>
`;

  return applyChrome(html, prefix, htmlLang);
}

for (const [locale, rel] of [["en", "faq/index.html"], ["zh", "zh/faq/index.html"]]) {
  const out = join(site, rel);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, renderFaqPage(locale));
  console.log(`faq page → ${rel}`);
}
