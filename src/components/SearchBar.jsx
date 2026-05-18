import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';

export default function SearchBar({ initialResults = [] }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(initialResults);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/products.json');
        const products = await res.json();
        const q = query.toLowerCase();
        const filtered = products.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.category && p.category.toLowerCase().includes(q)) ||
            (p.brand && p.brand.toLowerCase().includes(q))
        );
        setResults(filtered);
        setSearched(true);
      } catch {
        setResults([]);
        setSearched(true);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div>
      <div class="relative">
        <input
          type="text"
          value={query}
          onInput={(e) => setQuery(e.target.value)}
          placeholder="Search survival gear — water filters, radios, solar..."
          class="w-full px-5 py-4 pr-12 rounded-xl border-2 border-tan-light bg-white focus:border-od-green focus:outline-none text-base transition-colors"
          autocomplete="off"
        />
        <svg class="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
      </div>

      {searched && query.length >= 2 && (
        <div class="mt-6">
          {results.length > 0 ? (
            <>
              <p class="text-sm text-charcoal-light mb-4">{results.length} product{results.length !== 1 ? 's' : ''} found</p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((product) => {
                  const lowest = product.affiliateLinks.reduce((a, b) => a.price < b.price ? a : b);
                  return (
                    <a
                      href={`/products/${product.slug}`}
                      key={product.slug}
                      class="flex gap-4 bg-white border border-tan-light rounded-xl p-4 hover:border-od-green hover:shadow-md transition-all"
                    >
                      <div class="w-20 h-20 bg-charcoal-light rounded-lg flex-shrink-0 flex items-center justify-center text-parchment/20 text-xs">
                        [img]
                      </div>
                      <div class="flex-1 min-w-0">
                        <h3 class="font-heading font-semibold text-sm hover:text-od-green">{product.name}</h3>
                        <p class="text-xs text-charcoal-light mt-1 line-clamp-1">{product.description}</p>
                        <div class="flex items-center gap-2 mt-2">
                          <span class="font-bold text-od-green">£{lowest.price.toFixed(2)}</span>
                          <span class="text-xs text-charcoal-light">{product.category?.replace(/-/g, ' ')}</span>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </>
          ) : (
            <div class="text-center py-12 bg-parchment-dark rounded-xl">
              <p class="text-charcoal-light">No products found for "{query}"</p>
              <p class="text-xs text-charcoal-light mt-1">Try a different search term or browse categories.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
