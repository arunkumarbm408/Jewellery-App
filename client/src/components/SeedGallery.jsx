import { useState } from "react";
import { Sparkles, Check, Loader2 } from "lucide-react";
import { jewelleryApi } from "../services/api";

/**
 * Curated free-to-use jewellery images from Unsplash per category.
 * Each entry: { name, imageUrl }
 */
const SEED_DATA = {
    "Gold Rings": [
        { name: "Classic Gold Band", imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80" },
        { name: "Diamond Solitaire Ring", imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80" },
        { name: "Twisted Gold Ring", imageUrl: "https://images.unsplash.com/photo-1573408301185-9519f94ae2a4?w=600&q=80" },
    ],
    "Chains": [
        { name: "Delicate Gold Chain", imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80" },
        { name: "Bold Link Chain", imageUrl: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=600&q=80" },
        { name: "Rope Gold Chain", imageUrl: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80" },
    ],
    "Necklaces": [
        { name: "Layered Pendant Set", imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80" },
        { name: "Temple Gold Necklace", imageUrl: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&q=80" },
        { name: "Choker Necklace", imageUrl: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80" },
    ],
    "Earrings": [
        { name: "Gold Hoop Earrings", imageUrl: "https://images.unsplash.com/photo-1635767798638-3665a0a107fc?w=600&q=80" },
        { name: "Pearl Drop Earrings", imageUrl: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600&q=80" },
        { name: "Jhumka Earrings", imageUrl: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&q=80" },
    ],
    "Bangles": [
        { name: "Gold Bangle Set", imageUrl: "https://images.unsplash.com/photo-1573408301185-9519f94ae2a4?w=600&q=80" },
        { name: "Kada Bangle", imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80" },
        { name: "Stone-studded Bangles", imageUrl: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80" },
    ],
    "Bridal Jewellery": [
        { name: "Bridal Necklace Set", imageUrl: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=600&q=80" },
        { name: "Maang Tikka & Earrings", imageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80" },
        { name: "Bridal Bangles Set", imageUrl: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80" },
    ],
    "Custom Designs": [
        { name: "Name Locket Pendant", imageUrl: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80" },
        { name: "Couple Rings", imageUrl: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=600&q=80" },
        { name: "Initial Charm Bracelet", imageUrl: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80" },
    ],
};

const SeedGallery = ({ categories, adminToken, onRefresh, onDone }) => {
    const [seeding, setSeeding] = useState(false);
    const [done, setDone] = useState(false);
    const [progress, setProgress] = useState({ current: 0, total: 0 });

    const handleSeed = async () => {
        setSeeding(true);
        const allItems = categories.flatMap((cat) =>
            (SEED_DATA[cat] || []).map((item) => ({ ...item, category: cat }))
        );
        setProgress({ current: 0, total: allItems.length });

        for (let i = 0; i < allItems.length; i++) {
            const item = allItems[i];
            try {
                const payload = new FormData();
                payload.append("category", item.category);
                payload.append("name", item.name);
                payload.append("imageUrl", item.imageUrl);
                await jewelleryApi.create(payload, adminToken);
            } catch (_) { /* skip on error */ }
            setProgress({ current: i + 1, total: allItems.length });
        }

        await onRefresh();
        setDone(true);
        setSeeding(false);
        setTimeout(() => onDone(), 1500);
    };

    return (
        <div className="section-card p-5 text-center">
            <div className="flex justify-center mb-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f5eadc]">
                    <Sparkles className="h-7 w-7 text-[#996537]" />
                </div>
            </div>
            <h3 className="font-display text-2xl text-[#20120c]">Seed Sample Gallery</h3>
            <p className="mt-2 text-sm text-stone-500 leading-5">
                Instantly populate all {categories.length} categories with curated sample jewellery images.
            </p>

            {seeding && (
                <div className="mt-4">
                    <div className="mb-1.5 text-xs font-semibold text-[#996537]">
                        Adding {progress.current} / {progress.total} items…
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#f0e5d8]">
                        <div
                            className="h-2 rounded-full bg-[#b5834a] transition-all duration-300"
                            style={{ width: `${(progress.current / progress.total) * 100}%` }}
                        />
                    </div>
                </div>
            )}

            {done ? (
                <div className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-green-600">
                    <Check className="h-5 w-5" /> Gallery seeded successfully!
                </div>
            ) : (
                <button
                    onClick={handleSeed}
                    disabled={seeding}
                    className="mt-5 w-full rounded-2xl bg-[#20120c] py-3.5 text-sm font-semibold uppercase tracking-[0.22em] text-white disabled:opacity-50 flex items-center justify-center gap-2"
                >
                    {seeding ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Seeding…</>
                    ) : (
                        <><Sparkles className="h-4 w-4" /> Add Sample Images</>
                    )}
                </button>
            )}

            {!seeding && !done && (
                <button onClick={onDone} className="mt-2 w-full rounded-2xl border border-[#eadcc8] bg-white py-3 text-xs font-semibold text-stone-500">
                    Skip
                </button>
            )}
        </div>
    );
};

export default SeedGallery;
