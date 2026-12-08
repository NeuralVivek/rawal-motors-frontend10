import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage.tsx';
import { SearchBar } from './SearchBar.tsx';

interface HeroSectionProps {
  heading: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

const EASE_LUXURY = [0.16, 1, 0.3, 1] as const;

export function HeroSection({ heading, subtitle, image, imageAlt }: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (term: string) => {
    navigate(term ? `/products?q=${encodeURIComponent(term)}` : '/products');
  };

  return (
    <section className="relative bg-gradient-to-b from-[#ECEEF1] via-[#E8EAEE] to-[#DCE0E6] pt-6 pb-14 md:pt-11 md:pb-18 overflow-hidden">
      {/* Subtle studio softbox glow behind SUV */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[680px] h-[440px] bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.75),transparent_70%)]"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy & Search */}
          <div className="lg:col-span-6 space-y-4 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_LUXURY }}
              className="text-[32px] sm:text-4xl lg:text-[46px] font-semibold leading-[1.1] tracking-tight text-[#141619] text-balance max-w-lg"
            >
              {heading}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_LUXURY }}
              className="text-sm sm:text-base text-[#475569] max-w-md leading-relaxed"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.14, ease: EASE_LUXURY }}
              className="pt-1 max-w-md"
            >
              <SearchBar
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                placeholder="Search part, brand, or OEM number..."
              />
            </motion.div>
          </div>

          {/* Right Real Luxury SUV Studio Photo */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.58, delay: 0.1, ease: EASE_LUXURY }}
            className="lg:col-span-6 relative flex justify-end items-center"
          >
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              transition={{ duration: 0.35, ease: EASE_LUXURY }}
              className="w-full max-w-[540px] rounded-2xl overflow-hidden shadow-[0_22px_48px_rgba(15,23,42,0.14)] ring-1 ring-black/6 bg-[#ECEEF1]"
            >
              <SafeImage
                src={image}
                alt={imageAlt || heading}
                fallbackLabel="Luxury SUV"
                eager
                priority
                className="w-full aspect-[16/10] object-cover object-center"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
