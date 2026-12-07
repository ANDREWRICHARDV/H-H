import React, { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function ArtifactInspectorModal({ artifact, useGraphic = false, onClose, onBookVisit }) {
  useEffect(() => {
    if (!artifact) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [artifact, onClose]);

  if (!artifact) return null;

  const previewSrc = useGraphic ? artifact.graphic : artifact.altImage || artifact.image;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artifact-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-[#fff8f5] text-[#1e1b19] border border-[#003527]/15 shadow-2xl overflow-hidden animate-fade-in-up my-auto">
        <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-[#003527]/10 flex items-center justify-between bg-white">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#775a00] font-bold">
              {artifact.badge}
            </span>
            <h3
              id="artifact-modal-title"
              className="text-xl sm:text-2xl font-semibold text-[#003527] mt-0.5 tracking-tight"
            >
              {artifact.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspection modal"
            className="w-9 h-9 rounded-full border border-[#003527]/15 flex items-center justify-center text-[#003527] hover:bg-[#003527]/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden bg-[#002016] border border-[#003527]/10">
            <img src={previewSrc} alt={artifact.title} className="w-full h-full object-cover" />
          </div>

          <p className="text-xs sm:text-sm text-[#404944] font-light leading-relaxed">
            {artifact.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {artifact.specs.map((spec) => (
              <div
                key={spec.label}
                className="p-3.5 rounded-2xl bg-white border border-[#003527]/10"
              >
                <span className="text-[10px] uppercase tracking-wider text-[#404944]/75 block">
                  {spec.label}
                </span>
                <span className="text-xs font-semibold text-[#003527]">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 sm:px-6 py-4 border-t border-[#003527]/10 bg-white flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full text-xs font-medium text-[#404944] hover:text-[#003527] cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookVisit();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold transition-colors cursor-pointer"
          >
            <span>Schedule Associated Visit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
