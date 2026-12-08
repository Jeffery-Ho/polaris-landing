// Named BreadcrumbList graph node, linked from WebPage.breadcrumb.
// Google path rich results on polaris-ai.work showed 「未命名的项」 when the
// list had ListItem names but the BreadcrumbList itself had no @id/name and
// WebPage did not point at it. Same pattern as jefferyho.com /writing/.

export function breadcrumbId(pageUrl) {
  return `${pageUrl}#breadcrumb`;
}

export function breadcrumbRef(pageUrl) {
  return { "@id": breadcrumbId(pageUrl) };
}

export function breadcrumbListNode(pageUrl, items) {
  if (!Array.isArray(items) || items.length < 2) {
    throw new Error(`BreadcrumbList needs at least two items for ${pageUrl}`);
  }
  return {
    "@type": "BreadcrumbList",
    "@id": breadcrumbId(pageUrl),
    name: items.at(-1).name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item
    }))
  };
}
