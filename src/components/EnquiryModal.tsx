import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSite } from '../context/SiteContext.tsx';
import { submitEnquiry } from '../lib/api.ts';
import { buildWhatsAppUrl } from '../lib/utils.ts';
import type { Product } from '../types/index.ts';

interface EnquiryModalProps {
  product: Product | null;
  onClose: () => void;
}

export function EnquiryModal({ product, onClose }: EnquiryModalProps) {
  const { settings } = useSite();
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [carBrand, setCarBrand] = useState(product?.compatibleBrands[0] || '');
  const [carModel, setCarModel] = useState('');
  const [carYear, setCarYear] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!product) return;
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        type: 'part',
        customerName,
        phone,
        productId: product.id,
        productName: product.name,
        carBrand,
        carModel,
        carYear,
        message: message || `Enquiry for ${product.name}`,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = product
    ? buildWhatsAppUrl(
        settings?.whatsappNumber || '919811045290',
        `Hi ${settings?.brandName || 'Rawal Motor'}, I am enquiring about ${product.name} (OEM: ${product.oemPartNumber || 'N/A'}) for ${carBrand || 'my luxury car'} ${carModel} ${carYear}.`
      )
    : '#';

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="enquiry-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={onClose}
        >
          <motion.div
            key="enquiry-panel"
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F4F5F7] hover:bg-[#E2E8F0] flex items-center justify-center text-[#141619] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#16A34A] mx-auto" />
                <h3 className="text-xl font-semibold text-[#141619]">Enquiry Received</h3>
                <p className="text-sm text-[#475569]">
                  Our parts specialist will confirm availability and pricing for{' '}
                  <span className="font-medium text-[#141619]">{product.name}</span> shortly.
                </p>
                <div className="flex flex-col gap-2.5 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-10 rounded-xl bg-[#F4F5F7] text-sm font-medium text-[#141619] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="pr-8">
                  <p className="text-xs font-medium text-[#EA580C]">Part Enquiry</p>
                  <h3 id="enquiry-modal-title" className="text-lg font-semibold text-[#141619] line-clamp-2">
                    {product.name}
                  </h3>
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
                    placeholder="Your Full Name *"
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
                    placeholder="Model *"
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
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="VIN / Chassis number or delivery city (optional)"
                  className="w-full p-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C]/40"
                />

                <div className="flex items-center gap-2.5 pt-1">
                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.98 }}
                    disabled={submitting}
                    className="flex-1 h-11 rounded-xl bg-[#141619] hover:bg-[#272A30] disabled:opacity-60 text-white text-sm font-medium cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Send Enquiry'}
                  </motion.button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 px-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-medium inline-flex items-center gap-1.5 shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
