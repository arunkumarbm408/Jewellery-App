import { Heart, MessageCircleMore } from "lucide-react";

const JewelleryCard = ({ item, isLiked, onLike, onShare, whatsappReady }) => {
  return (
    <article className="product-card">
      {/* ── Image ── */}
      <div className="relative overflow-hidden">
        <img
          src={item.imageUrl}
          alt={item.name}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f140f]/80 via-[#1f140f]/10 to-transparent" />

        {/* Category chip */}
        <span className="absolute left-2 top-2 max-w-[65%] truncate rounded-full bg-white/90 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#6f4828] backdrop-blur-sm">
          {item.category}
        </span>

        {/* Like button */}
        <button
          onClick={() => onLike(item._id)}
          className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-transform active:scale-90 ${isLiked ? "bg-rose-500 text-white" : "bg-white/90 text-stone-600"
            }`}
          aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
          style={{ touchAction: "manipulation" }}
        >
          <Heart className="h-3.5 w-3.5" fill={isLiked ? "currentColor" : "none"} />
        </button>

        {/* Item name overlay */}
        <p className="absolute inset-x-0 bottom-0 truncate pl-3 pr-12 pb-2 font-display text-lg leading-snug text-white">
          {item.name}
        </p>

        {/* Share button overlay (bottom-right) */}
        <button
          onClick={() => onShare(item)}
          disabled={!whatsappReady}
          className="absolute right-2 bottom-2 flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform active:scale-90 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Share on WhatsApp"
          style={{ touchAction: "manipulation" }}
        >
          <MessageCircleMore className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
};

export default JewelleryCard;
