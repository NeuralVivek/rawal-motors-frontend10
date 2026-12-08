import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { CategoryCard } from '../components/CategoryCard.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { ALL_SUPPLIED_LUXURY_BRANDS, getCategorySupplyProfile } from '../lib/categoryDetails.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function CategoryDetailPage() {
  const { slug } = useParams();
  const { categories, settings, loading, applySeoPage } = useSite();

  const category = categories.find(
    (c) => c.slug === slug || c.id === slug
  );

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState('');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [conditionPref, setConditionPref] = useState<'New or Used' | 'New OEM' | 'Used OEM'>('New or Used');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setError(null);
    setCarBrand('');
    setCarModel('');
    setCarYear('');
    setMessage('');
    if (category) {
      applySeoPage(
        'products',
        `${category.name} — All Luxury Brands | ${settings?.brandName || 'Rawal Motor'}`,
        `Genuine new OEM and inspected used ${category.name} supplied for all luxury car brands at ${settings?.brandName || 'Rawal Motor'}.`
      );
    }
  }, [category, applySeoPage, settings?.brandName]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="h-96 rounded-3xl bg-white animate-pulse" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#141619]">Category Not Found</h1>
        <p className="text-sm text-[#64748B]">The requested spare part category could not be located.</p>
        <Link
          to="/"
          className="inline-flex h-10 px-5 rounded-xl bg-[#141619] text-white text-sm font-medium items-center"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const profile = getCategorySupplyProfile(category.slug, category.name);
  const otherCategories = categories.filter((c) => c.id !== category.id).slice(0, 4);

  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I need ${category.name} (${conditionPref})${carBrand ? ` for ${carBrand} ${carModel} ${carYear}` : ' for my luxury car'}.`
  );

  const handleSelectBrand = (brand: string) => {
    setCarBrand(brand);
    const input = document.getElementById('category-brand-input');
    if (input) {
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      input.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: 'part',
        customerName,
        phone,
        productName: `${category.name} (All Brands Supply - ${conditionPref})`,
        carBrand,
        carModel,
        carYear,
        message: message || `Enquiry for ${category.name} (${conditionPref})`,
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
        <span>Back to Categories</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Visual Showcase */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-white rounded-3xl border border-black/6 aspect-[4/3] p-6 sm:p-8 flex items-center justify-center overflow-hidden">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-center justify-center"
            >
              <SafeImage
                src={category.image}
                alt={category.imageAlt || category.name}
                fallbackLabel={category.name}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl border border-black/6 p-4">
              <p className="text-[11px] font-medium text-[#64748B]">Stock & Sourcing</p>
              <p className="text-base font-semibold text-[#141619] mt-0.5 tabular-nums">
                {category.itemCount}+ Options Ready
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-black/6 p-4">
              <p className="text-[11px] font-medium text-[#64748B]">Condition Supplied</p>
              <p className="text-base font-semibold text-[#EA580C] mt-0.5">
                New & Used OEM
              </p>
            </div>
          </div>
        </div>

        {/* Right Details & Multi-Brand Enquiry Form */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-black/6 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#EA580C]">{profile.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
              {category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {profile.description}
            </p>
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-black/6 text-sm">
            <div>
              <dt className="text-xs text-[#64748B]">Vehicle Brand Supply</dt>
              <dd className="font-medium text-[#141619] mt-0.5">All Luxury Brands Supported</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Turnaround</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{profile.dispatchTime}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#64748B]">Warranty & Verification</dt>
              <dd className="font-medium text-[#141619] mt-0.5 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>{profile.warranty} · VIN compatibility check included</span>
              </dd>
            </div>
          </dl>

          <div className="space-y-2.5">
            <h2 className="text-sm font-semibold text-[#141619]">
              What We Supply Under {category.name}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#475569]">
              {profile.components.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {submitted ? (
            <div className="rounded-2xl bg-[#F7F8FA] p-5 text-center space-y-3 border border-black/5">
              <CheckCircle2 className="w-10 h-10 text-[#16A34A] mx-auto" />
              <p className="text-base font-semibold text-[#141619]">Enquiry Received</p>
              <p className="text-xs text-[#475569]">
                Our parts desk is checking {category.name} availability for {carBrand} {carModel}.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-5 rounded-xl bg-[#16A34A] text-white text-xs font-medium inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send VIN Photo on WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 pt-4 border-t border-black/6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-[#141619]">
                  Request {category.name} for Any Brand
                </p>
                <div className="flex items-center gap-1 bg-[#F4F5F7] p-1 rounded-lg text-[11px]">
                  {(['New or Used', 'New OEM', 'Used OEM'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setConditionPref(opt)}
                      className={`px-2 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                        conditionPref === opt ? 'bg-white text-[#141619] shadow-sm' : 'text-[#64748B]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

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
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone / WhatsApp *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <input
                  id="category-brand-input"
                  required
                  value={carBrand}
                  onChange={(e) => setCarBrand(e.target.value)}
                  placeholder="Car Brand *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  required
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Car Model *"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
                <input
                  value={carYear}
                  onChange={(e) => setCarYear(e.target.value)}
                  placeholder="Year"
                  className="col-span-2 sm:col-span-1 h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />
              </div>

              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Specify part name, side (L/R), or chassis VIN for ${category.name}...`}
                className="w-full p-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
              />

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
                >
                  {submitting ? 'Sending...' : 'Request Quote & Availability'}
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

      {/* All Luxury Brands Supplied Section */}
      <section className="bg-white rounded-[28px] md:rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_rgba(15,23,42,0.04)] ring-1 ring-black/[0.04] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141619]">
              All Brands Supplied for {category.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] mt-1">
              Select your car brand to pre-fill an availability request—new OEM and inspected used options available
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ALL_SUPPLIED_LUXURY_BRANDS.map((brand) => {
            const selected = carBrand === brand;
            return (
              <button
                key={brand}
                type="button"
                onClick={() => handleSelectBrand(brand)}
                className={`group text-left rounded-2xl p-4 transition-all duration-200 cursor-pointer border ${
                  selected
                    ? 'bg-[#141619] text-white border-[#141619] shadow-md'
                    : 'bg-[#F7F8FA] hover:bg-[#EFF1F5] text-[#141619] border-black/[0.05]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold truncate">{brand}</span>
                  <ArrowUpRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      selected ? 'text-[#EA580C]' : 'text-[#64748B] group-hover:text-[#EA580C]'
                    }`}
                  />
                </div>
                <p
                  className={`text-[11px] mt-1 truncate ${
                    selected ? 'text-[#CBD5E1]' : 'text-[#64748B]'
                  }`}
                >
                  New & Used {category.name}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Other Categories Navigation */}
      {otherCategories.length > 0 && (
        <section className="bg-white rounded-[28px] md:rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_rgba(15,23,42,0.04)] ring-1 ring-black/[0.04] space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold tracking-tight text-[#141619]">
              Other Spare Part Categories
            </h2>
            <Link
              to="/"
              className="text-sm font-medium text-[#EA580C] hover:text-[#C2410C] whitespace-nowrap"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5">
            {otherCategories.map((cat, idx) => (
              <CategoryCard key={cat.id} category={cat} index={idx} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
