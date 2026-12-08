import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { CAR_OFFERINGS } from '../lib/offerings.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function CarDetailPage() {
  const { slug } = useParams();
  const { settings, applySeoPage } = useSite();
  const offering = CAR_OFFERINGS.find((c) => c.slug === slug);

  const [activeImage, setActiveImage] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveImage(0);
    setSubmitted(false);
    setError(null);
    if (offering) {
      applySeoPage('home', `${offering.title} | ${settings?.brandName || 'Rawal Motor'}`, offering.description);
    }
  }, [offering, applySeoPage, settings?.brandName]);

  if (!offering) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#141619]">Listing Not Found</h1>
        <Link to="/" className="inline-flex h-10 px-5 rounded-xl bg-[#141619] text-white text-sm font-medium items-center">
          Back to Home
        </Link>
      </div>
    );
  }

  const isSell = offering.mode === 'sell';
  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I am enquiring about ${offering.title}${carBrand ? ` (${carBrand} ${carModel} ${carYear})` : ''}.`
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: isSell ? 'scrap' : 'general',
        customerName,
        phone,
        productName: offering.title,
        carBrand,
        carModel,
        carYear,
        message: message || `Enquiry from ${offering.title} page`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#141619]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Car Photo Gallery */}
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
                  src={offering.images[activeImage] || offering.images[0]}
                  alt={offering.title}
                  fallbackLabel={offering.title}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            {offering.images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`w-24 h-16 rounded-xl bg-white p-1.5 border transition cursor-pointer shrink-0 ${
                  activeImage === i ? 'border-[#EA580C]' : 'border-black/8'
                }`}
              >
                <SafeImage src={img} alt={`${offering.title} ${i + 1}`} className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Details & Inline Enquiry Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-black/6 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#EA580C]">{offering.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
              {offering.title}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{offering.description}</p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-black/6 text-sm">
            <div>
              <dt className="text-xs text-[#64748B]">Supported Brands</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{offering.brands}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Turnaround</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{offering.turnaround}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Documentation</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{offering.documentation}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Verification</dt>
              <dd className="font-medium text-[#141619] mt-0.5 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>{offering.inspectionNote}</span>
              </dd>
            </div>
          </dl>

          <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
            {offering.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {submitted ? (
            <div className="rounded-2xl bg-[#F7F8FA] p-5 text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
              <p className="text-base font-semibold text-[#141619]">Enquiry Submitted</p>
              <p className="text-xs text-[#475569]">Our luxury vehicle specialist will reach out shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 pt-2 border-t border-black/6">
              <p className="text-sm font-semibold text-[#141619]">
                {isSell ? 'Request Instant Valuation' : 'Enquire About Available Cars'}
              </p>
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
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <input
                  required
                  value={carBrand}
                  onChange={(e) => setCarBrand(e.target.value)}
                  placeholder="Brand *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Model *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
                <input
                  value={carYear}
                  onChange={(e) => setCarYear(e.target.value)}
                  placeholder="Year"
                  className="col-span-2 sm:col-span-1 h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
                />
              </div>
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={isSell ? 'City, mileage, condition...' : 'Budget, preferred model, city...'}
                className="w-full p-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
              />
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] text-white text-sm font-medium cursor-pointer"
                >
                  {submitting ? 'Submitting...' : isSell ? 'Submit Valuation Request' : 'Submit Car Enquiry'}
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

      {/* Highlighted Luxury Vehicles */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-[#141619]">
          {isSell ? 'Popular Models We Buy Immediately' : 'Featured Pre-Owned Luxury Stock'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {offering.featuredVehicles.map((car) => (
            <div
              key={car.name}
              className="bg-white rounded-2xl border border-black/6 overflow-hidden flex flex-col sm:flex-row"
            >
              <div className="sm:w-52 bg-white aspect-[4/3] sm:aspect-auto p-3 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-black/5 shrink-0">
                <SafeImage src={car.image} alt={car.name} className="w-full h-full object-contain" />
              </div>
              <div className="p-5 space-y-1.5 flex flex-col justify-center">
                <p className="text-xs font-medium text-[#EA580C]">
                  {car.condition} · {car.year}
                </p>
                <h3 className="text-base font-semibold text-[#141619]">{car.name}</h3>
                <p className="text-xs text-[#64748B]">Usage: {car.mileage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
