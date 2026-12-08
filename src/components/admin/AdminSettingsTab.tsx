import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Upload } from 'lucide-react';
import { updateAdminSettings, uploadAdminImage } from '../../lib/api.ts';
import { fileToDataUrl } from '../../lib/utils.ts';
import type { SiteSettings } from '../../types/index.ts';

interface AdminSettingsTabProps {
  token: string;
  settings: SiteSettings;
  onSaved: () => Promise<void>;
}

export function AdminSettingsTab({ token, settings, onSaved }: AdminSettingsTabProps) {
  const [draft, setDraft] = useState<SiteSettings>(settings);
  const [locationsText, setLocationsText] = useState(settings.locations.join(', '));
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    const url = await uploadAdminImage(token, dataUrl);
    setDraft((prev) => ({ ...prev, logoUrl: url }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg(false);
    try {
      const locations = locationsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      await updateAdminSettings(token, {
        ...draft,
        locations: locations.length ? locations : draft.locations,
      });
      await onSaved();
      setSavedMsg(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-black/6 p-6 space-y-5 max-w-3xl">
      <h2 className="text-base font-semibold text-[#141619]">Brand & Contact Settings</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <label className="block text-xs font-medium text-[#475569]">
          Brand Name
          <input
            value={draft.brandName}
            onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <div className="text-xs font-medium text-[#475569]">
          Logo URL
          <div className="mt-1 flex gap-2">
            <input
              value={draft.logoUrl}
              onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
              placeholder="Optional logo image URL"
              className="flex-1 h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
            />
            <label className="h-10 px-3 rounded-xl bg-[#F4F5F7] text-xs font-medium inline-flex items-center gap-1 cursor-pointer shrink-0">
              <Upload className="w-3.5 h-3.5" />
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogoUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <label className="block text-xs font-medium text-[#475569]">
          Contact Phone
          <input
            value={draft.contactPhone}
            onChange={(e) => setDraft({ ...draft, contactPhone: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <label className="block text-xs font-medium text-[#475569]">
          WhatsApp Number (digits with country code)
          <input
            value={draft.whatsappNumber}
            onChange={(e) => setDraft({ ...draft, whatsappNumber: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <label className="block text-xs font-medium text-[#475569]">
          Email
          <input
            type="email"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>

        <label className="block text-xs font-medium text-[#475569]">
          Default Location
          <input
            value={draft.defaultLocation}
            onChange={(e) => setDraft({ ...draft, defaultLocation: e.target.value })}
            className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
          />
        </label>
      </div>

      <label className="block text-xs font-medium text-[#475569]">
        Address
        <input
          value={draft.address}
          onChange={(e) => setDraft({ ...draft, address: e.target.value })}
          className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
        />
      </label>

      <label className="block text-xs font-medium text-[#475569]">
        Header Locations (comma-separated)
        <input
          value={locationsText}
          onChange={(e) => setLocationsText(e.target.value)}
          className="mt-1 w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm text-[#141619]"
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block text-xs font-medium text-[#475569]">
          Instagram URL
          <input
            value={draft.socialLinks.instagram}
            onChange={(e) =>
              setDraft({ ...draft, socialLinks: { ...draft.socialLinks, instagram: e.target.value } })
            }
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-xs text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          Facebook URL
          <input
            value={draft.socialLinks.facebook}
            onChange={(e) =>
              setDraft({ ...draft, socialLinks: { ...draft.socialLinks, facebook: e.target.value } })
            }
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-xs text-[#141619]"
          />
        </label>
        <label className="block text-xs font-medium text-[#475569]">
          YouTube URL
          <input
            value={draft.socialLinks.youtube}
            onChange={(e) =>
              setDraft({ ...draft, socialLinks: { ...draft.socialLinks, youtube: e.target.value } })
            }
            className="mt-1 w-full h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-xs text-[#141619]"
          />
        </label>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="h-10 px-6 rounded-xl bg-[#141619] text-white text-sm font-medium cursor-pointer"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
        {savedMsg && <span className="text-xs font-medium text-[#16A34A]">Website settings saved.</span>}
      </div>
    </form>
  );
}
