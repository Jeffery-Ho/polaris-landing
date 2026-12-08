# Google Search Console handoff

## Property and indexing

1. Verify the URL-prefix property `https://polaris-ai.work/` in the Google account that owns the site.
2. Submit `https://polaris-ai.work/sitemap.xml`.
3. Use URL Inspection to request indexing for:
   - `/` and `/zh/`
   - `/chatgpt-table-of-contents/` and `/zh/chatgpt-table-of-contents/`
   - `/claude-conversation-navigator/` and `/zh/claude-conversation-navigator/`
   - `/faq/` and `/zh/faq/`
   - `privacy.html`
   Do not request indexing for `/support/`; it is intentionally marked `noindex` until real support content is published.

## Brand-query baseline

At 7, 28, and 90 days after submission, record impressions, clicks, CTR, and average position for:

- `Polaris AI`
- `Polaris AI Navigator`
- `AI chat navigator`

Treat improved impressions and association with the Chrome extension as progress. Do not treat immediate first-page ranking for the contested generic query `Polaris AI` as an acceptance criterion.

## Weekly Search Console review

每周固定复盘一次，在原有品牌词与核心指标基础上新增两栏：**非品牌出词观察（含新平台/痛点词）**与**外链及分发进展**（配套可发外链表见 `Doc/backlink-outreach.md`）。

- **新专题页闸门**：Gemini、DeepSeek 专题页暂缓新建；仅当 Search Console 出现稳定展示的 Gemini / DeepSeek 导航或目录词时再评估立项。
- **痛点词策略**：「navigator disappeared / missing」先通过现有 ChatGPT 专题页与 FAQ 承接，不新建独立页，按周观察展示与点击变化。

| 周期 | 品牌词（展示/点击/均排） | 专题页与中文页收录/曝光（EN & `/zh/`） | 非品牌出词观察（TOC / navigator missing / Gemini & DeepSeek） | 外链及分发进展（对照 `Doc/backlink-outreach.md`） | 下周动作 |
|---|---|---|---|---|---|
| 2026-W50 | 待填 | 待填 | 待填 | 完成竞品外链调研与文案草稿 | 提交 P0 目录站与首批社区回复 |
