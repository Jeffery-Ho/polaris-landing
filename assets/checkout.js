export const PRODUCTION_BILLING_ORIGIN = "https://polaris-license-production.hexianji.workers.dev";
const regionalPrices = new Map([["cny", 4200], ["usd", 799]]);

function validQuote(quote) {
  return regionalPrices.has(quote?.currency) && regionalPrices.get(quote.currency) === quote.amount;
}

const storageKey = "polaris-web-checkout";
const claimLifetime = 24 * 60 * 60 * 1000;

function assertProduction(apiBase) {
  let url;
  try {
    url = new URL(apiBase);
  } catch {
    throw new Error("billing_unavailable");
  }
  if (url.origin !== PRODUCTION_BILLING_ORIGIN || url.username || url.password) throw new Error("billing_unavailable");
}

async function request(fetchImpl, apiBase, path, body) {
  const response = await fetchImpl(new URL(path, apiBase), {
    method: body === undefined ? "GET" : "POST",
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    credentials: "omit",
    cache: "no-store"
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "billing_unavailable");
    error.status = response.status;
    throw error;
  }
  return data;
}

function readClaims() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(value) ? value.filter((entry) => entry && Date.now() - entry.createdAt < claimLifetime) : [];
  } catch {
    return [];
  }
}

function writeClaims(claims) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(claims.slice(-5)));
    return true;
  } catch {
    return false;
  }
}

export function findClaim(purchaseId) {
  return readClaims().find((entry) => entry.purchaseId === purchaseId) || null;
}

export async function getRegionalQuote(apiBase, fetchImpl = globalThis.fetch) {
  assertProduction(apiBase);
  const catalog = await request(fetchImpl, apiBase, "/api/catalog");
  const plan = catalog.plans?.find((item) => item.id === "pro");
  if (!validQuote(plan) || plan.billing !== "one_time") throw new Error("price_changed");
  return { currency: plan.currency, amount: plan.amount };
}

export async function createWebCheckout(apiBase, price, fetchImpl = globalThis.fetch) {
  assertProduction(apiBase);
  if (!validQuote(price)) throw new Error("price_changed");
  const session = await request(fetchImpl, apiBase, "/api/checkout/web-session", {
    planId: "pro",
    expectedCurrency: price.currency,
    expectedAmount: price.amount
  });
  if (session.currency !== price.currency || session.amount !== price.amount) throw new Error("price_changed");
  const checkoutUrl = new URL(session.checkoutUrl);
  if (checkoutUrl.origin !== "https://checkout.stripe.com" || !checkoutUrl.pathname.includes("cs_live_")) throw new Error("invalid_checkout");
  if (!session.purchaseId || !session.claimToken) throw new Error("invalid_checkout");
  return session;
}

export async function startCheckout(apiBase, price, fetchImpl = globalThis.fetch) {
  const session = await createWebCheckout(apiBase, price, fetchImpl);
  if (!writeClaims([...readClaims(), { purchaseId: session.purchaseId, claimToken: session.claimToken, createdAt: Date.now() }])) {
    throw new Error("storage_unavailable");
  }
  globalThis.location.assign(session.checkoutUrl);
  return session.checkoutUrl;
}

export function claimLicense(apiBase, claim, fetchImpl = globalThis.fetch) {
  assertProduction(apiBase);
  return request(fetchImpl, apiBase, "/api/web-purchases/claim", {
    purchaseId: claim.purchaseId,
    claimToken: claim.claimToken
  });
}
