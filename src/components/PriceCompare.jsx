import { h } from 'preact';
import { useState } from 'preact/hooks';

const STORE_COLORS = {
  'Amazon UK': { bg: '#FF9900', text: '#000' },
  'eBay UK': { bg: '#0064D2', text: '#fff' },
  'Cotswold Outdoor': { bg: '#2C5234', text: '#fff' },
  'Go Outdoors': { bg: '#E30613', text: '#fff' },
  'SurvivalAids': { bg: '#4A4A4A', text: '#fff' },
  'PreppersShop UK': { bg: '#8B4513', text: '#fff' },
};

export default function PriceCompare({ links, productName, productSlug }) {
  const [addedItems, setAddedItems] = useState([]);

  const sorted = [...links].sort((a, b) => a.price - b.price);

  function addToCart(link) {
    const existing = addedItems.find(
      (item) => item.store === link.store && item.productSlug === productSlug
    );
    if (existing) {
      setAddedItems(
        addedItems.map((item) =>
          item.store === link.store && item.productSlug === productSlug
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setAddedItems([
        ...addedItems,
        { productName, productSlug, store: link.store, url: link.url, price: link.price, qty: 1 },
      ]);
    }
  }

  function getQty(store) {
    const item = addedItems.find(
      (i) => i.store === store && i.productSlug === productSlug
    );
    return item ? item.qty : 0;
  }

  return (
    <div class="mt-6">
      <h3 class="font-heading font-semibold text-sm mb-3">Compare Prices</h3>
      <div class="border border-tan-light rounded-xl overflow-hidden">
        {sorted.map((link, i) => {
          const colors = STORE_COLORS[link.store] || { bg: '#4A4A4A', text: '#fff' };
          const qty = getQty(link.store);
          const isLowest = i === 0;
          return (
            <div
              key={link.store}
              class={`flex items-center justify-between px-4 py-3 ${i % 2 === 0 ? 'bg-parchment' : 'bg-white'} ${isLowest ? 'border-l-2 border-od-green' : ''}`}
            >
              <div class="flex items-center gap-3">
                <span
                  class="text-xs font-bold px-2 py-1 rounded"
                  style={{ backgroundColor: colors.bg, color: colors.text }}
                >
                  {link.store}
                </span>
                {isLowest && (
                  <span class="text-xs font-bold text-od-green">Best Price</span>
                )}
              </div>
              <div class="flex items-center gap-3">
                <span class="font-bold text-charcoal">£{link.price.toFixed(2)}</span>
                <button
                  onClick={() => addToCart(link)}
                  class="bg-od-green hover:bg-od-green-light text-parchment text-xs font-semibold px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
                >
                  Add to Cart {qty > 0 ? `(${qty})` : ''}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {addedItems.length > 0 && (
        <div class="mt-3 text-right">
          <a
            href="/cart"
            class="text-sm text-od-green hover:text-od-green-light font-semibold underline"
          >
            View Cart ({addedItems.reduce((sum, i) => sum + i.qty, 0)} items)
          </a>
        </div>
      )}
    </div>
  );
}
