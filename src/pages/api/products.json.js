import { getCollection } from 'astro:content';

export async function GET() {
  const products = await getCollection('products');
  const data = products.map(p => ({
    slug: p.data.slug,
    name: p.data.name,
    description: p.data.description,
    category: p.data.category,
    brand: p.data.brand,
    rating: p.data.rating,
    featured: p.data.featured,
    scenario: p.data.scenario,
    affiliateLinks: p.data.affiliateLinks.map(l => ({
      store: l.store,
      price: l.price,
      currency: l.currency,
    })),
  }));

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json' },
  });
}
