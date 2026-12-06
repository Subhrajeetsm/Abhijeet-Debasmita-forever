
import { Heart, Sparkles } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-[#270710] text-center px-5 py-12 md:py-14 border-t border-[#d8b56a]/40">
      <Sparkles
        className="mx-auto text-[#d8b56a] mb-5"
        size={25}
        strokeWidth={1.5}
      />

      <p className="text-[#d8b56a] text-xs tracking-[3px] md:tracking-[4px] mb-5">
        A NEW CHAPTER BEGINS
      </p>

      <h2 className="text-3xl sm:text-4xl md:text-5xl text-[#f5dfac] italic font-serif">
        Abhijeet & Debasmita
      </h2>

      <p className="text-[#e9d8bc] text-sm mt-5 leading-6">
        13 December 2026 · Bhubaneswar, Odisha
      </p>

      {/* Decorative Gold Divider */}
      <div className="w-full flex justify-center items-center py-3 md:py-4">
        <div className="w-[min(85%,360px)] flex items-center gap-4">
          <span className="flex-1 h-px bg-[#d8b56a]" />
          <span className="text-[#d8b56a] text-xl leading-none">✦</span>
          <span className="flex-1 h-px bg-[#d8b56a]" />
        </div>
      </div>

      <p className="text-[#e9d8bc] text-sm flex items-center justify-center flex-wrap">
        Made with
        <Heart
          className="mx-2 text-[#d8b56a] fill-[#d8b56a]"
          size={14}
        />
        and blessings
      </p>

      <p className="text-[#d8b56a] text-xs tracking-[2px] md:tracking-widest mt-5">
        © 2026 ABHIJEET & DEBASMITA
      </p>
    </footer>
  );
}

export default Footer;