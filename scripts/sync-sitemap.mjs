#!/usr/bin/env node
// Write sitemap.xml from git lastmod dates. Run after content edits:
//
//   node scripts/sync-sitemap.mjs
import { writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemap } from "./sitemap.mjs";

const site = resolve(dirname(fileURLToPath(import.meta.url)), "..");
writeFileSync(join(site, "sitemap.xml"), buildSitemap());
console.log("sitemap.xml ← git lastmod");
