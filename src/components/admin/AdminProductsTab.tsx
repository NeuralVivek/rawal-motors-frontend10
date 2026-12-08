import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { deleteAdminProduct, saveAdminProduct, uploadAdminImage } from '../../lib/api.ts';
import { fileToDataUrl } from '../../lib/utils.ts';
import type { Category, PartCondition, Product } from '../../types/index.ts';
import { SafeImage } from '../SafeImage.tsx';

interface AdminProductsTabProps {
  token: string;
  products: Product[];
  categories: Category[];
  onRefresh: () => Promise<void>;
}

const EMPTY_FORM = {
  id: '',
  name: '',
  slug: '',
  description: '',
  condition: 'used' as PartCondition,
  categoryId: '',
  compatibleBrands: '',
  compatibleModels: '',
  oemPartNumber: '',
  images: [] as string[],
  imageAlt: '',
  warranty: '30-Day Fitment Guarantee',
  visible: true,
  featured: false,
  inStock: true,
};

export function AdminProductsTab({
  token,
  products,
  categories,
  onRefresh,
}: AdminProductsTabProps) {
  const [form, setForm] = useState({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' });
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEdit = (p: Product) => {
    setForm({
      id: p.id,
      name: p.name,
      slug: p.slug,
      description: p.description,
      condition: p.condition,
      categoryId: p.categoryId,
      compatibleBrands: p.compatibleBrands.join(', '),
      compatibleModels: p.compatibleModels,
      oemPartNumber: p.oemPartNumber,
      images: p.images,
      imageAlt: p.imageAlt,
      warranty: p.warranty,
      visible: p.visible,
      featured: p.featured,
      inStock: p.inStock,
    });
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;
    setUploading(true);
    setError(null);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const dataUrl = await fileToDataUrl(file);
        const url = await uploadAdminImage(token, dataUrl);
        uploaded.push(url);
      }
      setForm((prev) => ({ ...prev, images: [...prev.images, ...uploaded] }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await saveAdminProduct(token, {
        ...form,
        categoryId: form.categoryId || categories[0]?.id,
        compatibleBrands: form.compatibleBrands
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      });
      setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' });
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteAdminProduct(token, id);
    await onRefresh();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Product Editor Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white rounded-2xl border border-black/6 p-5 space-y-3.5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#141619]">
            {form.id ? 'Edit Product' : 'Add New Product'}
          </h2>
          {form.id && (
            <button
              type="button"
              onClick={() => setForm({ ...EMPTY_FORM, categoryId: categories[0]?.id || '' })}
              className="text-xs text-[#64748B] hover:text-[#141619] cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        {error && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Product Name *"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <select
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            className="h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={form.condition}
            onChange={(e) => setForm({ ...form, condition: e.target.value as PartCondition })}
            className="h-10 px-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          >
            <option value="new">New OEM</option>
            <option value="used">Used / Salvage</option>
          </select>
        </div>

        <input
          value={form.compatibleBrands}
          onChange={(e) => setForm({ ...form, compatibleBrands: e.target.value })}
          placeholder="Compatible Brands (comma-separated, e.g. BMW, Audi)"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <input
          required
          value={form.compatibleModels}
          onChange={(e) => setForm({ ...form, compatibleModels: e.target.value })}
          placeholder="Compatible Models (e.g. Range Rover Vogue 2020-2024) *"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <div className="grid grid-cols-2 gap-2.5">
          <input
            value={form.oemPartNumber}
            onChange={(e) => setForm({ ...form, oemPartNumber: e.target.value })}
            placeholder="OEM Part Number"
            className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          />
          <input
            value={form.slug}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="URL Slug (auto if blank)"
            className="h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
          />
        </div>

        <textarea
          rows={3}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Technical condition & fitment description *"
          className="w-full p-3 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        <input
          value={form.imageAlt}
          onChange={(e) => setForm({ ...form, imageAlt: e.target.value })}
          placeholder="SEO Image Alt Text"
          className="w-full h-10 px-3.5 rounded-xl bg-[#F7F8FA] border border-black/8 text-sm"
        />

        {/* Multi-image manager */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#475569]">Product Images</span>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EA580C] cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Uploading...' : 'Upload Files'}</span>
              <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
          <div className="flex gap-2">
            <input
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              placeholder="Or paste image URL..."
              className="flex-1 h-9 px-3 rounded-lg bg-[#F7F8FA] border border-black/8 text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (!imageUrlInput.trim()) return;
                setForm((prev) => ({ ...prev, images: [...prev.images, imageUrlInput.trim()] }));
                setImageUrlInput('');
              }}
              className="h-9 px-3 rounded-lg bg-[#F4F5F7] text-xs font-medium cursor-pointer"
            >
              Add
            </button>
          </div>
          {form.images.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {form.images.map((img, i) => (
                <div key={`${img}-${i}`} className="relative w-14 h-14 rounded-lg bg-[#F7F8FA] border border-black/8 p-1">
                  <SafeImage src={img} alt="Preview" className="w-full h-full object-contain" />
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, images: prev.images.filter((_, idx) => idx !== i) }))
                    }
                    className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-red-600 text-white text-[10px] cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-[#141619] pt-1">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.visible}
              onChange={(e) => setForm({ ...form, visible: e.target.checked })}
            />
            <span>Visible on Storefront</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            <span>Featured on Homepage</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full h-10 rounded-xl bg-[#141619] hover:bg-[#272A30] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{saving ? 'Saving...' : form.id ? 'Update Product' : 'Create Product'}</span>
        </button>
      </form>

      {/* Product List */}
      <div className="lg:col-span-7 bg-white rounded-2xl border border-black/6 divide-y divide-black/6">
        {products.map((p) => (
          <div key={p.id} className="p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-14 h-14 rounded-xl bg-[#F7F8FA] p-1.5 shrink-0">
                <SafeImage src={p.images[0]} alt={p.name} className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#141619] truncate">{p.name}</p>
                <p className="text-xs text-[#64748B] truncate">
                  {p.condition.toUpperCase()} · {p.categoryName} · {p.visible ? 'Visible' : 'Hidden'}
                  {p.featured ? ' · Featured' : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => handleEdit(p)}
                aria-label={`Edit ${p.name}`}
                className="w-9 h-9 rounded-lg bg-[#F4F5F7] hover:bg-[#E2E8F0] flex items-center justify-center text-[#141619] cursor-pointer"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                aria-label={`Delete ${p.name}`}
                className="w-9 h-9 rounded-lg bg-red-50 hover:bg-red-100 flex items-center justify-center text-red-600 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
