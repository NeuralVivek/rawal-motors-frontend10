import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle, MessageCircle, ShieldCheck } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { EnquiryModal } from '../components/EnquiryModal.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { useSite } from '../context/SiteContext.tsx';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function ProductDetailPage() {
  const { slug } = useParams();
  const { products, settings, applySeoPage } = useSite();
  const product = products.find((item) => item.slug === slug || item.id === slug) ?? null;
  const [activeImage, setActiveImage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    applySeoPage('products', `${product.name} | ${settings?.brandName || 'Rawal Motor'}`, product.description);
  }, [product, applySeoPage, settings?.brandName]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#141619]">Part Not Found</h1>
        <p className="text-sm text-[#64748B]">This spare part may no longer be listed.</p>
        <Link to="/products" className="inline-flex h-10 px-5 rounded-xl bg-[#141619] text-white text-sm font-medium items-center">
          Back to Catalogue
        </Link>
      </div>
    );
  }

  const whatsappUrl = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I want to enquire about ${product.name} (OEM: ${product.oemPartNumber || 'N/A'}).`
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#141619]"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Catalogue</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="bg-white rounded-3xl border border-black/6 aspect-[4/3] p-8 flex items-center justify-center overflow-hidden">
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
                  src={product.images[activeImage] || product.images[0]}
                  alt={product.imageAlt || product.name}
                  fallbackLabel={product.name}
                  className="w-4/5 h-4/5 object-contain"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-16 rounded-xl bg-white p-2 border transition cursor-pointer shrink-0 ${
                    activeImage === i ? 'border-[#EA580C]' : 'border-black/8'
                  }`}
                >
                  <SafeImage src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Contiguous Enquiry Module */}
        <div className="lg:col-span-6 bg-white rounded-3xl border border-black/6 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <span className={product.condition === 'new' ? 'text-[#EA580C] font-semibold' : 'text-[#141619] font-semibold'}>
                {product.condition === 'new' ? 'New OEM Part' : 'Inspected Used Part'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{product.categoryName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.inStock ? 'In Stock' : 'On Order'}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141619]">
              {product.name}
            </h1>
          </div>

          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">{product.description}</p>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-black/6 text-sm">
            <div>
              <dt className="text-xs text-[#64748B]">Compatible Models</dt>
              <dd className="font-medium text-[#141619] mt-0.5">{product.compatibleModels}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Compatible Brands</dt>
              <dd className="font-medium text-[#141619] mt-0.5">
                {product.compatibleBrands.join(', ') || 'Luxury Vehicles'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">OEM Part Number</dt>
              <dd className="font-mono text-xs sm:text-sm font-medium text-[#141619] mt-0.5 tabular-nums">
                {product.oemPartNumber || 'Verified by VIN'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Warranty & Verification</dt>
              <dd className="font-medium text-[#141619] mt-0.5 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#EA580C]" />
                <span>{product.warranty}</span>
              </dd>
            </div>
          </dl>

          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <CheckCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
            <span>VIN fitment compatibility check included before dispatch.</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="flex-1 h-12 rounded-xl bg-[#141619] hover:bg-[#272A30] text-white text-sm font-medium cursor-pointer"
            >
              Enquire Now
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 h-12 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Specialist</span>
            </a>
          </div>
        </div>
      </div>

      <EnquiryModal product={modalOpen ? product : null} onClose={() => setModalOpen(false)} />
    </div>
  );
}
