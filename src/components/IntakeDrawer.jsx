import React, { useEffect, useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

const FOCUS_OPTIONS = [
  {
    value: 'Cellular Longevity & Epigenetics',
    desc: '35-biomarker baseline + personalized AM/PM NAD+ compounding',
  },
  {
    value: 'Mitochondrial & NAD+ Restoration',
    desc: 'Boat Club Road IV micro-infusion + dual 660/850nm photobiomodulation',
  },
  {
    value: 'Metabolic & Lipid Equilibrium',
    desc: 'ApoB, HbA1c, hs-CRP mapping & precision botanical titration',
  },
];

const PHLEBO_SLOTS = ['07:00 AM – 09:00 AM', '09:00 AM – 11:00 AM'];
const SANCTUARY_SLOTS = [
  'Morning Suite (10:00 AM – 12:00 PM)',
  'Afternoon Suite (03:30 PM – 05:30 PM)',
];

export default function IntakeDrawer({ isOpen, onClose, initialNotes = '' }) {
  const [step, setStep] = useState(1);
  const [focus, setFocus] = useState(FOCUS_OPTIONS[0].value);
  const [phleboSlot, setPhleboSlot] = useState(PHLEBO_SLOTS[0]);
  const [sanctuarySlot, setSanctuarySlot] = useState(SANCTUARY_SLOTS[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState(initialNotes);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (initialNotes) {
      setNotes(initialNotes);
    }
  }, [initialNotes]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setStep(1);
        setConfirmation(null);
        setError('');
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const stepTitles = [
    'Step 1 of 4 · Biological Focus',
    'Step 2 of 4 · Schedule & Logistics',
    'Step 3 of 4 · Clinical Context',
    'Step 4 of 4 · Protocol Confirmation',
  ];

  const handleSubmit = async () => {
    if (!fullName.trim() || !phone.trim()) {
      setError('Please enter your full name and phone number.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          focus,
          phleboSlot,
          sanctuarySlot,
          fullName,
          phone,
          email,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not save reservation.');
      }
      setConfirmation(data.reservation);
    } catch (err) {
      setError(err.message || 'Unable to submit booking.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep(1);
    setConfirmation(null);
    setError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={resetAndClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-lg bg-[#fff8f5] text-[#1e1b19] border-l border-[#003527]/15 shadow-2xl flex flex-col relative z-10">
          <div className="px-5 sm:px-6 py-5 border-b border-[#003527]/10 flex items-center justify-between bg-white">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#775a00] font-bold">
                Clinical Intake Registry
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#003527] tracking-tight">
                The 3-Day Protocol Assessment
              </h3>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close booking drawer"
              className="w-9 h-9 rounded-full border border-[#003527]/15 flex items-center justify-center text-[#003527] hover:bg-[#003527]/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-[#faf2ee] px-5 sm:px-6 py-2.5 border-b border-[#003527]/10 flex items-center justify-between text-[11px]">
            <span className="uppercase tracking-wider text-[#404944] font-medium">
              {confirmation ? 'Cohort Reserved' : stepTitles[step - 1]}
            </span>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((idx) => (
                <span
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    idx === step
                      ? 'w-6 bg-[#003527]'
                      : idx < step
                      ? 'w-3 bg-[#775a00]'
                      : 'w-3 bg-[#003527]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            {confirmation ? (
              <div className="p-6 rounded-2xl bg-[#002016] text-white space-y-4 border border-[#fed488]/30">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#fed488]" />
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#fed488] block">
                      Registry ID · {confirmation.id}
                    </span>
                    <h4 className="text-2xl font-semibold">Protocol Cohort Confirmed</h4>
                  </div>
                </div>
                <p className="text-xs text-[#b0f0d6] leading-relaxed">
                  Our clinical concierge will reach out to <strong>{confirmation.fullName}</strong> at{' '}
                  <strong>{confirmation.phone}</strong> within 2 hours to lock your Day 01 cryo
                  phlebotomist dispatch.
                </p>
                <div className="p-4 rounded-xl bg-black/25 border border-white/10 text-xs space-y-2">
                  <div className="flex justify-between gap-2">
                    <span className="text-white/60">Focus:</span>
                    <span className="font-semibold text-right">{confirmation.focus}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-white/60">Day 01 Phlebotomy:</span>
                    <span className="font-semibold text-right">{confirmation.phleboSlot}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-white/60">Day 02 Suite:</span>
                    <span className="font-semibold text-right">{confirmation.sanctuarySlot}</span>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {step === 1 && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-[#003527]">
                      Primary Optimization Focus
                    </h4>
                    <div className="space-y-3">
                      {FOCUS_OPTIONS.map((opt) => {
                        const selected = focus === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setFocus(opt.value)}
                            className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer ${
                              selected
                                ? 'border-2 border-[#003527] bg-white shadow-sm'
                                : 'border border-[#003527]/12 bg-white/70 hover:border-[#003527]/35'
                            }`}
                          >
                            <div className="text-base font-semibold text-[#003527]">{opt.value}</div>
                            <p className="text-xs text-[#404944] mt-1 font-light">{opt.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="text-xl font-semibold text-[#003527]">
                        Preferred Schedule Windows
                      </h4>
                      <p className="text-xs text-[#404944] mt-1">
                        Doorstep phlebotomy in Chennai &amp; Boat Club Road Sanctuary arrival.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#775a00] font-semibold block">
                        Day 01 · Doorstep Fasting Lab Draw
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {PHLEBO_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPhleboSlot(slot)}
                            className={`p-3 rounded-xl text-xs font-medium cursor-pointer transition-all ${
                              phleboSlot === slot
                                ? 'border-2 border-[#003527] bg-[#003527] text-[#fed488] font-semibold'
                                : 'border border-[#003527]/15 bg-white text-[#003527]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-wider text-[#775a00] font-semibold block">
                        Day 02 · Boat Club Road Suite
                      </span>
                      <div className="grid grid-cols-1 gap-2.5">
                        {SANCTUARY_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSanctuarySlot(slot)}
                            className={`p-3 rounded-xl text-xs text-left font-medium cursor-pointer transition-all ${
                              sanctuarySlot === slot
                                ? 'border-2 border-[#003527] bg-[#003527] text-[#fed488] font-semibold'
                                : 'border border-[#003527]/15 bg-white text-[#003527]'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-[#003527]">
                      Clinical Context (Optional)
                    </h4>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={4}
                      placeholder="e.g., elevated ApoB, vegan formulation preference, sleep latency, current supplements..."
                      className="w-full text-xs p-3.5 rounded-2xl border border-[#003527]/15 bg-white text-[#1e1b19] placeholder-[#404944]/50 focus:border-[#003527] outline-none"
                    />
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-[#003527]">
                      Dossier &amp; Reservation Details
                    </h4>
                    <div className="p-4 rounded-2xl bg-white border border-[#003527]/12 text-xs space-y-1.5">
                      <div className="flex justify-between gap-2">
                        <span className="text-[#404944]">Selected Focus:</span>
                        <span className="font-semibold text-[#003527] text-right">{focus}</span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="text-[#404944]">3-Day Reset Package:</span>
                        <span className="font-semibold text-[#775a00]">₹14,999 All-Inclusive</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-[#404944] block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Anand Ramanathan"
                          className="w-full text-xs p-3 rounded-xl border border-[#003527]/15 bg-white text-[#1e1b19] placeholder-[#404944]/45 outline-none focus:border-[#003527]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-[#404944] block mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98840 23118"
                          className="w-full text-xs p-3 rounded-xl border border-[#003527]/15 bg-white text-[#1e1b19] placeholder-[#404944]/45 outline-none focus:border-[#003527]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-[#404944] block mb-1">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@domain.com"
                          className="w-full text-xs p-3 rounded-xl border border-[#003527]/15 bg-white text-[#1e1b19] placeholder-[#404944]/45 outline-none focus:border-[#003527]"
                        />
                      </div>
                    </div>

                    {error && (
                      <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="p-5 border-t border-[#003527]/10 bg-white flex items-center justify-between gap-4">
            {confirmation ? (
              <button
                type="button"
                onClick={resetAndClose}
                className="w-full py-3 rounded-full bg-[#003527] text-[#fed488] text-xs font-bold cursor-pointer"
              >
                Return to Website
              </button>
            ) : (
              <>
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="px-4 py-2 text-xs font-semibold text-[#404944] disabled:opacity-30 cursor-pointer"
                >
                  Back
                </button>
                {step < 4 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(4, s + 1))}
                    className="flex-1 py-3 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmit}
                    className="flex-1 py-3 rounded-full bg-[#003527] hover:bg-[#064e3b] text-[#fed488] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <span>{submitting ? 'Saving Reservation...' : 'Confirm Cohort Slot'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
