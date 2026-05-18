export function formatPrice(price, currency = 'GBP') {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency,
  }).format(price);
}

export function getLowestPrice(affiliateLinks) {
  if (!affiliateLinks || affiliateLinks.length === 0) return null;
  return affiliateLinks.reduce((lowest, link) =>
    link.price < lowest.price ? link : lowest
  );
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function generateAmazonUrl(path) {
  const tag = 'survivalite-21';
  const separator = path.includes('?') ? '&' : '?';
  return `https://amazon.co.uk${path}${separator}tag=${tag}`;
}
