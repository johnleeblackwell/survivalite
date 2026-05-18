import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';

const STORE_COLORS = {
  'Amazon UK': '#FF9900',
  'eBay UK': '#0064D2',
  'Cotswold Outdoor': '#2C5234',
  'Go Outdoors': '#E30613',
  'SurvivalAids': '#4A4A4A',
  'PreppersShop UK': '#8B4513',
};

export default function Cart() {
  const [items, setItems] = useState([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem('survivalite-cart');
      if (stored) setItems(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('survivalite-cart', JSON.stringify(items));
    }
  }, [items, mounted]);

  function updateQty(index, delta) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      ).filter((item) => item.qty > 0)
    );
  }

  function removeItem(index) {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function clearCart() {
    setItems([]);
  }

  const storeTotals = {};
  items.forEach((item) => {
    const key = item.store;
    if (!storeTotals[key]) storeTotals[key] = { store: item.store, total: 0, items: [] };
    storeTotals[key].total += item.price * item.qty;
    storeTotals[key].items.push(item);
  });

  const grandTotal = Object.values(storeTotals).reduce((sum, s) => sum + s.total, 0);

  if (!mounted) {
    return <div class="p-8 text-center text-charcoal-light">Loading cart...</div>;
  }

  if (items.length === 0) {
    return (
      <div class="text-center py-16 bg-parchment-dark rounded-xl">
        <div class="text-4xl mb-4">🛒</div>
        <h2 class="text-xl font-heading font-bold mb-2">Your Cart is Empty</h2>
        <p class="text-charcoal-light mb-6">Add products from any store to compare prices and prepare.</p>
        <a href="/categories" class="inline-block bg-od-green text-parchment font-semibold px-6 py-3 rounded-lg hover:bg-od-green-light transition-colors">
          Browse Survival Gear
        </a>
      </div>
    );
  }

  return (
    <div>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-xl font-heading font-bold">{items.reduce((s, i) => s + i.qty, 0)} Items in Your Cart</h2>
        <button onClick={clearCart} class="text-sm text-safety-orange hover:underline">
          Clear All
        </button>
      </div>

      {Object.entries(storeTotals).map(([store, group]) => (
        <div key={store} class="mb-6 bg-white border border-tan-light rounded-xl overflow-hidden">
          <div
            class="px-4 py-3 font-heading font-bold text-sm flex items-center justify-between"
            style={{ backgroundColor: STORE_COLORS[store] || '#4A4A4A', color: '#fff' }}
          >
            <span>{store}</span>
            <span>£{group.total.toFixed(2)}</span>
          </div>
          {group.items.map((item, idx) => {
            const realIdx = items.indexOf(item);
            return (
              <div key={`${item.productSlug}-${item.store}-${idx}`} class="flex items-center justify-between px-4 py-3 border-b border-tan-light last:border-0">
                <div class="flex-1 min-w-0">
                  <a href={`/products/${item.productSlug}`} class="text-sm font-semibold hover:text-od-green truncate block">
                    {item.productName}
                  </a>
                  <p class="text-xs text-charcoal-light">£{item.price.toFixed(2)} each</p>
                </div>
                <div class="flex items-center gap-3 ml-4">
                  <div class="flex items-center gap-1">
                    <button
                      onClick={() => updateQty(realIdx, -1)}
                      class="w-7 h-7 rounded border border-tan-light hover:bg-parchment-dark text-sm font-bold"
                    >
                      -
                    </button>
                    <span class="w-6 text-center text-sm font-semibold">{item.qty}</span>
                    <button
                      onClick={() => updateQty(realIdx, 1)}
                      class="w-7 h-7 rounded border border-tan-light hover:bg-parchment-dark text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                  <span class="text-sm font-bold w-20 text-right">£{(item.price * item.qty).toFixed(2)}</span>
                  <button
                    onClick={() => removeItem(realIdx)}
                    class="text-xs text-safety-orange hover:underline ml-2"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* Grand Total + Checkout */}
      <div class="bg-charcoal text-parchment rounded-xl p-6">
        <div class="flex items-center justify-between mb-4">
          <span class="font-heading font-bold text-lg">Grand Total</span>
          <span class="font-heading font-bold text-2xl text-safety-orange">£{grandTotal.toFixed(2)}</span>
        </div>
        <p class="text-xs text-tan mb-4">
          You will be redirected to each store to complete your purchase. Items are bought separately per store.
        </p>
        <div class="space-y-2">
          {Object.entries(storeTotals).map(([store, group]) => (
            <a
              key={store}
              href={group.items[0].url}
              target="_blank"
              rel="noopener noreferrer"
              class="block text-center py-3 rounded-lg font-semibold text-sm transition-colors hover:opacity-90"
              style={{ backgroundColor: STORE_COLORS[store] || '#4A4A4A', color: '#fff' }}
            >
              Checkout at {store} — £{group.total.toFixed(2)}
            </a>
          ))}
        </div>
      </div>

      {/* Store-wise Breakdown */}
      <div class="mt-6 p-4 bg-parchment-dark rounded-xl text-sm text-charcoal-light">
        <p class="font-semibold text-charcoal mb-1">Why multiple checkouts?</p>
        <p>We compare prices across multiple stores. Each store processes its own checkout. This means you always get the best price from each retailer.</p>
      </div>
    </div>
  );
}
