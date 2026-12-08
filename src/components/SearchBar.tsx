import { Search, X } from 'lucide-react';
import type { FormEvent } from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit?: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by part, OEM number, or luxury brand...',
  className = '',
}: SearchBarProps) {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit?.(value.trim());
  };

  return (
    <form onSubmit={handleSubmit} className={`relative flex items-center w-full ${className}`}>
      <Search className="w-4 h-4 text-[#64748B] absolute left-4 pointer-events-none" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search luxury car spare parts"
        className="w-full h-11 pl-11 pr-20 rounded-xl bg-white text-sm text-[#141619] placeholder:text-[#64748B] border border-black/8 shadow-[0_2px_10px_rgba(15,23,42,0.04)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C]/40 transition"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-16 p-1.5 text-[#64748B] hover:text-[#141619] rounded-md"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
      <button
        type="submit"
        className="absolute right-1.5 h-8 px-3.5 rounded-lg bg-[#141619] text-white text-xs font-medium hover:bg-[#272A30] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}
