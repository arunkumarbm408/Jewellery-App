import { Gem, Instagram, MapPin, MessageCircleMore, Phone } from "lucide-react";

const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || "").replace(/\D/g, "");

const Footer = () => {
  return (
    <footer className="border-t border-[#e9dcc9] bg-[#fffaf5] px-4 py-8">
      {/* Brand */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-9 w-9 overflow-hidden items-center justify-center rounded-full bg-[#20120c]">
          <img src="https://pbs.twimg.com/media/E_eRqNCVQAMLGVt.jpg" alt="Logo" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9b6738]">Neelakanteshwar Jewellery</p>
          <p className="text-sm font-bold text-[#20120c]">Premium Gallery</p>
        </div>
      </div>

      {/* Contact */}
      <div className="mb-5 space-y-2.5 text-sm text-stone-600">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9b6738]">Contact</p>
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b5834a]" />
          Near Shwethappa building,devanga mata,pattara oni, Maski, Karnataka 584124
        </p>
        <p className="flex items-center gap-2">
          <Phone className="h-4 w-4 shrink-0 text-[#b5834a]" />
          +91 {WHATSAPP_NUMBER || "Add number in .env"}
        </p>
        <p className="flex items-center gap-2">
          <MessageCircleMore className="h-4 w-4 shrink-0 text-[#b5834a]" />
          WhatsApp enquiries available
        </p>
        <p className="flex items-center gap-2">
          <Instagram className="h-4 w-4 shrink-0 text-[#b5834a]" />
          Instagram showcase coming soon
        </p>
      </div>

      {/* Copyright */}
      <p className="text-center text-[10px] text-stone-400">
        © {new Date().getFullYear()} Neelakanteshwar Jewellery · All rights reserved
      </p>
    </footer>
  );
};

export default Footer;
