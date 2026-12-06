
import { ArrowUp } from "lucide-react";

function BackToTop() {
  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#171717]/90 text-[#f5f2eb] shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
    >
      <ArrowUp size={18} />
    </button>
  );
}

export default BackToTop;