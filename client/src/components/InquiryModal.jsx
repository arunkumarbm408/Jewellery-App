import { useState } from "react";
import { X } from "lucide-react";
import { inquiryApi } from "../services/api";

const initialForm = {
  customerName: "",
  phone: "",
  email: "",
  message: "",
  type: "Inquiry"
};

const InquiryModal = ({ item, open, onClose }) => {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  if (!open || !item) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await inquiryApi.create({ ...form, jewellery: item._id });
      setForm(initialForm);
      onClose();
      alert("Request sent to shop owner successfully.");
    } catch (error) {
      alert(error.response?.data?.message || "Unable to send request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-display text-3xl text-obsidian">Order / Inquiry</h3>
          <button type="button" onClick={onClose} className="rounded-full bg-stone-100 p-2">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 flex items-center gap-3 rounded-2xl bg-champagne p-3">
          <img src={item.imageUrl} alt={item.name} className="h-14 w-14 rounded-lg object-cover" />
          <div>
            <p className="font-semibold text-obsidian">{item.name}</p>
            <p className="text-xs text-stone-600">{item.category}</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Your Name"
            className="rounded-xl border border-stone-300 px-3 py-2"
            value={form.customerName}
            onChange={(e) => setForm((prev) => ({ ...prev, customerName: e.target.value }))}
          />
          <input
            required
            placeholder="Phone"
            className="rounded-xl border border-stone-300 px-3 py-2"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          />
          <input
            placeholder="Email (optional)"
            className="rounded-xl border border-stone-300 px-3 py-2 sm:col-span-2"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          <select
            className="rounded-xl border border-stone-300 px-3 py-2 sm:col-span-2"
            value={form.type}
            onChange={(e) => setForm((prev) => ({ ...prev, type: e.target.value }))}
          >
            <option>Inquiry</option>
            <option>Order</option>
          </select>
          <textarea
            required
            placeholder="Tell us your requirement"
            className="min-h-28 rounded-xl border border-stone-300 px-3 py-2 sm:col-span-2"
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          />
        </div>

        <button
          disabled={submitting}
          className="mt-4 w-full rounded-xl bg-obsidian py-3 font-semibold text-white disabled:opacity-60"
        >
          {submitting ? "Sending..." : "Send to Shop Owner"}
        </button>
      </form>
    </div>
  );
};

export default InquiryModal;