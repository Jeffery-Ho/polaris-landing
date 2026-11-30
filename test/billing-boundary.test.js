import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getRegionalQuote, createWebCheckout, PRODUCTION_BILLING_ORIGIN } from "../assets/checkout.js";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
function mockFetch(handler) {
  const calls = [];
  const fetchImpl = async (url, options = {}) => {
    const body = options.body ? JSON.parse(options.body) : undefined;
    calls.push({ url: String(url), method: options.method, body });
    return handler(calls.at(-1));
  };
  return { fetchImpl, calls };
}

for (const [currency, amount] of [["cny", 4200], ["usd", 799]]) {
  test(`website checkout confirms ${currency} one-time pricing`, async () => {
    const { fetchImpl, calls } = mockFetch(({ method }) => Response.json(method === "GET"
      ? { plans: [{ id: "pro", currency, amount, billing: "one_time" }] }
      : { amount, currency, purchaseId: "purchase", claimToken: "token",
          checkoutUrl: "https://checkout.stripe.com/c/pay/cs_live_fixture" }));
    const quote = await getRegionalQuote(PRODUCTION_BILLING_ORIGIN, fetchImpl);
    const session = await createWebCheckout(PRODUCTION_BILLING_ORIGIN, quote, fetchImpl);
    assert.equal(session.purchaseId, "purchase");
    assert.equal(calls[0].url, "https://license.polaris-ai.work/api/catalog");
    assert.deepEqual(calls[1].body, { planId: "pro", expectedCurrency: currency, expectedAmount: amount });
  });
}

test("checkout needs a valid displayed price and rejects a changed network quote", async () => {
  const { calls, fetchImpl } = mockFetch(() => Response.json({ currency: "usd", amount: 799 }));
  await assert.rejects(createWebCheckout(PRODUCTION_BILLING_ORIGIN, null, fetchImpl), /price_changed/);
  assert.equal(calls.length, 0);
  await assert.rejects(createWebCheckout(PRODUCTION_BILLING_ORIGIN, { currency: "cny", amount: 4200 }, fetchImpl), /price_changed/);
  assert.equal(calls.length, 1);
});

test("a missing catalog does not open checkout", async () => {
  const { fetchImpl, calls } = mockFetch(() => Response.json({ error: "not_found" }, { status: 404 }));
  await assert.rejects(getRegionalQuote(PRODUCTION_BILLING_ORIGIN, fetchImpl), /not_found/);
  assert.equal(calls.length, 1);
});

test("homepage checkout and structured prices agree in both languages", async () => {
  for (const path of ["index.html", "zh/index.html"]) {
    const home = await read(path);
    assert.match(home, /startCheckout\(PRODUCTION_BILLING_ORIGIN,/);
    assert.match(home, /data-web-checkout/);
    assert.doesNotMatch(home, /12\.90|19\.99|7\.09/);
    const graph = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    const offers = graph.find((node) => [].concat(node["@type"]).includes("SoftwareApplication")).offers;
    assert.ok(offers.some((offer) => offer.priceCurrency === "USD" && Number(offer.price) === 7.99));
    assert.ok(offers.some((offer) => offer.priceCurrency === "CNY" && Number(offer.price) === 42));
  }
});

test("the return page does not treat the query as a paid license", async () => {
  const script = await read("assets/checkout-return.js");
  const page = await read("checkout-return/index.html");
  assert.match(script, /claimLicense\(PRODUCTION_BILLING_ORIGIN, claim\)/);
  assert.doesNotMatch(script, /support-config\.js/);
  assert.match(script, /order\.status === "paid" && order\.licenseKey/);
  assert.match(script, /error\.status === 401/);
  assert.match(script, /else show\("unconfirmed"\)/);
  assert.doesNotMatch(script, /licenses\/recover|trial\/start/);
  assert.match(page, /data-state="unconfirmed"/);
  assert.match(page, /data-state="paid" hidden/);
  const productAt = page.indexOf('aria-label="Product"');
  const product = page.slice(productAt, page.indexOf('aria-label="Install', productAt));
  assert.doesNotMatch(product, /blog\//);
});
