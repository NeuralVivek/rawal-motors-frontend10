import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import {
  CAR_MANUFACTURERS,
  FUEL_OPTIONS,
  MODEL_YEARS,
  PART_SUGGESTIONS,
  TRANSMISSION_OPTIONS,
} from '../lib/carCatalog.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

const POPUP_STORAGE_KEY = 'rawal_home_popup_session_shows';
const MAX_POPUP_SHOWS = 2;
const TARGET_WHATSAPP_NUMBER = '919813750000';

export function HomeLeadPopupModal() {
  const { settings } = useSite();
  const [open, setOpen] = useState(false);
  const [manufacturer, setManufacturer] = useState('');
  const [customManufacturer, setCustomManufacturer] = useState('');
  const [model, setModel] = useState('');
  const [customModel, setCustomModel] = useState('');
  const [modelYear, setModelYear] = useState('');
  const [fuel, setFuel] = useState('Not sure');
  const [transmission, setTransmission] = useState('Not sure');
  const [whichPart, setWhichPart] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const scheduledRef = useRef(false);

  const isOtherManufacturer = manufacturer === 'Other';
  const isOtherModel = isOtherManufacturer || model.startsWith('Other');
  const effectiveManufacturer = isOtherManufacturer
    ? customManufacturer.trim()
    : manufacturer;
  const effectiveModel = isOtherModel ? customModel.trim() : model;

  useEffect(() => {
    if (scheduledRef.current) return;

    let currentCount = 0;
    try {
      window.localStorage.removeItem('rawal_home_lead_popup_count');
      currentCount = Number(window.sessionStorage.getItem(POPUP_STORAGE_KEY) || '0');
    } catch {
      currentCount = 0;
    }

    if (currentCount >= MAX_POPUP_SHOWS) return;

    const timer = window.setTimeout(() => {
      scheduledRef.current = true;
      try {
        const latestCount = Number(window.sessionStorage.getItem(POPUP_STORAGE_KEY) || '0');
        if (latestCount >= MAX_POPUP_SHOWS) return;
        window.sessionStorage.setItem(POPUP_STORAGE_KEY, String(latestCount + 1));
      } catch {
        // Ignore storage restrictions
      }
      setOpen(true);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const availableModels = useMemo(() => {
    if (!manufacturer) return [];
    return CAR_MANUFACTURERS[manufacturer] || ['Other Model'];
  }, [manufacturer]);

  const filteredParts = useMemo(() => {
    const q = whichPart.trim().toLowerCase();
    if (!q) return PART_SUGGESTIONS.slice(0, 6);
    return PART_SUGGESTIONS.filter((p) => p.toLowerCase().includes(q)).slice(0, 6);
  }, [whichPart]);

  const whatsappMessage = useMemo(() => {
    const brandTitle = settings?.brandName || 'Rawal Motor';
    return [
      `Hello ${brandTitle}, I need a car spare part quote:`,
      '',
      `Manufacturer: ${effectiveManufacturer || 'Not specified'}`,
      `Model: ${effectiveModel || 'Not specified'}`,
      `Model year: ${modelYear || 'Not specified'}`,
      `Fuel: ${fuel || 'Not sure'}`,
      `Transmission: ${transmission || 'Not sure'}`,
      `Which part: ${whichPart.trim() || 'Not specified'}`,
    ].join('\n');
  }, [
    settings?.brandName,
    effectiveManufacturer,
    effectiveModel,
    modelYear,
    fuel,
    transmission,
    whichPart,
  ]);

  const whatsappUrl = buildWhatsAppUrl(TARGET_WHATSAPP_NUMBER, whatsappMessage);

  const handleSendToWhatsApp = () => {
    try {
      window.sessionStorage.setItem(POPUP_STORAGE_KEY, String(MAX_POPUP_SHOWS));
    } catch {
      // Ignore storage restrictions
    }
    // Optionally persist lead in backend admin enquiry list as well
    submitEnquiry({
      type: 'part',
      customerName: 'Home Popup Lead',
      phone: '98137 50000 (WhatsApp)',
      productName: whichPart.trim() || 'Car Spare Part Lead',
      carBrand: effectiveManufacturer || 'Unspecified Brand',
      carModel: effectiveModel || 'Unspecified Model',
      carYear: modelYear || '',
      message: `Fuel: ${fuel} | Transmission: ${transmission} | Part: ${whichPart.trim() || 'Not specified'}`,
    }).catch(() => {});
    setOpen(false);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="home-lead-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-[3px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-lead-title"
          onClick={() => setOpen(false)}
        >
          <motion.div
            key="home-lead-card"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[24px] w-full max-w-[460px] max-h-[92vh] overflow-y-auto shadow-[0_24px_60px_rgba(15,23,42,0.22)] border border-black/8 p-6 sm:p-7 relative"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close popup form"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F5F7] hover:bg-[#E2E8F0] flex items-center justify-center text-[#475569] hover:text-[#141619] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              <div className="pr-8">
                <h2
                  id="home-lead-title"
                  className="text-[22px] sm:text-2xl font-bold tracking-tight text-[#0B1F3A] leading-snug font-display"
                >
                  Enter car &amp; spare part details
                </h2>
              </div>

              {/* Manufacturer */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="lead-manufacturer"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Manufacturer
                  </label>
                  {isOtherManufacturer && (
                    <button
                      type="button"
                      onClick={() => {
                        setManufacturer('');
                        setCustomManufacturer('');
                        setModel('');
                        setCustomModel('');
                      }}
                      className="text-xs font-medium text-[#EA580C] hover:underline cursor-pointer"
                    >
                      Choose from list
                    </button>
                  )}
                </div>

                {isOtherManufacturer ? (
                  <input
                    id="lead-manufacturer"
                    type="text"
                    autoFocus
                    value={customManufacturer}
                    onChange={(e) => setCustomManufacturer(e.target.value)}
                    placeholder="Write manufacturer name (e.g. Maserati, BYD)"
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#EA580C]/60 text-sm text-[#141619] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                  />
                ) : (
                  <div className="relative">
                    <select
                      id="lead-manufacturer"
                      value={manufacturer}
                      onChange={(e) => {
                        setManufacturer(e.target.value);
                        setCustomManufacturer('');
                        setModel('');
                        setCustomModel('');
                      }}
                      className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] appearance-none focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                    >
                      <option value="">Select manufacturer</option>
                      {Object.keys(CAR_MANUFACTURERS).map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                )}
              </div>

              {/* Model */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="lead-model" className="block text-sm font-semibold text-[#0B1F3A]">
                    Model
                  </label>
                  {!isOtherManufacturer && model.startsWith('Other') && (
                    <button
                      type="button"
                      onClick={() => {
                        setModel('');
                        setCustomModel('');
                      }}
                      className="text-xs font-medium text-[#EA580C] hover:underline cursor-pointer"
                    >
                      Choose from list
                    </button>
                  )}
                </div>

                {isOtherModel ? (
                  <input
                    id="lead-model"
                    type="text"
                    value={customModel}
                    onChange={(e) => setCustomModel(e.target.value)}
                    placeholder="Write car model name"
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                  />
                ) : (
                  <div className="relative">
                    <select
                      id="lead-model"
                      value={model}
                      disabled={!manufacturer}
                      onChange={(e) => setModel(e.target.value)}
                      className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] appearance-none disabled:text-[#64748B] disabled:bg-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                    >
                      <option value="">
                        {manufacturer ? 'Select model' : 'Select manufacturer first'}
                      </option>
                      {availableModels.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                )}
              </div>

              {/* Model Year */}
              <div className="space-y-1.5">
                <label htmlFor="lead-year" className="block text-sm font-semibold text-[#0B1F3A]">
                  Model year <span className="font-normal text-[#94A3B8]">optional</span>
                </label>
                <div className="relative">
                  <select
                    id="lead-year"
                    value={modelYear}
                    onChange={(e) => setModelYear(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-10 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] appearance-none focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                  >
                    <option value="">Select year</option>
                    {MODEL_YEARS.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Fuel & Transmission */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="lead-fuel" className="block text-sm font-semibold text-[#0B1F3A]">
                    Fuel <span className="font-normal text-[#94A3B8]">optional</span>
                  </label>
                  <div className="relative">
                    <select
                      id="lead-fuel"
                      value={fuel}
                      onChange={(e) => setFuel(e.target.value)}
                      className="w-full h-11 pl-3.5 pr-8 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] appearance-none focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                    >
                      {FUEL_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="lead-transmission"
                    className="block text-sm font-semibold text-[#0B1F3A]"
                  >
                    Transmission <span className="font-normal text-[#94A3B8]">optional</span>
                  </label>
                  <div className="relative">
                    <select
                      id="lead-transmission"
                      value={transmission}
                      onChange={(e) => setTransmission(e.target.value)}
                      className="w-full h-11 pl-3.5 pr-8 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] appearance-none focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                    >
                      {TRANSMISSION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#475569] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E2E8F0] pt-4 space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#64748B]">
                  THE PART
                </p>

                <div className="space-y-1.5 relative">
                  <label htmlFor="lead-part" className="block text-sm font-semibold text-[#0B1F3A]">
                    Which part <span className="font-normal text-[#94A3B8]">optional</span>
                  </label>
                  <input
                    id="lead-part"
                    type="text"
                    value={whichPart}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowSuggestions(false), 150)}
                    onChange={(e) => {
                      setWhichPart(e.target.value);
                      setShowSuggestions(true);
                    }}
                    placeholder="Start typing, or pick from the list"
                    className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#141619] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/35 focus:border-[#EA580C]"
                  />

                  {showSuggestions && filteredParts.length > 0 && (
                    <div className="absolute left-0 right-0 mt-1 rounded-xl bg-white border border-black/10 shadow-xl py-1 max-h-40 overflow-y-auto z-20">
                      {filteredParts.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setWhichPart(item);
                            setShowSuggestions(false);
                          }}
                          className="w-full text-left px-3.5 py-2 text-xs text-[#141619] hover:bg-[#F7F8FA] hover:text-[#EA580C] transition-colors cursor-pointer"
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    Type the first few letters and we will suggest it. Do not know what it is called? Send directly on WhatsApp.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSendToWhatsApp}
                  className="w-full h-12 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Details on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-full h-9 rounded-xl text-xs font-medium text-[#64748B] hover:text-[#141619] hover:bg-[#F4F5F7] transition-colors cursor-pointer"
                >
                  Skip for now (Optional)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
