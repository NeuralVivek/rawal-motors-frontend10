import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowDown, ArrowUp, Pencil, Trash2, Upload } from 'lucide-react';
import {
  deleteAdminCategory,
  reorderAdminCategories,
  saveAdminCategory,
  uploadAdminImage,
} from '../../lib/api.ts';
import { fileToDataUrl } from '../../lib/utils.ts';
import type { Category } from '../../types/index.ts';
import { SafeImage } from '../SafeImage.tsx';

interface AdminCategoriesTabProps {
  token: string;
  categories: Category[];
  onRefresh: () => Promise<void>;
}

const EMPTY_CAT = {
  id: '',
  name: '',
  slug: '',
  image: '/src/assets/images/part_engine_gearbox_1796107114138.jpg',
  imageAlt: '',
  itemCount: 0,
  showOnHome: true,
};

export function AdminCategoriesTab({ token, categories, onRefresh }: AdminCategoriesTabProps) {
  const [form, setForm] = useState(EMPTY_CAT);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError(null);
    try {
      const dataUrl = await fileToDataUrl(file);
      const url = await uploadAdminImage(token, dataUrl);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveAdminCategory(token, form);
      setForm(EMPTY_CAT);
      await onRefresh();
    } finally {
      setSaving(false);
    }
  };

  const move = async (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= categories.length) return;
    const ids = categories.map((c) => c.id);
    const [moved] = ids.splice(index, 1);
    ids.splice(target, 0, moved);
    await reorderAdminCategories(token, ids);
    await onRefresh();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white rounded-2xl border border-black/6 p-5 space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#141619]">
            {form.id ? 'Edit Category' : 'Add Category'}
          </h2>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm(EMPTY_CAT)}
              className="text-xs text-[#64748B] cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Category Name *"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="number"
            min={0}
            value={form.itemCount}
            onChange={(e) => setForm({ ...form, itemCount: Number(e.target.value) })}
            placeholder="Item Count"
            className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          />
          <input
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="URL Slug"
            className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="Image URL"
            className="flex-1 h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          />
          <label className="h-10 px-3 rounded-xl bg-[#F4F5F7] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0">
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload'}</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
        {uploadError && (
          <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {uploadError}
          </p>
        )}

        <input
          value={form.imageAlt}
          onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
          placeholder="Image Alt Text"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <label className="inline-flex items-center gap-2 text-xs text-[#141619] cursor-pointer">
          <input
            type="checkbox"
            checked={form.showOnHome}
            onChange={(e) => setForm({ ...form, showOnHome: e.target.checked })}
          />
          <span>Show on Homepage Grid</span>
        </label>

        <button
          type="submit"
          disabled={saving}
          className="w-full h-10 rounded-xl bg-[#141619] text-white text-sm font-medium cursor-pointer"
        >
          {saving ? 'Saving...' : form.id ? 'Update Category' : 'Add Category'}
        </button>
      </form>

      <div className="lg:col-span-7 bg-white rounded-2xl border border-black/6 divide-y divide-black/6">
        {categories.map((cat, idx) => (
          <div key={cat.id} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-12 h-12 rounded-xl bg-[#F7F8FA] p-1.5 shrink-0">
                <SafeImage src={cat.image} alt={cat.name} className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#141619] truncate">{cat.name}</p>
                <p className="text-xs text-[#64748B] tabular-nums">
                  Count: ({cat.itemCount}) · {cat.showOnHome ? 'Homepage' : 'Catalogue Only'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] disabled:opacity-40 flex items-center justify-center cursor-pointer"
                aria-label="Move up"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => move(idx, 1)}
                disabled={idx === categories.length - 1}
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] disabled:opacity-40 flex items-center justify-center cursor-pointer"
                aria-label="Move down"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    id: cat.id,
                    name: cat.name,
                    slug: cat.slug,
                    image: cat.image,
                    imageAlt: cat.imageAlt,
                    itemCount: cat.itemCount,
                    showOnHome: cat.showOnHome,
                  })
                }
                className="w-8 h-8 rounded-lg bg-[#F4F5F7] flex items-center justify-center cursor-pointer"
                aria-label="Edit category"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={async () => {
                  await deleteAdminCategory(token, cat.id);
                  await onRefresh();
                }}
                className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center cursor-pointer"
                aria-label="Delete category"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
