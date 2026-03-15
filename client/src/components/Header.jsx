import { Gem, Heart, LogOut, ShieldCheck } from "lucide-react";

const Header = ({
  user,
  adminToken,
  wishlistCount,
  onOpenAuth,
  onOpenAdminPanel,
  onLogout,
  onAdminLogout
}) => {
  return (
    <header className="top-app-bar">
      {/* ── Brand mark ── */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex h-8 w-8 overflow-hidden items-center justify-center rounded-full bg-[#20120c]">
          <img src="https://pbs.twimg.com/media/E_eRqNCVQAMLGVt.jpg" alt="Logo" className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0">
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9b6738] leading-none">
            Neelakanteshwar
          </p>
          <p className="truncate text-sm font-bold text-[#20120c] leading-tight">
            Jewellery Gallery
          </p>
        </div>
      </div>

      {/* ── Action icons ── */}
      <div className="flex items-center gap-2">
        {/* Certified badge (desktop only) */}
        <div className="hidden sm:flex items-center gap-1 rounded-full bg-[#f5eadc] px-2 py-1 text-[9px] font-semibold text-[#8f5d31]">
          <ShieldCheck className="h-3 w-3" /> Certified
        </div>

        {/* Admin controls */}
        {adminToken && (
          <>
            <button
              onClick={onOpenAdminPanel}
              className="flex h-8 items-center gap-1.5 rounded-full bg-[#20120c] px-3 text-[10px] font-semibold text-[#d4a86a]"
              title="Open Admin Panel"
            >
              <Gem className="h-3.5 w-3.5" />
              <span>Admin</span>
            </button>
            <button
              onClick={onAdminLogout}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eadcc8] bg-white text-stone-500"
              title="Admin Logout"
            >
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </>
        )}

        {/* User logout */}
        {user && (
          <button
            onClick={onLogout}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#eadcc8] bg-white text-stone-600"
            title={`Logout ${user.user?.name || ""}`}
          >
            <LogOut className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Wishlist count pill */}
        <div className="relative flex h-8 items-center gap-1 rounded-full border border-[#eadcc8] bg-white px-2.5 text-xs font-semibold text-stone-700">
          <Heart
            className="h-3.5 w-3.5 text-rose-500"
            fill={wishlistCount > 0 ? "currentColor" : "none"}
          />
          <span>{wishlistCount}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
