
import { useEffect, useState } from "react";
import { Sparkles, Heart } from "lucide-react";

function getTimeLeft() {
  const target = new Date(2026, 11, 13, 0, 0, 0).getTime();
  const difference = target - Date.now();

  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

function OpeningInvitation({ onOpen }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!opening) return;

    const timer = setTimeout(() => {
      onOpen();
    }, 900);

    return () => clearTimeout(timer);
  }, [opening, onOpen]);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
  };

  const countdown = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <main
      className={`opening-screen relative min-h-screen w-full flex items-center justify-center px-4 py-8 md:py-12 bg-[#21050e] overflow-hidden ${
        opening ? "opening-exit" : ""
      }`}
    >
      {/* BACKGROUND DECORATIONS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full border border-[#d8b56a]/20 animate-[spin_35s_linear_infinite]" />

        <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full border border-[#d8b56a]/20 animate-[spin_40s_linear_infinite_reverse]" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[800px] max-h-[800px] rounded-full border border-[#d8b56a]/10" />

        <Sparkles className="absolute top-[12%] left-[12%] text-[#d8b56a]/40 animate-pulse" size={20} />
        <Sparkles className="absolute top-[25%] right-[12%] text-[#d8b56a]/50 animate-pulse" size={16} />
        <Sparkles className="absolute bottom-[18%] left-[15%] text-[#d8b56a]/40 animate-pulse" size={18} />
        <Sparkles className="absolute bottom-[12%] right-[15%] text-[#d8b56a]/40 animate-pulse" size={20} />
      </div>

      {/* INVITATION CARD */}
      <div
        className={`relative z-10 w-full max-w-2xl mx-auto p-2 md:p-3 border border-[#d8b56a]/70 bg-[#390b19] shadow-[0_20px_80px_rgba(0,0,0,0.55)] transition-all duration-900 ${
          opening
            ? "scale-95 opacity-0 -translate-y-5"
            : "scale-100 opacity-100 translate-y-0 animate-[fadeIn_1s_ease-out_both]"
        }`}
      >
        <div className="relative w-full border border-[#d8b56a]/50 px-5 py-9 sm:px-10 md:px-16 md:py-12 text-center">

          {/* CORNER DECORATIONS */}
          <span className="absolute top-3 left-3 text-[#d8b56a] text-2xl">❀</span>
          <span className="absolute top-3 right-3 text-[#d8b56a] text-2xl">❀</span>
          <span className="absolute bottom-3 left-3 text-[#d8b56a] text-2xl">❀</span>
          <span className="absolute bottom-3 right-3 text-[#d8b56a] text-2xl">❀</span>

          {/* TOP ORNAMENT */}
          <div className="flex justify-center items-center gap-4 mb-6 animate-pulse">
            <span className="w-12 h-px bg-[#d8b56a]" />
            <Sparkles className="text-[#e6c477]" size={24} />
            <span className="w-12 h-px bg-[#d8b56a]" />
          </div>

          {/* FAMILY BLESSINGS */}
          <p className="text-[#e6c477] tracking-[3px] md:tracking-[5px] text-[10px] sm:text-xs font-semibold invitation-body animate-[fadeIn_1s_ease-out_both]">
            WITH THE BLESSINGS OF OUR FAMILIES
          </p>

          {/* LORD GANESHA */}
          <div className="flex justify-center items-center my-5 animate-[fadeIn_1.5s_ease-out_both]">
            <img
              src="/ganesha.png"
              alt="Lord Ganesha"
              className="block w-24 h-24 md:w-32 md:h-32 object-contain mx-auto drop-shadow-[0_0_15px_rgba(216,181,106,0.35)] hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* MAIN HEADING */}
          <p className="text-[#d8b56a] tracking-[4px] md:tracking-[5px] text-[10px] sm:text-xs mb-3 invitation-body">
            YOU ARE CORDIALLY INVITED TO
          </p>

          <h1 className="text-[#f5dfac] text-5xl sm:text-6xl md:text-7xl font-medium italic leading-[0.95] invitation-display animate-[fadeIn_1.2s_ease-out_both]">
            Wedding
            <br />
            Celebration
          </h1>

          {/* GOLD DIVIDER */}
          <div className="flex justify-center items-center gap-3 my-6">
            <span className="w-12 h-px bg-[#d8b56a]" />
            <span className="text-[#e6c477] text-xl">✦</span>
            <span className="w-12 h-px bg-[#d8b56a]" />
          </div>

          {/* DESCRIPTION */}
          <p className="max-w-md mx-auto text-[#e9d8bc] text-sm md:text-base leading-7 invitation-body">
            Together with our families, we invite you to celebrate
            a beautiful beginning filled with love and happiness.
          </p>

          {/* COUPLE NAMES */}
          <div className="flex flex-col items-center justify-center gap-2 my-8">
            <h2 className="text-[#f5dfac] text-3xl sm:text-4xl md:text-5xl font-medium italic invitation-display animate-[fadeIn_1.2s_ease-out_both]">
              Abhijeet
            </h2>

            <Heart
              className="text-[#d8b56a] my-1 animate-pulse"
              size={24}
              strokeWidth={1.5}
            />

            <h2 className="text-[#f5dfac] text-3xl sm:text-4xl md:text-5xl font-medium italic invitation-display animate-[fadeIn_1.5s_ease-out_both]">
              Debasmita
            </h2>
          </div>

          {/* DATE */}
          <div className="flex flex-col items-center justify-center mb-7">
            <p className="text-[#e6c477] tracking-[4px] text-[10px] md:text-xs mb-2 invitation-body">
              SAVE THE DATE
            </p>

            <p className="text-[#f5dfac] text-xl md:text-2xl tracking-widest invitation-display">
              13 · 12 · 2026
            </p>

            <p className="text-[#e6c477] text-[10px] md:text-xs tracking-[3px] mt-2 invitation-body">
              BHUBANESWAR, ODISHA
            </p>
          </div>

          {/* COUNTDOWN */}
          <div className="w-full max-w-sm sm:max-w-md mx-auto grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-7 sm:mb-8">
            {countdown.map((item) => (
              <div
                key={item.label}
                className="min-w-0 min-h-[76px] sm:min-h-[88px] flex flex-col items-center justify-center border border-[#d8b56a]/70 bg-[#270710]/70 rounded-md py-3 px-1 hover:bg-[#5a172c] transition-colors duration-300"
              >
                <div
                  key={item.value}
                  className="text-2xl sm:text-2xl md:text-3xl tabular-nums invitation-display animate-[fadeIn_0.3s_ease-out_both]"
                >
                  {String(item.value).padStart(2, "0")}
                </div>

                <div className="text-[#d8b56a] text-[8px] sm:text-[9px] tracking-wider mt-2 invitation-body">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* OPEN INVITATION BUTTON */}
          <button
            type="button"
            className="open-invitation-btn mx-auto hover:scale-105 active:scale-95 transition-transform duration-300"
            onClick={handleOpen}
            disabled={opening}
          >
            <Sparkles size={17} />
            {opening ? "OPENING..." : "OPEN INVITATION"}
          </button>

          {/* MORE DETAILS */}
          <p className="text-[#d8b56a] text-[9px] md:text-[10px] tracking-[2px] mt-6 invitation-body">
            CLICK HERE FOR MORE DETAILS
          </p>

          {/* BOTTOM MESSAGE */}
          <div className="flex justify-center items-center gap-3 mt-4">
            <span className="w-8 h-px bg-[#d8b56a]/70" />
            <p className="text-[#e6c477] text-[10px] tracking-[3px] invitation-body">
              WITH LOVE & BLESSINGS
            </p>
            <span className="w-8 h-px bg-[#d8b56a]/70" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default OpeningInvitation;