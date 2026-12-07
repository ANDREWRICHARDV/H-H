import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, NAV_LINKS } from '../data/clinicalData';

export default function Header({ activeView, onNavigate, onOpenIntake }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(100, Math.max(0, (y / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeView]);

  const handleSelect = (viewId) => {
    onNavigate(viewId);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 pointer-events-none">
      {/* Floating Apple / Aman Translucent Glass Pill Bar */}
      <div
        className={`pointer-events-auto max-w-6xl mx-auto rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-[#fff8f5]/90 border-[#003527]/12 shadow-[0_18px_50px_-14px_rgba(0,32,22,0.22)]'
            : 'bg-[#fff8f5]/80 border-[#003527]/10 shadow-[0_10px_35px_-12px_rgba(0,32,22,0.14)]'
        }`}
        style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
      >
        <div className="h-14 sm:h-[62px] px-4 sm:px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleSelect('overview')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer group text-left"
            aria-label="Healthy & Happy Life Sciences Home"
          >
            <img
              src={BRAND_LOGO_URL}
              alt="Healthy & Happy Life Sciences"
              className="h-6 sm:h-7 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#003527] leading-none">
                Healthy &amp; Happy
              </span>
              <span className="text-[9px] tracking-[0.18em] uppercase text-[#775a00] font-medium mt-0.5">
                Boat Club Road
              </span>
            </div>
          </button>

          {/* Centered Floating Pill Tabs */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#003527]/[0.05]"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-tight whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#003527] text-[#fed488] shadow-sm font-semibold'
                      : 'text-[#404944] hover:text-[#003527] hover:bg-white/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Pill CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenIntake}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold tracking-tight whitespace-nowrap transition-all cursor-pointer shadow-sm"
            >
              <span className="sm:hidden">Book</span>
              <span className="hidden sm:inline">Book Protocol</span>
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#003527]/15 bg-white text-[#003527] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Subtle Inner Scroll Progress Line */}
        <div className="relative h-[1.5px] mx-6 overflow-hidden rounded-full pointer-events-none">
          <div
            className="h-full bg-gradient-to-r from-[#003527] via-[#775a00] to-[#fed488] transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </div>

      {/* Floating Glass Mobile Drawer */}
      {mobileOpen && (
        <div
          className="pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-[#fff8f5]/95 border border-[#003527]/12 shadow-2xl overflow-hidden"
          style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
        >
          <nav aria-label="Mobile Navigation" className="px-5 py-4 flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                    isActive ? 'bg-[#003527] text-[#fed488] font-semibold' : 'text-[#003527] hover:bg-white/70'
                  }`}
                >
                  <div>
                    <span className="block text-sm">{item.label}</span>
                    <span
                      className={`text-[10px] uppercase tracking-wider block mt-0.5 ${
                        isActive ? 'text-[#b0f0d6]' : 'text-[#775a00]'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                  <span className="text-xs">{isActive ? 'Active' : '→'}</span>
                </button>
              );
            })}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenIntake();
                }}
                className="w-full py-3 rounded-full bg-[#fed488] text-[#002016] text-xs font-bold cursor-pointer"
              >
                Initiate 3-Day Protocol · ₹14,999
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
