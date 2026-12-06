
function GoldDivider() {
  return (
    <div className="w-full flex justify-center items-center py-2 md:py-3">
      <div className="w-[min(85%,360px)] flex items-center gap-4">
        <span className="flex-1 h-px bg-[#d8b56a]" />

        <span className="text-[#d8b56a] text-xl leading-none">
          ✦
        </span>

        <span className="flex-1 h-px bg-[#d8b56a]" />
      </div>
    </div>
  );
}

export default GoldDivider;