# Polaris Pro 调价手册

## 购买规则

| 网络出口地区 | 一次性买断价格 | 识别结果 | 接口金额及币种 |
| --- | --- | --- | --- |
| 中国大陆 | ¥42 | CN | 4200 cny |
| 其他地区 | US$7.99 | OTHER | 799 usd |

两种界面语言均自动按 Cloudflare 识别的请求国家报价。CN 使用人民币，其余及无法识别的地区使用美元；使用 VPN 时以出口为准。七天免费试用期间与到期后购买价格相同。免费版每天最多成功导出 3 次，Pro 和 7 天 Pro 试用不限导出次数。每份许可证最多同时激活三个浏览器 Profile。

## 下次从哪里改

| 环节 | 入口 | 检查项 |
| --- | --- | --- |
| 收款 | 扩展仓库 workers/license-production、workers/license-test | 两套 Worker 共用 workers/regional-pricing.js。正式环境分别配置 STRIPE_PRICE_PRO_CNY 和 STRIPE_PRICE_PRO_USD，对应同币种的一次性 Stripe Price。记录当前 Worker 版本。 |
| 插件 | 扩展仓库 src 的计费服务、升级界面和翻译，以及关联测试 | 确认自动识别的地区、展示金额、提交的 expectedAmount 与 expectedCurrency 一致。 |
| 官网 | assets/checkout.js、index.html | 更新地区报价检查、价格卡、FAQ、双语词条与 JSON-LD。运行中文首页生成命令。 |
| 其他展示 | chatgpt-table-of-contents/index.html、claude-conversation-navigator/index.html、llms.txt、Doc/store-listings.md | 同步专题页、机器可读说明与商店素材。 |
| 验收 | 官网 test/billing-boundary.test.js、test/seo.test.js，以及插件和 Worker 的购买测试 | 核对独立的期望金额，并测试旧页面、错误币种和价格不匹配时的行为。 |

官网的生产结账调用扩展仓库的 license Worker。官网仓库中的 server/ 是早期实现。

## Stripe 配置

在每个 Stripe 环境配置两条一次性 Price。Worker 在创建 Checkout 时重新判断网络地区并核对用户看到的金额和币种，实际付款由 Stripe Checkout 处理。验收时需确认两种币种在当前 Stripe 账户下实际提供的付款方式。

## 发布顺序

1. 记录当前官网提交、插件版本、Worker 版本、Stripe 配置。在 Stripe 测试环境分别验证两个地区、两种界面语言、试用期内和已到期的购买路径。检查 Stripe 页面实际显示的币种和金额；在报价与购买之间更换网络出口，确认价格变化后须重新确认。完成测试付款、取消、领取和退款验收。
2. 官网仓库执行以下检查。再到扩展仓库执行构建及相关测试。确认新版本保留七天试用，已购用户许可证可用，Pro 用户可连续导出四次。

   ```sh
   node scripts/build-zh.mjs
   node --test test/*.test.js
   git diff --check
   ```

3. 协调商店更新与后端切换。旧插件校验旧价格，新版客户端校验地区报价；单独切换任一端可能暂时无法购买。先备好可发布的插件、官网及回退版本，再切换生产 Worker、发布官网并检查商店分发情况。记录可能受影响的旧客户端。
4. 官网合入 main 会触发 deploy-ecs.yml。从两种网络出口核对同一个生产目录，分别从官网和插件进入 Stripe 核对订单。已有订单应按创建时记录的金额与币种履约。

   ```sh
   curl -fsS 'https://license.polaris-ai.work/api/catalog'
   ```

5. 发生错价时，先暂停新建 Checkout。核对已有订单状态，确保回调仍能按订单创建时的金额及币种履约。保留新旧订单记录，再协调回退客户端与 Worker，恢复与目标版本对应的 Stripe 配置。逐笔核对切换期间已支付或待完成的订单。
