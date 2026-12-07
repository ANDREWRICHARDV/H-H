import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ShoppingBag, Trash2 } from 'lucide-react';

export default function ProtocolBagBar({ items, onRemove, onClear, onCheckout }) {
  const [expanded, setExpanded] = useState(false);

  if (!items || items.length === 0) return null;

  const subtotal = items.reduce((sum, item) => sum + (item.numericPrice || 0), 0);

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-20 sm:w-[440px] z-40">
      {expanded && (
        <div className="mb-2 rounded-2xl bg-white border border-[#003527]/15 shadow-2xl overflow-hidden">
          <div className="px-4 py-3 bg-[#faf2ee] border-b border-[#003527]/10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#003527]">
              Selected Clinical Bag ({items.length})
            </span>
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-semibold text-[#775a00] hover:text-[#003527] cursor-pointer"
            >
              Clear All
            </button>
          </div>

          <div className="max-h-56 overflow-y-auto divide-y divide-[#003527]/10">
            {items.map((item) => (
              <div key={item.id} className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#003527] truncate">{item.title}</div>
                  <div className="text-[11px] text-[#775a00] font-bold tabular-nums">
                    {item.price}
                    {item.priceUnit ? ` ${item.priceUnit}` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1.5 rounded-lg text-[#404944] hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl bg-[#002016] text-white border border-[#fed488]/35 shadow-2xl px-4 py-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex items-center gap-3 text-left cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-[#fed488] text-[#002016] flex items-center justify-center font-bold text-xs shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <span>{items.length} Selected</span>
              {expanded ? (
                <ChevronDown className="w-3.5 h-3.5 text-[#fed488]" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5 text-[#fed488]" />
              )}
            </div>
            <div className="text-[11px] text-[#fed488] font-bold tabular-nums">
              ₹{subtotal.toLocaleString('en-IN')} Total
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCheckout}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#fed488] hover:bg-white text-[#002016] text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          <span>Checkout</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
