import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Upload } from 'lucide-react';
import { updateAdminSettings, uploadAdminImage } from '../../lib/api.ts';
import { fileToDataUrl } from '../../lib/utils.ts';
import type { SiteSettings } from '../../types/index.ts';

interface AdminHomepageTabProps {
  token: string;
  settings: SiteSettings;
  onSaved: () => Promise<void>;
}

export function AdminHomepageTab({ token, settings, onSaved }: AdminHomepageTabProps) {
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleHeroUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const url = await uploadAdminImage(token, dataUrl);
    setDraft((prev) => ({ ...prev, heroImage: url }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(false);
    try {
      await updateAdminSettings(token, draft);
      await onSaved();
      setSavedMsg(true);
    } finally {
      setSaving(false);
    }
  };

  const hp = draft.homepage;

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-black/6 p-6 space-y-6 max-w-3xl">
      <h2 className="text-base font-semibold text-[#141619]">Hero & Homepage Sections</h2>

      <div className="space-y-3">
        <label className="block text-xs font-medium text-[#475569]">
          Hero Heading
          <input
            value={draft.heroHeading}
            onChange={(e) => setDraft({ ...draft, heroHeading: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <label className="block text-xs font-medium text-[#475569]">
          Hero Subtitle
          <input
            value={draft.heroSubtitle}
            onChange={(e) => setDraft({ ...draft, heroSubtitle: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <div className="space-y-1">
          <span className="block text-xs font-medium text-[#475569]">Hero SUV Image</span>
          <div className="flex gap-2">
            <input
              value={draft.heroImage}
              onChange={(e) => setDraft({ ...draft, heroImage: e.target.value })}
              className="flex-1 h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
            />
            <label className="h-10 px-3.5 rounded-xl bg-[#F4F5F7] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0">
              <Upload className="w-3.5 h-3.5" />
              <span>Upload</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleHeroUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-black/6">
        <label className="block text-xs font-medium text-[#475569]">
          Categories Section Title
          <input
            value={hp.categoriesHeading}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, categoriesHeading: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Featured Section Title
          <input
            value={hp.featuredHeading}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, featuredHeading: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Services Section Title
          <input
            value={hp.servicesHeading}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, servicesHeading: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Why Choose Title
          <input
            value={hp.whyChooseHeading}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, whyChooseHeading: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Sell & Buy Cars Section Title
          <input
            value={hp.sellBuyHeading ?? 'Sell & Buy Luxury Cars'}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, sellBuyHeading: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Sell Car Card Title
          <input
            value={hp.sellCarTitle ?? 'Sell Your Luxury Car'}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, sellCarTitle: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Buy Car Card Title
          <input
            value={hp.buyCarTitle ?? 'Buy Old Luxury Car'}
            onChange={(e) => setDraft({ ...draft, homepage: { ...hp, buyCarTitle: e.target.value } })}
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
      </div>

      <div className="space-y-2 pt-2 border-t border-black/6">
        <p className="text-xs font-semibold text-[#141619]">Section Visibility</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs text-[#475569]">
          {(
            [
              ['showHero', 'Hero Banner'],
              ['showCategories', 'Categories Grid'],
              ['showFeaturedProducts', 'Featured Parts'],
              ['showServices', 'Core Services'],
              ['showSellBuyCars', 'Sell & Buy Cars'],
              ['showWhyChoose', 'Why Choose Us'],
              ['showContactBanner', 'Contact Banner'],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hp[key] ?? true}
                onChange={(e) =>
                  setDraft({ ...draft, homepage: { ...hp, [key]: e.target.checked } })
                }
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="h-10 px-6 rounded-xl bg-[#141619] text-white text-sm font-medium cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Homepage'}
        </button>
        {savedMsg && <span className="text-xs font-medium text-[#16A34A]">Homepage updated.</span>}
      </div>
    </form>
  );
}
