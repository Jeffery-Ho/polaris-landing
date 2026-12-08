import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const homepageSource = await readFile(new URL("../index.html", import.meta.url), "utf8");
const zhHomepageSource = await readFile(new URL("../zh/index.html", import.meta.url), "utf8");
const CHROME_STORE = "https://chromewebstore.google.com/detail/polaris-ai-chat-navigator/lkdbbnpcfkjdfnopecpbdaeegncdmajb";
const escapedStore = CHROME_STORE.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

test("下载按钮始终指向 Latest Release 的稳定 ZIP 资产", () => {
  assert.match(
    homepageSource,
    /href="https:\/\/github\.com\/Jeffery-Ho\/Polaris-AI-Chat-Navigator\/releases\/latest\/download\/Polaris-AI\.zip" data-analytics-event="zip_download"/
  );
  assert.match(homepageSource, /let latestReleaseAssetName = "Polaris-AI\.zip"/);
  assert.match(homepageSource, /localZipLink\.addEventListener\("click", \(event\) => \{/);
  assert.doesNotMatch(homepageSource, /latestReleaseApiUrl/);
  assert.doesNotMatch(homepageSource, /resolveLatestReleaseDownload/);
  assert.doesNotMatch(homepageSource, /window\.location\.assign\(/);
  assert.doesNotMatch(homepageSource, /event\.preventDefault\(\);\s+setZipDownloadLoading\(true\)/);
});

function installSection(html) {
  const match = html.match(/<section class="install-section"[\s\S]*?<\/section>/);
  assert.ok(match, "homepage has an #install section");
  return match[0];
}

function assertHomeConversion(html) {
  const heroOpen = html.match(/<a class="hero-link hero-link--primary"[^>]*>/);
  assert.ok(heroOpen, "homepage has a primary hero CTA");
  assert.match(heroOpen[0], new RegExp(`href="${escapedStore}"`));
  assert.match(heroOpen[0], /target="_blank"/);
  assert.match(heroOpen[0], /rel="noopener"/);
  assert.doesNotMatch(heroOpen[0], /href="#install"/);

  const install = installSection(html);
  const storePos = install.indexOf("install-card--store");
  const detailsPos = install.search(/<details\b[^>]*class="[^"]*\binstall-local\b/);
  const zipCardPos = install.indexOf("install-card--local");
  assert.ok(storePos >= 0, "Chrome Web Store card is present");
  assert.ok(detailsPos >= 0, "ZIP install is a disclosure");
  assert.ok(storePos < detailsPos, "Chrome Web Store card comes before the ZIP disclosure");
  assert.ok(zipCardPos > detailsPos, "ZIP card sits inside the disclosure");
  assert.match(install, /data-store="chrome"/);
  assert.match(install, /data-store="firefox"/);

  const beforeDetails = install.slice(0, detailsPos);
  const details = install.slice(detailsPos);
  assert.doesNotMatch(beforeDetails, /install\.store\.versionNote/);
  assert.match(details, /data-i18n="install\.store\.versionNote"/);
  assert.match(details, /data-i18n="install\.local\.title"/);
  assert.match(details, /data-analytics-event="zip_download"/);
}

test("homepage hero CTA and #install put the Chrome Web Store first", () => {
  assertHomeConversion(homepageSource);
});

test("Chinese homepage matches the English install conversion structure", () => {
  assertHomeConversion(zhHomepageSource);
});
