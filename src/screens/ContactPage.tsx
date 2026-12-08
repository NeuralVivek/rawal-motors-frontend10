import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function ContactPage() {
  const { settings, applySeoPage } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    applySeoPage('home', `Contact ${settings?.brandName || 'Rawal Motor'}`);
  }, [applySeoPage, settings?.brandName]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: 'general',
        customerName,
        phone,
        email,
        carBrand: carBrand || 'General',
        carModel: carModel || 'Parts Desk',
        productName: 'General Contact Enquiry',
        message,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I would like to speak with the spare parts desk.`
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="text-3xl font-semibold tracking-tight text-[#141619]">
            Contact {settings?.brandName || 'Rawal Motor'}
          </h1>
          <p className="text-sm text-[#475569] leading-relaxed">
            Reach our parts specialists directly for VIN-verified OEM compatibility, bulk garage sourcing, or luxury scrap acquisition.
          </p>

          <div className="bg-white rounded-3xl border border-black/6 p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#EA580C] mt-1 shrink-0" />
              <div>
                <p className="text-xs text-[#64748B]">Phone Desk</p>
                <p className="font-medium text-[#141619]">{settings?.contactPhone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#EA580C] mt-1 shrink-0" />
              <div>
                <p className="text-xs text-[#64748B]">Email</p>
                <p className="font-medium text-[#141619]">{settings?.email}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#EA580C] mt-1 shrink-0" />
              <div>
                <p className="text-xs text-[#64748B]">Warehouse & Yard</p>
                <p className="font-medium text-[#141619]">{settings?.address}</p>
              </div>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-3xl border border-black/6 p-6 sm:p-8">
          {done ? (
            <div className="py-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
              <h2 className="text-xl font-semibold text-[#141619]">Message Sent</h2>
              <p className="text-sm text-[#475569]">Our team will respond to your enquiry shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-semibold text-[#141619]">Send an Enquiry</h2>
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
                  placeholder="Full Name *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email (optional)"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={carBrand}
                  onChange={(e) => setCarBrand(e.target.value)}
                  placeholder="Car Brand *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Model *"
                  className="h-11 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
              </div>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us what part or service you need..."
                className="w-full p-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
              />
              <button
                type="submit"
                disabled={submitting}
                className="h-11 px-6 rounded-xl bg-[#141619] hover:bg-[#272A30] disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
              >
                {submitting ? 'Sending...' : 'Submit Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
