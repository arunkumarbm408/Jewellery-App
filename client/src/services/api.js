import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

const authConfig = (token, extras = {}) => ({
  ...extras,
  headers: {
    ...(extras.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  }
});

export const authApi = {
  register: (payload) => api.post("/auth/register", payload),
  login: (payload) => api.post("/auth/login", payload),
  adminLogin: (payload) => api.post("/auth/admin/login", payload),
  requestOtp: (payload) => api.post("/auth/otp/request", payload),
  verifyOtpLogin: (payload) => api.post("/auth/otp/verify-login", payload),
  resetPassword: (payload) => api.post("/auth/password/reset", payload),
  me: (token) => api.get("/auth/me", authConfig(token))
};

export const jewelleryApi = {
  getCategories: () => api.get("/jewellery/categories"),
  getAll: (category) =>
    api.get("/jewellery", { params: category && category !== "All" ? { category } : {} }),
  create: (formData, token) =>
    api.post(
      "/jewellery",
      formData,
      authConfig(token, {
        headers: { "Content-Type": "multipart/form-data" }
      })
    ),
  update: (id, formData, token) =>
    api.put(
      `/jewellery/${id}`,
      formData,
      authConfig(token, {
        headers: { "Content-Type": "multipart/form-data" }
      })
    ),
  remove: (id, token) => api.delete(`/jewellery/${id}`, authConfig(token))
};

export const wishlistApi = {
  get: (sessionId) => api.get(`/wishlist/${sessionId}`),
  add: (payload) => api.post("/wishlist", payload),
  remove: (payload) => api.delete("/wishlist", { data: payload })
};

export const inquiryApi = {
  create: (payload) => api.post("/inquiries", payload),
  list: (token) => api.get("/inquiries", authConfig(token)),
  updateStatus: (id, status, token) => api.patch(`/inquiries/${id}`, { status }, authConfig(token))
};

export const chatApi = {
  getMessages: (conversationId) => api.get(`/chat/${conversationId}`),
  sendMessage: (payload) => api.post("/chat", payload)
};

export default api;