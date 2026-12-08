import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useSite } from '../context/SiteContext.tsx';
import { buildWhatsAppUrl } from '../lib/utils.ts';

export function WhatsAppButton() {
  const { settings } = useSite();
  const href = buildWhatsAppUrl(
    settings?.whatsappNumber || '919811045290',
    `Hello ${settings?.brandName || 'Rawal Motor'}, I need assistance with luxury car spare parts / scrap purchase.`
  );

  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rawal Motor on WhatsApp"
      className="fixed bottom-5 right-5 z-40 h-12 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-[0_10px_25px_rgba(22,163,74,0.35)] inline-flex items-center gap-2 text-sm font-medium"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
