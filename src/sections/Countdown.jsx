
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const TARGET_DATE = new Date(2026, 11, 13, 0, 0, 0).getTime();

function getTimeLeft() {
  const now = Date.now();
  const difference = TARGET_DATE - now;

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: false,
  };
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#390b19] via-[#4b1023] to-[#270710] px-5 py-16 md:py-24 text-center"
    >
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 md:w-64 h-px bg-gradient-to-r from-transparent via-[#d8b56a] to-transparent" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">

        {/* Top Ornament */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="w-12 md:w-20 h-px bg-[#d8b56a]" />
          <Heart
            size={23}
            className="text-[#d8b56a] animate-pulse"
            strokeWidth={1.5}
          />
          <span className="w-12 md:w-20 h-px bg-[#d8b56a]" />
        </div>

        {/* Small Heading */}
        <p className="w-full text-[#e6c477] tracking-[4px] md:tracking-[6px] text-xs md:text-sm font-semibold mb-5">
          THE COUNTDOWN BEGINS
        </p>

        {/* Main Heading */}
        <h2 className="w-full text-3xl sm:text-4xl md:text-6xl text-[#f5dfac] italic font-serif leading-tight mb-5">
          {timeLeft.completed
            ? "The Celebration Begins!"
            : "Counting Every Moment"}
        </h2>

        {/* Description */}
        <p className="max-w-xl text-[#e9d8bc] text-sm md:text-base leading-7 mb-10">
          {timeLeft.completed
            ? "Today is the day! Let the beautiful memories and celebrations begin."
            : "A beautiful celebration is getting closer. Let the moments of joy begin!"}
        </p>

        {/* Countdown Cards / Celebration Message */}
        {!timeLeft.completed ? (
          <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
            {items.map((item) => (
              <div
                key={item.label}
                className="group min-w-0 flex flex-col items-center justify-center min-h-[125px] md:min-h-[165px] px-3 py-6 rounded-xl border border-[#d8b56a]/70 bg-gradient-to-b from-[#5a172c] to-[#310916] shadow-[0_8px_25px_rgba(0,0,0,0.25)] hover:border-[#f5dfac] hover:-translate-y-2 transition-all duration-300"
              >
                <div
                  key={item.value}
                  className="text-4xl sm:text-5xl md:text-6xl font-serif text-[#f5dfac] tabular-nums leading-none animate-[fadeIn_0.4s_ease-out_both]"
                >
                  {String(item.value).padStart(2, "0")}
                </div>

                <div className="w-10 h-px bg-[#d8b56a] my-4" />

                <p className="text-[10px] md:text-xs tracking-[3px] text-[#e6c477] font-semibold">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full max-w-2xl border border-[#d8b56a] rounded-2xl bg-gradient-to-b from-[#5a172c] to-[#310916] px-6 py-12 shadow-xl">
            <Heart
              size={48}
              className="mx-auto text-[#e6c477] mb-5 animate-pulse"
              fill="currentColor"
            />
            <h3 className="text-3xl md:text-5xl font-serif italic text-[#f5dfac]">
              A Day to Remember
            </h3>
            <p className="text-[#e9d8bc] mt-4 leading-7">
              Two hearts, one beautiful beginning. Thank you for being
              part of our special celebration!
            </p>
          </div>
        )}

        {/* Ceremony Date */}
        <div className="mt-10 flex flex-col items-center">
          <div className="flex items-center gap-3 text-[#d8b56a] mb-4">
            <span className="w-8 h-px bg-[#d8b56a]" />
            <span className="text-lg">✦</span>
            <span className="w-8 h-px bg-[#d8b56a]" />
          </div>

          <p className="text-[#f5dfac] text-lg md:text-2xl font-serif italic">
            13 December 2026
          </p>

          <p className="text-[#e6c477] text-xs md:text-sm tracking-[3px] mt-3">
            Lemon Tree Premier, Bhubaneswar
          </p>
        </div>

        {/* Bottom Message */}
        <p className="text-[#e9d8bc] italic text-sm md:text-base mt-8">
          Two hearts, one beautiful beginning.
        </p>
      </div>

      {/* Decorative Bottom Border */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 md:w-64 h-px bg-gradient-to-r from-transparent via-[#d8b56a] to-transparent" />
    </section>
  );
}

export default Countdown;