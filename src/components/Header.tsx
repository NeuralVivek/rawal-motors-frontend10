import { useEffect, useState } from 'react';
import { Bell, ChevronDown, MapPin, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useSite } from '../context/SiteContext.tsx';
import { SafeImage } from './SafeImage.tsx';

const NAV_ITEMS = [
  { label: 'Catalogue', to: '/products' },
  { label: 'Used Parts', to: '/used-parts' },
  { label: 'New Parts', to: '/new-parts' },
  { label: 'Scrap Purchase', to: '/scrap-purchase' },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const { settings, selectedLocation, setSelectedLocation, notifications } = useSite();
  const location = useLocation();
  const [locOpen, setLocOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 60) {
          setLocOpen(false);
          return true;
        }
        if (prev && y < 16) {
          return false;
        }
        return prev;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const brandName = settings?.brandName || 'Rawal Motor';
  const locations = settings?.locations?.length
    ? settings.locations
    : ['New Delhi, India', 'Mumbai, MH', 'Dubai, UAE'];

  return (
    <header className="bg-[#ECEEF1]/95 backdrop-blur-md border-b border-black/5 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 sm:h-20 flex items-center justify-between gap-4 sm:gap-8">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-3 text-lg sm:text-xl font-bold tracking-tight text-[#141619] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
            >
              <span className="w-14 h-12 sm:w-16 sm:h-[52px] rounded-2xl overflow-hidden bg-white shadow-[0_2px_10px_rgba(15,23,42,0.08)] ring-1 ring-black/6 p-1 flex items-center justify-center shrink-0">
                <SafeImage
                  src={settings?.logoUrl || '/src/assets/images/rawal_motor_logo_1796135553516.jpg'}
                  alt={brandName}
                  eager
                  className="w-full h-full object-contain scale-[1.08]"
                />
              </span>
              <span className="font-display">{brandName}</span>
            </Link>

            <AnimatePresence initial={false}>
              {!isScrolled && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative hidden sm:block lg:ml-2 ${locOpen ? 'overflow-visible' : 'overflow-hidden'}`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLocOpen((v) => !v);
                      setNotifOpen(false);
                    }}
                    className="flex items-center gap-2 text-left rounded-full py-1 px-2 hover:bg-white/80 transition-colors cursor-pointer"
                    aria-expanded={locOpen}
                  >
                    <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#EA580C]" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[10px] text-[#64748B] whitespace-nowrap">My Location</span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-[#141619] whitespace-nowrap">
                        {selectedLocation}
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#64748B] transition-transform duration-200 ${locOpen ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence>
                    {locOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute left-0 mt-2 w-52 rounded-2xl bg-white shadow-xl border border-black/8 py-1.5 z-40"
                      >
                        {locations.map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => {
                              setSelectedLocation(loc);
                              setLocOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-xs transition-colors cursor-pointer ${
                              loc === selectedLocation
                                ? 'bg-[#F4F5F7] font-semibold text-[#EA580C]'
                                : 'text-[#141619] hover:bg-[#F7F8FA]'
                            }`}
                          >
                            {loc}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]">
            {NAV_ITEMS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#141619] ${
                    active ? 'text-[#141619]' : ''
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#EA580C] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setNotifOpen((v) => !v);
                  setLocOpen(false);
                }}
                aria-label="Notifications"
                className="w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] flex items-center justify-center text-[#141619] hover:bg-[#F8FAFC] transition-colors relative cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && (
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#EA580C]" />
                )}
              </motion.button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-2 w-72 rounded-2xl bg-white shadow-xl border border-black/8 p-3 z-40"
                  >
                    <p className="text-xs font-semibold text-[#141619] px-1 pb-2 border-b border-black/6">
                      Live Stock & Updates
                    </p>
                    <div className="divide-y divide-black/5">
                      {notifications.map((n) => (
                        <Link
                          key={n.id}
                          to={n.href}
                          onClick={() => setNotifOpen(false)}
                          className="block py-2.5 px-1 hover:bg-[#F7F8FA] rounded-lg transition-colors"
                        >
                          <p className="text-xs font-medium text-[#141619]">{n.title}</p>
                          <p className="text-[11px] text-[#64748B] mt-0.5">{n.time}</p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div whileTap={{ scale: 0.96 }} className="hidden sm:block">
              <Link
                to="/admin"
                className="inline-flex h-10 px-4 rounded-xl bg-[#141619] text-white text-xs font-medium items-center justify-center hover:bg-[#272A30] transition-colors whitespace-nowrap shrink-0 shadow-sm"
              >
                Admin
              </Link>
            </motion.div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="md:hidden w-10 h-10 rounded-full bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)] flex items-center justify-center text-[#141619] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Reference Location Row (hidden when scrolled down) */}
        <AnimatePresence initial={false}>
          {!isScrolled && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`sm:hidden ${locOpen ? 'overflow-visible' : 'overflow-hidden'}`}
            >
              <div className="pb-3 flex items-center justify-between">
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setLocOpen((v) => !v)}
                    className="flex items-center gap-2.5 text-left cursor-pointer"
                  >
                    <span className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#EA580C]" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[11px] text-[#64748B]">My Location</span>
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-[#141619]">
                        {selectedLocation}
                        <ChevronDown
                          className={`w-4 h-4 text-[#141619] transition-transform duration-200 ${locOpen ? 'rotate-180' : ''}`}
                        />
                      </span>
                    </span>
                  </button>

                  <AnimatePresence>
                    {locOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 mt-2 w-56 rounded-2xl bg-white shadow-lg border border-black/8 py-1.5 z-40"
                      >
                        {locations.map((loc) => (
                          <button
                            key={loc}
                            type="button"
                            onClick={() => {
                              setSelectedLocation(loc);
                              setLocOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-xs ${
                              loc === selectedLocation ? 'font-semibold text-[#EA580C]' : 'text-[#141619]'
                            }`}
                          >
                            {loc}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-white border-t border-black/6 px-4 py-3 space-y-1 shadow-lg"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#141619] hover:bg-[#F4F5F7]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#EA580C] hover:bg-[#F4F5F7]"
            >
              Admin Dashboard
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
