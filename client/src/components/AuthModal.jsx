import { useState, useEffect } from "react";
import { authApi } from "../services/api";
import { X } from "lucide-react";

const tabs = ["login", "register", "otp", "forgot"];

const AuthModal = ({ open, mode, onClose, onUserAuth, onAdminAuth }) => {
  const [localMode, setLocalMode] = useState(mode);
  const [tab, setTab] = useState("login");
  const [channel, setChannel] = useState("email");
  const [otpSent, setOtpSent] = useState(false);
  const [devOtp, setDevOtp] = useState("");
  const [form, setForm] = useState({
    name: "", email: "", phone: "", password: "", otp: "", newPassword: ""
  });
  const [loading, setLoading] = useState(false);

  // Sync mode when it opens
  useEffect(() => { setLocalMode(mode); }, [mode, open]);

  if (!open) return null;

  const isAdmin = localMode === "admin";
  const identifier = channel === "email" ? form.email : form.phone;

  const resetState = () => {
    setForm({ name: "", email: "", phone: "", password: "", otp: "", newPassword: "" });
    setOtpSent(false);
    setDevOtp("");
    setChannel("email");
    setTab("login");
  };

  const closeModal = () => { resetState(); onClose(); };

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isAdmin) {
        const res = await authApi.adminLogin({ email: form.email, password: form.password });
        onAdminAuth(res.data); closeModal(); return;
      }
      if (tab === "register") {
        const res = await authApi.register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
        onUserAuth(res.data); closeModal(); return;
      }
      if (tab === "login") {
        const res = await authApi.login({ email: form.email, password: form.password });
        onUserAuth(res.data); closeModal(); return;
      }
      if (tab === "otp") {
        if (!otpSent) {
          const res = await authApi.requestOtp({ identifier, channel, purpose: "login" });
          setOtpSent(true); setDevOtp(res.data.devOtp || ""); return;
        }
        const res = await authApi.verifyOtpLogin({ identifier, channel, code: form.otp });
        onUserAuth(res.data); closeModal(); return;
      }
      if (tab === "forgot") {
        if (!otpSent) {
          const res = await authApi.requestOtp({ identifier, channel, purpose: "reset" });
          setOtpSent(true); setDevOtp(res.data.devOtp || ""); return;
        }
        await authApi.resetPassword({ identifier, channel, code: form.otp, newPassword: form.newPassword });
        alert("Password reset successful. Please login.");
        setTab("login"); setOtpSent(false); setDevOtp("");
        setForm((p) => ({ ...p, otp: "", newPassword: "", password: "" }));
      }
    } catch (error) {
      alert(error.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full rounded-2xl border border-[#e7d8c3] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#b38354] transition-colors";

  return (
    <div className="bottom-sheet-overlay" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <form onSubmit={submit} className="bottom-sheet">
        {/* Drag handle */}
        <div className="drag-handle" />

        {/* Header row */}
        <div className="mb-5 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9b6738]">
              {isAdmin ? "Admin Access" : "Customer Access"}
            </p>
            <h3 className="mt-1 font-display text-3xl text-[#20120c]">
              {isAdmin ? "Sign in to dashboard" : "Continue to gallery"}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eadcc8] bg-white text-stone-500 transition active:scale-90"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab selector (user only) */}
        {!isAdmin && (
          <div className="mb-5 flex rounded-2xl border border-[#eadcc8] bg-white p-1 gap-1">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => { setTab(item); setOtpSent(false); setDevOtp(""); }}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${tab === item ? "bg-[#20120c] text-white shadow" : "text-stone-500"
                  }`}
              >
                {item === "forgot" ? "Reset" : item}
              </button>
            ))}
          </div>
        )}

        {/* Fields */}
        <div className="grid gap-3">
          {!isAdmin && tab === "register" && (
            <>
              <input required placeholder="Full name" value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} className={inputCls} />
              <input placeholder="Phone (optional)" value={form.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={inputCls} />
            </>
          )}

          {!isAdmin && (tab === "otp" || tab === "forgot") && (
            <>
              <div className="flex rounded-2xl border border-[#eadcc8] bg-white p-1 gap-1">
                {["email", "phone"].map((ch) => (
                  <button key={ch} type="button" onClick={() => setChannel(ch)}
                    className={`flex-1 rounded-xl py-2 text-xs font-semibold uppercase tracking-[0.16em] transition ${channel === ch ? "bg-[#20120c] text-white shadow" : "text-stone-500"
                      }`}>
                    {ch}
                  </button>
                ))}
              </div>
              {channel === "email"
                ? <input required type="email" placeholder="Email address" value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={inputCls} />
                : <input required placeholder="Phone number" value={form.phone}
                  onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} className={inputCls} />
              }
              {otpSent && (
                <input required placeholder="Enter OTP" value={form.otp}
                  onChange={(e) => setForm((p) => ({ ...p, otp: e.target.value }))} className={inputCls} />
              )}
              {otpSent && tab === "forgot" && (
                <input required type="password" placeholder="New password" value={form.newPassword}
                  onChange={(e) => setForm((p) => ({ ...p, newPassword: e.target.value }))} className={inputCls} />
              )}
              {devOtp && (
                <p className="rounded-2xl bg-[#f5eadc] px-4 py-3 text-xs text-[#6f4828]">
                  Dev OTP: <span className="font-bold">{devOtp}</span>
                </p>
              )}
            </>
          )}

          {(isAdmin || tab === "login" || tab === "register") && (
            <>
              <input required type="email" placeholder="Email address" value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} className={inputCls} />
              <input required type="password" placeholder="Password" value={form.password}
                onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} className={inputCls} />
            </>
          )}
        </div>

        {/* Submit */}
        <div className="mt-5 grid gap-2">
          <button type="submit" disabled={loading}
            className="w-full rounded-2xl bg-[#20120c] py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white transition active:scale-98 disabled:opacity-50">
            {loading ? "Please wait…"
              : isAdmin ? "Login as admin"
                : tab === "register" ? "Create account"
                  : tab === "otp" ? (otpSent ? "Verify & login" : "Send OTP")
                    : tab === "forgot" ? (otpSent ? "Reset password" : "Send reset OTP")
                      : "Login"}
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => { setLocalMode(isAdmin ? "user" : "admin"); setTab("login"); setOtpSent(false); setDevOtp(""); }}
            className="text-xs font-semibold text-[#9b6738] transition active:scale-95"
          >
            {isAdmin ? "Login as Customer instead" : "Login as Admin instead"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AuthModal;
