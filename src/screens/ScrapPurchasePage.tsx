import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function ScrapPurchasePage() {
  const { settings, applySeoPage } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    applySeoPage('scrap');
  }, [applySeoPage]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: 'scrap',
        customerName,
        phone,
        carBrand,
        carModel,
        carYear,
        productName: 'Luxury Car Scrap Valuation',
        message,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit valuation request.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hi ${settings?.brandName || 'Rawal Motor'}, I want a scrap purchase quote for my ${carBrand} ${carModel} ${carYear}.`
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141619] text-balance">
            Luxury Car Scrap Purchase & Instant Valuation
          </h1>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Sell accidental, non-running, flood-affected, or end-of-life European and Japanese luxury vehicles directly to {settings?.brandName || 'Rawal Motor'} with full documentation and doorstep towing.
          </p>

          <div className="space-y-3 pt-2">
            <div className="bg-white rounded-2xl border border-black/6 p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#141619]">Transparent RC Deregistration</h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Official scrap certificate and legal transfer paperwork handled end-to-end.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-black/6 p-4 flex items-start gap-3">
              <Truck className="w-5 h-5 text-[#EA580C] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-[#141619]">Complimentary Flatbed Pickup</h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Insured flatbed recovery from your residence, workshop, or insurance yard.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl border border-black/6 p-6 sm:p-8">
          {done ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
              <h2 className="text-xl font-semibold text-[#141619]">Valuation Request Logged</h2>
              <p className="text-sm text-[#475569]">
                Our scrap acquisition buyer will call you with an offer shortly.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-6 rounded-xl bg-[#16A34A] text-white text-sm font-medium inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Photos on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-semibold text-[#141619]">Request Scrap Car Quote</h2>
              {error && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Owner Full Name *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  required
                  value={carBrand}
                  onChange={(e) => setCarBrand(e.target.value)}
                  placeholder="Make (e.g. BMW) *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Model (e.g. 730Ld) *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  required
                  value={carYear}
                  onChange={(e) => setCarYear(e.target.value)}
                  placeholder="Year *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
              </div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Vehicle condition, city location, and RC registration status..."
                className="w-full p-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Get Instant Scrap Offer'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
