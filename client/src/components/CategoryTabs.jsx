import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const CategoryTabs = ({ categories, selectedCategory, onSelect }) => {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const updateArrows = () => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 8);
    setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateArrows();
  }, [categories]);

  return (
    <div className="relative">
      {/* ── Scrollable chip row ── */}
      <div
        ref={scrollRef}
        onScroll={updateArrows}
        className="no-scrollbar flex gap-2 overflow-x-auto pl-1 pr-3 pb-1"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {categories.map((category) => {
          const selected = selectedCategory === category;
          return (
            <button
              key={category}
              onClick={() => onSelect(category)}
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-95 ${selected
                  ? "bg-[#20120c] text-white shadow-[0_8px_20px_rgba(32,18,12,0.20)]"
                  : "border border-[#eadcc8] bg-white/90 text-stone-700"
                }`}
              style={{ minHeight: 40, touchAction: "manipulation" }}
            >
              {category}
            </button>
          );
        })}
        <span className="shrink-0 w-2" aria-hidden="true" />
      </div>

      {/* ── Left back arrow ── */}
      {showLeft && (
        <button
          onClick={() => { scrollRef.current?.scrollBy({ left: -140, behavior: "smooth" }); }}
          aria-label="Scroll categories left"
          className="absolute left-0 top-0 flex h-full items-center pl-1"
          style={{ touchAction: "manipulation" }}
        >
          <span
            className="absolute left-0 top-0 h-full w-12 pointer-events-none"
            style={{ background: "linear-gradient(to left, transparent, rgba(255,250,245,0.95) 70%)" }}
          />
          <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#eadcc8] shadow-sm">
            <ChevronLeft className="h-4 w-4 text-[#996537]" />
          </span>
        </button>
      )}

      {/* ── Right forward arrow ── */}
      {showRight && (
        <button
          onClick={() => { scrollRef.current?.scrollBy({ left: 140, behavior: "smooth" }); }}
          aria-label="Scroll categories right"
          className="absolute right-0 top-0 flex h-full items-center pr-1"
          style={{ touchAction: "manipulation" }}
        >
          <span
            className="absolute right-0 top-0 h-full w-12 pointer-events-none"
            style={{ background: "linear-gradient(to right, transparent, rgba(255,250,245,0.95) 70%)" }}
          />
          <span className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-[#eadcc8] shadow-sm">
            <ChevronRight className="h-4 w-4 text-[#996537]" />
          </span>
        </button>
      )}
    </div>
  );
};

export default CategoryTabs;
