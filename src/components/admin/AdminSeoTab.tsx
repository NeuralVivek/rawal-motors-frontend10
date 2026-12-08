import { useState, type FormEvent } from 'react';
import { updateAdminSettings } from '../../lib/api.ts';
import type { SeoPageConfig, SiteSettings } from '../../types/index.ts';

interface AdminSeoTabProps {
  token: string;
  settings: SiteSettings;
  onSaved: () => Promise<void>;
}

export function AdminSeoTab({ token, settings, onSaved }: AdminSeoTabProps) {
  const [seoPages, setSeoPages] = useState<SeoPageConfig[]>(settings.seoPages);
  const [heroAlt, setHeroAlt] = useState(settings.heroImageAlt);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const updatePage = (index: number, patch: Partial<SeoPageConfig>) => {
    setSeoPages((prev) => prev.map((p, i) => (i === index ? { ...p, ...patch } : p)));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(false);
    try {
      await updateAdminSettings(token, { ...settings, heroImageAlt: heroAlt, seoPages });
      await onSaved();
      setSavedMsg(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-3xl">
      <div className="bg-white rounded-2xl border border-black/6 p-5 space-y-3">
        <h2 className="text-base font-semibold text-[#141619]">Hero Image SEO Alt Text</h2>
        <input
          value={heroAlt}
          onChange={(e) => setHeroAlt(e.target.value)}
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />
      </div>

      {seoPages.map((page, idx) => (
        <div key={page.pageKey} className="bg-white rounded-2xl border border-black/6 p-5 space-y-3">
          <h3 className="text-sm font-semibold text-[#141619]">{page.label}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block text-xs font-medium text-[#475569]">
              Page Title
              <input
                value={page.title}
                onChange={(e) => updatePage(idx, { title: e.target.value })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
              />
            </label>
            <label className="block text-xs font-medium text-[#475569]">
              URL Slug
              <input
                value={page.slug}
                onChange={(e) => updatePage(idx, { slug: e.target.value })}
                className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
              />
            </label>
          </div>
          <label className="block text-xs font-medium text-[#475569]">
            Meta Description
            <textarea
              rows={2}
              value={page.description}
              onChange={(e) => updatePage(idx, { description: e.target.value })}
              className="mt-1 w-full p-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
            />
          </label>
          <label className="block text-xs font-medium text-[#475569]">
            SEO Keywords
            <input
              value={page.keywords}
              onChange={(e) => updatePage(idx, { keywords: e.target.value })}
              className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
            />
          </label>
        </div>
      ))}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="h-10 px-6 rounded-xl bg-[#141619] text-white text-sm font-medium cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save SEO Metadata'}
        </button>
        {savedMsg && <span className="text-xs font-medium text-[#16A34A]">SEO metadata saved.</span>}
      </div>
    </form>
  );
}
