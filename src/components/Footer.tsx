import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext.tsx';
import { SafeImage } from './SafeImage.tsx';

export function Footer() {
  const { settings } = useSite();

  return (
    <footer className="bg-[#141619] text-[#E2E8F0] pt-12 pb-8 mt-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3.5">
              <span className="w-16 h-14 sm:w-20 sm:h-16 rounded-2xl overflow-hidden bg-white ring-1 ring-white/15 shadow-md p-1.5 flex items-center justify-center shrink-0">
                <SafeImage
                  src={settings?.logoUrl || '/src/assets/images/rawal_motor_logo_1796135553516.jpg'}
                  alt={settings?.brandName || 'Rawal Motor'}
                  eager
                  className="w-full h-full object-contain scale-[1.08]"
                />
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight font-display">
                {settings?.brandName || 'Rawal Motor'}
              </h3>
            </div>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed">
              Specialist source for genuine new OEM spare parts, diagnostic-verified used luxury components, and luxury car scrap purchase.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-[#CBD5E1]">
              {settings?.socialLinks.instagram && (
                <a href={settings.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#EA580C]">
                  Instagram
                </a>
              )}
              {settings?.socialLinks.facebook && (
                <a href={settings.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-[#EA580C]">
                  Facebook
                </a>
              )}
              {settings?.socialLinks.youtube && (
                <a href={settings.socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#EA580C]">
                  YouTube
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-semibold text-white">Navigation</p>
            <ul className="space-y-2 text-[#94A3B8]">
              <li><Link to="/products" className="hover:text-white transition-colors">All Spare Parts</Link></li>
              <li><Link to="/used-parts" className="hover:text-white transition-colors">Used Luxury Parts</Link></li>
              <li><Link to="/new-parts" className="hover:text-white transition-colors">New OEM Parts</Link></li>
              <li><Link to="/scrap-purchase" className="hover:text-white transition-colors">Luxury Car Scrap</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/admin" className="hover:text-[#EA580C] transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#94A3B8]">
            <p className="text-xs font-semibold text-white">Direct Desk</p>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>{settings?.contactPhone || '+91 98110 45290'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>{settings?.email || 'sales@rawalmotor.com'}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
              <span>{settings?.address || 'Mayapuri Industrial Area Phase II, New Delhi'}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B]">
          <p>© {new Date().getFullYear()} {settings?.brandName || 'Rawal Motor'}. All rights reserved.</p>
          <p>Genuine New & Used Luxury Automotive Components</p>
        </div>
      </div>
    </footer>
  );
}
