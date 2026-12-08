import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { SERVICE_OFFERINGS } from '../lib/offerings.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const { settings, applySeoPage } = useSite();
  const service = SERVICE_OFFERINGS.find((s) => s.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setSubmitted(false);
    setError(null);
    if (service) {
      applySeoPage('home', `${service.title} | ${settings?.brandName || 'Rawal Motor'}`, service.description);
    }
  }, [service, applySeoPage, settings?.brandName]);

  if (!service) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#141619]">Service Not Found</h1>
        <Link to="/" className="inline-flex h-10 px-5 rounded-xl bg-[#141619] text-white text-sm font-medium items-center">
          Back to Home
        </Link>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I need more information about ${service.title}.`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: service.slug === 'buy-luxury-car-scrap' ? 'scrap' : 'part',
        customerName,
        phone,
        productName: service.title,
        carBrand: carBrand || 'Luxury Vehicle',
        carModel: carModel || 'General',
        message: message || `Enquiry for ${service.title}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#141619]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Service Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="bg-white rounded-3xl border border-black/6 aspect-[4/3] p-5 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full flex items-center justify-center"
              >
                <SafeImage
                  src={service.images[activeImage] || service.images[0]}
                  alt={service.title}
                  fallbackLabel={service.title}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {service.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {service.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`w-24 h-16 rounded-xl bg-white p-1.5 border transition cursor-pointer shrink-0 ${
                    activeImage === i ? 'border-[#EA580C]' : 'border-black/8'
                  }`}
                >
                  <SafeImage src={img} alt={`${service.title} ${i + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Details & Enquiry */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-black/6 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#EA580C]">{service.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
              {service.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{service.description}</p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-black/6 text-sm">
            <div>
              <dt className="text-xs text-[#64748B]">Coverage</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{service.coverage}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Turnaround</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{service.dispatchTime}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#64748B]">Warranty & Assurance</dt>
              <dd className="font-medium text-[#141619] mt-0.5 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
                <span>{service.warranty}</span>
              </dd>
            </div>
          </dl>

          <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
            {service.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <Link
            to={service.catalogueHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C] hover:text-[#C2410C]"
          >
            <span>{service.catalogueLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          {submitted ? (
            <div className="rounded-2xl bg-[#F7F8FA] p-5 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
              <p className="text-base font-semibold text-[#141619]">Service Enquiry Sent</p>
              <p className="text-xs text-[#475569]">Our specialist will contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-black/6">
              <p className="text-sm font-semibold text-[#141619]">Quick Service Enquiry</p>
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
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={carBrand}
                  onChange={(e) => setCarBrand(e.target.value)}
                  placeholder="Car Brand *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Model *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
              </div>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share vehicle year, VIN, or part details..."
                className="w-full p-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
              />
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] text-white text-sm font-medium cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
