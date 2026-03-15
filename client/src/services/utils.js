export const formatPrice = (price) => {
  if (!price && price !== 0) return "Price on request";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);
};

export const createSessionId = () => {
  const key = "jewellery_session_id";
  const existing = localStorage.getItem(key);
  if (existing) return existing;

  const generated = `session_${Math.random().toString(36).slice(2, 10)}`;
  localStorage.setItem(key, generated);
  return generated;
};