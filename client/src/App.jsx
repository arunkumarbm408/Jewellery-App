import { useEffect, useMemo, useState } from "react";
import { Crown } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BottomNav from "./components/BottomNav";
import CategoryTabs from "./components/CategoryTabs";
import JewelleryCard from "./components/JewelleryCard";
import AuthModal from "./components/AuthModal";
import AdminPanel from "./components/AdminPanel";
import { jewelleryApi, wishlistApi } from "./services/api";
import { createSessionId } from "./services/utils";

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export default function App() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [adminToken, setAdminToken] = useState(null);
  const [authModalConfig, setAuthModalConfig] = useState({ open: false, mode: "user" });
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const sessionId = useMemo(() => createSessionId(), []);
  const likedItemIds = useMemo(() => new Set(wishlist.map((entry) => entry._id)), [wishlist]);

  useEffect(() => {
    const savedUser = localStorage.getItem("nj_user");
    const savedAdmin = localStorage.getItem("nj_admin_token");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedAdmin) setAdminToken(savedAdmin);
    fetchJewellery();
    fetchWishlist();
  }, [sessionId]);

  const fetchJewellery = async () => {
    try {
      const [itemRes, categoryRes] = await Promise.all([
        jewelleryApi.getAll(),
        jewelleryApi.getCategories()
      ]);
      setItems(itemRes.data || []);
      setCategories(["All", ...(categoryRes.data.categories || [])]);
    } catch (_err) {
      console.error("Failed to fetch jewellery");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchWishlist = async () => {
    try {
      const res = await wishlistApi.get(sessionId);
      setWishlist(res.data || []);
    } catch (_err) {
      console.error("Failed to fetch wishlist");
    }
  };

  const handleToggleLike = async (itemId) => {
    try {
      if (likedItemIds.has(itemId)) {
        await wishlistApi.remove({ sessionId, jewelleryId: itemId });
      } else {
        await wishlistApi.add({ sessionId, jewelleryId: itemId });
      }
      await fetchWishlist();
    } catch (_err) {
      alert("Failed to update wishlist");
    }
  };

  const openWhatsApp = (item) => {
    if (!WHATSAPP_NUMBER) { alert("Please add your WhatsApp number in client/.env"); return; }
    const message = `Hello Neelakanteshwar Jewellery,%0A%0AI would like details for:%0A${item.name}%0ACategory: ${item.category}%0AImage: ${item.imageUrl}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const shareFullWishlist = () => {
    if (!WHATSAPP_NUMBER || wishlist.length === 0) return;
    const itemNames = wishlist.map((item, i) => `${i + 1}. ${item.name}`).join("%0A");
    const message = `Hello Neelakanteshwar Jewellery,%0A%0AI am interested in these designs:%0A${itemNames}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
  };

  const handleUserAuth = (userData) => {
    setUser(userData);
    localStorage.setItem("nj_user", JSON.stringify(userData));
  };

  const handleAdminAuth = (data) => {
    setAdminToken(data.token);
    localStorage.setItem("nj_admin_token", data.token);
    setAdminPanelOpen(true);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("nj_user");
  };

  const logoutAdmin = () => {
    setAdminToken(null);
    localStorage.removeItem("nj_admin_token");
    setAdminPanelOpen(false);
  };

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div className="app-shell min-h-screen">
      {/* ── Ambient background blobs ── */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[5%] top-[-4rem] h-[16rem] w-[16rem] rounded-full bg-[#e8c9a6]/30 blur-3xl" />
        <div className="absolute right-[-3rem] top-[6rem] h-[14rem] w-[14rem] rounded-full bg-[#f0dfcb]/50 blur-3xl" />
      </div>

      {/* ── Top app bar ── */}
      <Header
        user={user}
        adminToken={adminToken}
        wishlistCount={wishlist.length}
        onOpenAuth={(mode) => setAuthModalConfig({ open: true, mode })}
        onOpenAdminPanel={() => setAdminPanelOpen(true)}
        onLogout={logoutUser}
        onAdminLogout={logoutAdmin}
        onShareWishlist={shareFullWishlist}
        whatsappReady={Boolean(WHATSAPP_NUMBER)}
      />

      {/* ── Main content ── */}
      <main className="px-3 py-4">

        {/* ─── Admin panel ─── */}
        {adminToken && adminPanelOpen ? (
          <section>
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#996537]">Admin Space</p>
                <h2 className="font-display text-3xl text-[#20120c]">Manage Gallery</h2>
              </div>
              <button
                onClick={() => setAdminPanelOpen(false)}
                className="rounded-full bg-[#20120c] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white"
              >
                Close
              </button>
            </div>
            <AdminPanel
              categories={categories.filter((c) => c !== "All")}
              items={items}
              adminToken={adminToken}
              onRefresh={fetchJewellery}
            />
          </section>

        ) : (
          <>
            {/* ─── Hero banner ─── */}
            <section className="hero-banner mb-4 p-5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/80">
                <Crown className="h-3 w-3" /> Fine Jewellery Showcase
              </div>
              <h2 className="mt-3 font-display text-[2rem] leading-tight text-white">
                Elegant collections,<br />crafted with care.
              </h2>
              <p className="mt-2 text-sm leading-5 text-white/75">
                Browse, shortlist favourites, and enquire via WhatsApp instantly.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white">
                {items.length} designs available
              </div>
            </section>

            {/* ─── Category chips ─── */}
            <section className="mb-4 rounded-[20px] border border-[#ecdcc8] bg-white/85 shadow-[0_8px_32px_rgba(73,42,20,0.06)]" style={{ overflowX: 'visible' }}>
              <p className="px-4 pt-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#996537]">Collections</p>
              <div className="pb-3">
                <CategoryTabs
                  categories={categories}
                  selectedCategory={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              </div>
            </section>

            {/* ─── Product grid ─── */}
            <section>
              {isLoading ? (
                <div className="grid grid-cols-2 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="skeleton aspect-[3/4]" />
                  ))}
                </div>
              ) : filteredItems.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {filteredItems.map((item) => (
                    <JewelleryCard
                      key={item._id}
                      item={item}
                      isLiked={likedItemIds.has(item._id)}
                      onLike={handleToggleLike}
                      onShare={openWhatsApp}
                      whatsappReady={Boolean(WHATSAPP_NUMBER)}
                    />
                  ))}
                </div>
              ) : (
                <div className="section-card px-5 py-12 text-center">
                  <h3 className="font-display text-2xl text-[#20120c]">No pieces yet</h3>
                  <p className="mt-2 text-sm text-stone-500">Try another category or add designs from the admin panel.</p>
                </div>
              )}
            </section>
          </>
        )}

        <div className="mt-8">
          <Footer />
        </div>
      </main>

      {/* ── Fixed bottom nav ── */}
      <BottomNav
        activeTab={activeTab}
        wishlistCount={wishlist.length}
        whatsappReady={Boolean(WHATSAPP_NUMBER)}
        user={user}
        onHome={() => { setActiveTab("home"); setAdminPanelOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        onWishlist={() => { setActiveTab("wishlist"); }}
        onWhatsApp={shareFullWishlist}
        onAccount={() => { setActiveTab("account"); setAuthModalConfig({ open: true, mode: "user" }); }}
        onLogout={logoutUser}
      />

      {/* ── Auth Modal (bottom sheet) ── */}
      <AuthModal
        open={authModalConfig.open}
        mode={authModalConfig.mode}
        onClose={() => setAuthModalConfig({ ...authModalConfig, open: false })}
        onUserAuth={handleUserAuth}
        onAdminAuth={handleAdminAuth}
      />
    </div>
  );
}
