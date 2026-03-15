import { Home, Heart, MessageCircleMore, User, LogOut } from "lucide-react";

/**
 * Fixed bottom navigation bar — 4 tabs:
 * Home | Wishlist | WhatsApp | Account
 */
const BottomNav = ({
    activeTab,
    wishlistCount,
    whatsappReady,
    user,
    onHome,
    onWishlist,
    onWhatsApp,
    onAccount,
    onLogout
}) => {
    return (
        <nav className="bottom-nav">
            {/* Home */}
            <button
                className={`bottom-nav-tab ${activeTab === "home" ? "active" : ""}`}
                onClick={onHome}
                aria-label="Home"
            >
                <div className="nav-icon">
                    <Home className="h-5 w-5" />
                </div>
                <span className="nav-label">Home</span>
            </button>

            {/* Wishlist */}
            <button
                className={`bottom-nav-tab ${activeTab === "wishlist" ? "active" : ""}`}
                onClick={onWishlist}
                aria-label="Wishlist"
            >
                {wishlistCount > 0 && (
                    <span className="nav-badge">{wishlistCount > 9 ? "9+" : wishlistCount}</span>
                )}
                <div className="nav-icon">
                    <Heart
                        className="h-5 w-5"
                        fill={wishlistCount > 0 ? "currentColor" : "none"}
                    />
                </div>
                <span className="nav-label">Wishlist</span>
            </button>

            {/* WhatsApp share */}
            <button
                className="bottom-nav-tab"
                onClick={onWhatsApp}
                disabled={!whatsappReady || wishlistCount === 0}
                aria-label="Share on WhatsApp"
                style={{ opacity: !whatsappReady || wishlistCount === 0 ? 0.45 : 1 }}
            >
                <div
                    className="nav-icon flex h-10 w-10 items-center justify-center rounded-full shadow-lg"
                    style={{ background: "#25D366", color: "#fff", marginTop: "-18px", boxShadow: "0 8px 20px rgba(37,211,102,0.35)" }}
                >
                    <MessageCircleMore className="h-5 w-5" />
                </div>
                <span className="nav-label" style={{ marginTop: "2px" }}>Share</span>
            </button>

            {/* Account */}
            <button
                className={`bottom-nav-tab ${activeTab === "account" ? "active" : ""}`}
                onClick={user ? onLogout : onAccount}
                aria-label={user ? "Logout" : "Account"}
            >
                <div className="nav-icon">
                    {user ? (
                        <LogOut className="h-5 w-5" />
                    ) : (
                        <User className="h-5 w-5" />
                    )}
                </div>
                <span className="nav-label">{user ? "Logout" : "Account"}</span>
            </button>
        </nav>
    );
};

export default BottomNav;
