import { useMemo, useRef, useState } from "react";
import { FolderOpen, ImagePlus, Link2, Loader2, Sparkles, Trash2, X, CheckCircle } from "lucide-react";
import { jewelleryApi } from "../services/api";
import SeedGallery from "./SeedGallery";

const createEmptyForm = (category = "Gold Rings") => ({
  category, name: "", imageUrl: "", previewUrl: "", file: null
});

const fileToDataUrl = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const AdminPanel = ({ categories, onRefresh, adminToken, items }) => {
  const [selectedCategory, setSelectedCategory] = useState(categories[0] || "Gold Rings");
  const [form, setForm] = useState(createEmptyForm(categories[0] || "Gold Rings"));
  const [saving, setSaving] = useState(false);
  const [view, setView] = useState("upload"); // "upload" | "gallery" | "seed"
  const [dragOver, setDragOver] = useState(false);
  const [toast, setToast] = useState("");
  const fileInputRef = useRef(null);

  const sectionItems = useMemo(
    () => items.filter((item) => item.category === selectedCategory),
    [items, selectedCategory]
  );

  const updateCategory = (category) => {
    setSelectedCategory(category);
    setForm(createEmptyForm(category));
  };

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const dataUrl = await fileToDataUrl(file);
    setForm((prev) => ({ ...prev, previewUrl: dataUrl, imageUrl: "", file }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append("category", form.category);
      payload.append("name", form.name || `${form.category} Design ${Date.now()}`);
      payload.append("imageUrl", form.previewUrl || form.imageUrl);

      await jewelleryApi.create(payload, adminToken);
      setForm(createEmptyForm(form.category));
      await onRefresh();

      setToast(`Added to ${form.category}!`);
      setTimeout(() => setToast(""), 3000);
    } catch (_) {
      alert("Failed to add design. Please check your image or internet connection.");
    } finally {
      setSaving(false);
    }
  };

  const removeImage = async (id) => {
    await jewelleryApi.remove(id, adminToken);
    await onRefresh();
  };

  const inputCls = "w-full rounded-2xl border border-[#eadcc8] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#b38354] transition-colors";

  return (
    <section>
      {/* ── View switcher ── */}
      <div className="mb-5 grid grid-cols-3 rounded-2xl border border-[#eadcc8] bg-white p-1 gap-1">
        {[
          { key: "upload", label: "Upload" },
          { key: "gallery", label: "Gallery" },
          { key: "seed", label: "✨ Seed" },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setView(key)}
            className={`rounded-xl py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${view === key ? "bg-[#20120c] text-white shadow" : "text-stone-500"
              }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ═══════════════════════════════════
          UPLOAD VIEW
      ═══════════════════════════════════ */}
      {view === "upload" && (
        <form onSubmit={submit} className="section-card p-5 grid gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#996537]">Admin Upload</p>
            <h3 className="mt-1 font-display text-3xl text-[#20120c]">Add to gallery</h3>
          </div>

          {/* Category selector */}
          <select className={inputCls} value={form.category} onChange={(e) => updateCategory(e.target.value)}>
            {categories.map((cat) => <option key={cat}>{cat}</option>)}
          </select>

          {/* Design name */}
          <input placeholder="Design name (optional)" className={inputCls}
            value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />

          {/* ── Drag-and-drop / click upload zone ── */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center gap-3 rounded-[1.5rem] border-2 border-dashed py-8 transition-colors ${dragOver
              ? "border-[#b38354] bg-[#fdf5ea]"
              : "border-[#d8c1a6] bg-[#fbf5ee]"
              }`}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f0e3d0]">
              <ImagePlus className="h-6 w-6 text-[#996537]" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-[#20120c]">Drag & drop an image here</p>
              <p className="mt-0.5 text-xs text-stone-400">or choose from your device below</p>
            </div>
          </div>

          {/* ── Prominent "Choose from Device" button ── */}
          <label className="relative flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-[#20120c] bg-white py-3.5 text-sm font-semibold text-[#20120c] transition active:scale-98">
            <FolderOpen className="h-5 w-5" />
            Choose from Device
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={(e) => {
                if (e.target.files) handleFile(e.target.files[0]);
                e.target.value = ""; // reset so same file can be picked again
              }}
            />
          </label>

          {/* OR divider */}
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-stone-400">
            <span className="h-px flex-1 bg-[#ebdfcf]" /> or paste URL <span className="h-px flex-1 bg-[#ebdfcf]" />
          </div>

          {/* URL input */}
          <div className="relative">
            <Link2 className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input placeholder="Paste image URL" className={`${inputCls} pl-10`}
              value={form.imageUrl}
              onChange={(e) => setForm((p) => ({ ...p, imageUrl: e.target.value, previewUrl: e.target.value }))} />
          </div>

          {/* Preview */}
          {form.previewUrl && (
            <div className="relative overflow-hidden rounded-[1.5rem] border border-[#efe3d5] bg-[#faf5ef] p-2">
              <img src={form.previewUrl} alt="Preview" className="aspect-[4/5] w-full rounded-xl object-cover" />
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, previewUrl: "", imageUrl: "" }))}
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Submit */}
          <button disabled={saving || !form.previewUrl}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#20120c] py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white disabled:opacity-40">
            {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving…</> : `Publish to ${form.category}`}
          </button>
        </form>
      )}

      {/* ═══════════════════════════════════
          GALLERY VIEW
      ═══════════════════════════════════ */}
      {view === "gallery" && (
        <div className="section-card p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#996537]">Section Library</p>
              <h3 className="mt-1 font-display text-3xl text-[#20120c]">Manage images</h3>
            </div>
            <select
              className="rounded-2xl border border-[#eadcc8] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#b38354]"
              value={selectedCategory}
              onChange={(e) => updateCategory(e.target.value)}
            >
              {categories.map((cat) => <option key={cat}>{cat}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {sectionItems.map((item) => (
              <article key={item._id} className="overflow-hidden rounded-[1.4rem] border border-[#efe3d5] bg-[#faf6f0]">
                <img src={item.imageUrl} alt={item.name} className="aspect-[3/4] w-full object-cover" />
                <div className="flex items-center justify-between gap-2 px-2.5 py-2.5">
                  <p className="truncate font-display text-base text-[#20120c]">{item.name}</p>
                  <button
                    onClick={() => removeImage(item._id)}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-red-500 shadow-sm transition active:scale-90"
                    aria-label="Delete image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {!sectionItems.length && (
            <div className="mt-6 rounded-[1.5rem] border border-dashed border-[#e7d9c6] bg-[#fbf7f1] px-6 py-10 text-center text-sm text-stone-500">
              No images in this section yet.
              <button
                onClick={() => setView("upload")}
                className="mt-3 block mx-auto text-[#996537] font-semibold text-xs uppercase tracking-[0.2em]"
              >
                + Add one now
              </button>
            </div>
          )}
        </div>
      )}

      {/* ═══════════════════════════════════
          SEED VIEW
      ═══════════════════════════════════ */}
      {view === "seed" && (
        <SeedGallery
          categories={categories}
          adminToken={adminToken}
          onRefresh={onRefresh}
          onDone={() => setView("gallery")}
        />
      )}

      {/* ── Toast Notification ── */}
      <div
        className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 rounded-full bg-[#1c2e27] px-4 py-2.5 text-sm font-semibold text-white shadow-xl transition-all duration-300 ${toast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
      >
        <CheckCircle className="h-4 w-4 text-[#25D366]" />
        {toast}
      </div>
    </section>
  );
};

export default AdminPanel;
