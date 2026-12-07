import React from 'react';
import { Eye, ShoppingBag, Star, Check } from 'lucide-react';

export default function ProductCard({
  item,
  inBag = false,
  onAddToBag,
  onInspect,
}) {
  return (
    <article className="group bg-white rounded-2xl border border-[#003527]/10 hover:border-[#775a00]/40 shadow-sm hover:shadow-[0_20px_50px_-18px_rgba(0,53,39,0.18)] transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Top Product Photography Frame (E-Commerce Storefront Pattern) */}
      <div>
        <div className="relative aspect-[4/3] bg-[#faf2ee] overflow-hidden p-2">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {/* Top-Left Clinical Rating Pill */}
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-[#003527]/10 text-[10px] font-bold text-[#003527] shadow-sm">
            <Star className="w-3 h-3 fill-[#775a00] text-[#775a00]" />
            <span>{item.rating || '4.9'}</span>
          </span>

          {/* Top-Right Spec Preview Button */}
          {onInspect && (
            <button
              type="button"
              onClick={onInspect}
              aria-label={`Inspect ${item.title}`}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/95 hover:bg-[#003527] text-[#003527] hover:text-[#fed488] border border-[#003527]/10 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Bottom-Left Category Tag */}
          {item.badge && (
            <span className="absolute bottom-3.5 left-3.5 px-2.5 py-0.5 rounded-md bg-[#002016]/90 text-[#fed488] text-[9px] uppercase tracking-[0.14em] font-semibold">
              {item.badge}
            </span>
          )}
        </div>

        {/* Product Info Block */}
        <div className="p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#775a00] font-semibold truncate">
              {item.categoryLabel}
            </span>
            {item.variantChip && (
              <span className="px-2 py-0.5 rounded bg-[#faf2ee] text-[#003527] text-[10px] font-medium shrink-0">
                {item.variantChip}
              </span>
            )}
          </div>

          <h3 className="text-sm sm:text-base font-bold text-[#003527] leading-snug line-clamp-2 min-h-[2.6rem]">
            {item.title}
          </h3>

          <p className="text-xs text-[#404944] font-light leading-relaxed line-clamp-2 min-h-[2.2rem]">
            {item.subtitle}
          </p>

          {/* Price Row */}
          <div className="pt-1 flex items-baseline justify-between gap-2">
            <div>
              <span className="text-lg sm:text-xl font-extrabold text-[#003527] tabular-nums">
                {item.price}
              </span>
              {item.priceUnit && (
                <span className="text-[11px] text-[#404944] font-normal ml-1">
                  {item.priceUnit}
                </span>
              )}
            </div>
            {item.tagNote && (
              <span className="text-[10px] font-semibold text-[#003527] bg-[#b0f0d6]/45 px-2 py-0.5 rounded">
                {item.tagNote}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Prominent Storefront CTA Button Footer (Champagne Gold pop like reference screenshot) */}
      <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-1">
        <button
          type="button"
          onClick={() => onAddToBag(item)}
          className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold tracking-tight flex items-center justify-center gap-2 transition-all cursor-pointer ${
            inBag
              ? 'bg-[#003527] text-[#fed488] shadow-sm'
              : 'bg-[#fed488] hover:bg-[#003527] text-[#002016] hover:text-[#fed488] border border-[#775a00]/20'
          }`}
        >
          {inBag ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Added · Book Slot</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>{item.ctaLabel || 'Add to Protocol'}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
