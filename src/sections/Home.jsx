
import {
  Heart,
  MapPin,
  CalendarDays,
  Sparkles,
} from "lucide-react";

import Countdown from "./Countdown";
import Gallery from "./Gallery";
import Location from "./Location";
import Footer from "./Footer";
import Navbar from "../components/Navbar";
import GoldDivider from "../components/GoldDivider";
import AddToCalendar from "../components/AddToCalendar";
import ScrollReveal from "../components/ScrollReveal";

function Home() {
  return (
    <main className="w-full min-h-screen bg-[#fff8ed] overflow-x-clip">

      {/* NAVBAR */}
      <Navbar />

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section
        id="home"
        className="relative isolate w-full min-h-[calc(100vh-76px)] min-h-[calc(100svh-76px)] flex items-center justify-center text-center px-5 py-16 md:py-24 bg-gradient-to-b from-[#4b1023] via-[#390b19] to-[#270710] scroll-mt-20 overflow-hidden"
      >
        {/* Background Decorations */}
        <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full border border-[#d8b56a]/15" />

          <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full border border-[#d8b56a]/15" />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[850px] max-h-[850px] rounded-full border border-[#d8b56a]/10" />
        </div>

        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center text-center">

          {/* Top Ornament */}
          <div className="flex justify-center items-center gap-4 mb-6">
            <span className="w-12 h-px bg-[#d8b56a]" />
            <Sparkles className="text-[#e6c477]" size={23} />
            <span className="w-12 h-px bg-[#d8b56a]" />
          </div>

          {/* Subtitle */}
          <p className="w-full text-center text-[#e6c477] tracking-[4px] md:tracking-[6px] text-[10px] sm:text-xs md:text-sm font-medium invitation-body">
            A BEAUTIFUL BEGINNING
          </p>

          {/* Lord Ganesha */}
          <div className="flex justify-center items-center my-7">
            <img
              src="/ganesha.png"
              alt="Lord Ganesha"
              className="w-28 h-32 sm:w-32 sm:h-36 md:w-36 md:h-40 object-contain drop-shadow-[0_0_18px_rgba(216,181,106,0.25)]"
            />
          </div>

          {/* Groom Name */}
          <h1 className="w-full text-center text-5xl sm:text-6xl md:text-8xl text-[#f5dfac] italic font-medium leading-[0.95] invitation-display">
            Abhijeet
          </h1>

          {/* Heart Divider */}
          <div className="flex justify-center items-center gap-4 my-3">
            <span className="w-10 h-px bg-[#d8b56a]/70" />

            <Heart
              className="text-[#e6c477]"
              size={23}
              strokeWidth={1.5}
            />

            <span className="w-10 h-px bg-[#d8b56a]/70" />
          </div>

          {/* Bride Name */}
          <h1 className="w-full text-center text-5xl sm:text-6xl md:text-8xl text-[#f5dfac] italic font-medium leading-[0.95] invitation-display">
            Debasmita
          </h1>

          {/* Decorative Divider */}
          <div className="flex justify-center items-center gap-3 my-7">
            <span className="w-14 h-px bg-[#d8b56a]" />
            <span className="text-[#e6c477] text-xl">✦</span>
            <span className="w-14 h-px bg-[#d8b56a]" />
          </div>

          {/* Invitation Text */}
          <p className="w-full text-center text-[#f5dfac] text-[10px] sm:text-xs md:text-sm tracking-[3px] md:tracking-[5px] invitation-body">
            INVITE YOU TO CELEBRATE
          </p>

          <p className="w-full text-center text-[#e6c477] text-2xl sm:text-3xl md:text-4xl italic mt-3 invitation-display">
            Their Ring Ceremony
          </p>

          {/* Date and Location */}
          <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-5 sm:gap-10 mt-8 text-[#f5dfac] text-xs sm:text-sm md:text-base invitation-body">

            <div className="flex items-center justify-center gap-3">
              <CalendarDays
                className="text-[#e6c477] shrink-0"
                size={19}
              />
              <span>13 December 2026</span>
            </div>

            <span className="hidden sm:block w-px h-6 bg-[#d8b56a]/60" />

            <div className="flex items-center justify-center gap-3">
              <MapPin
                className="text-[#e6c477] shrink-0"
                size={19}
              />
              <span>Bhubaneswar, Odisha</span>
            </div>
          </div>

          {/* Explore Button */}
          <a
            href="#countdown"
            className="inline-flex items-center justify-center gap-3 mt-10 px-8 py-4 border border-[#d8b56a] bg-[#d8b56a] text-[#390b19] font-semibold tracking-[2px] text-[10px] sm:text-xs invitation-body hover:bg-transparent hover:text-[#f5dfac] transition-all duration-300 shadow-lg"
          >
            EXPLORE INVITATION
            <span className="text-lg">↓</span>
          </a>

          {/* Bottom Message */}
          <div className="flex justify-center items-center gap-3 mt-9">
            <span className="w-8 h-px bg-[#d8b56a]/70" />

            <p className="text-[#e6c477] text-[9px] sm:text-[10px] tracking-[3px] invitation-body">
              WITH LOVE & BLESSINGS
            </p>

            <span className="w-8 h-px bg-[#d8b56a]/70" />
          </div>

        </div>
      </section>

      {/* =========================================
          INVITATION MESSAGE
      ========================================= */}

      <ScrollReveal>
        <section className="w-full flex flex-col justify-center items-center py-16 md:py-24 px-5 text-center bg-[#fff8ed]">

          <p className="w-full text-center text-[#a47b32] tracking-[4px] text-[10px] md:text-xs mb-5 invitation-body">
            WITH LOVE & BLESSINGS
          </p>

          <Heart
            className="text-[#a47b32] mb-5"
            size={36}
            strokeWidth={1.5}
          />

          <h2 className="w-full text-center text-4xl md:text-6xl text-[#6d263b] italic font-medium mb-6 invitation-display">
            A Celebration of Love
          </h2>

          <p className="w-full max-w-2xl mx-auto text-center text-[#725b51] leading-7 md:leading-8 text-sm md:text-base invitation-body">
            Two hearts, two families, and one beautiful journey.
            With immense joy and happiness, we invite you to join
            us as Abhijeet and Debasmita begin a new chapter
            together. Your presence and blessings will make
            this celebration even more special.
          </p>

          <p className="w-full text-center text-[#a47b32] mt-6 italic text-sm md:text-base invitation-display">
            We look forward to celebrating with you!
          </p>

        </section>
      </ScrollReveal>

      <GoldDivider />

      {/* =========================================
          COUNTDOWN
      ========================================= */}

      <ScrollReveal delay={100}>
        <div
          id="countdown"
          className="w-full scroll-mt-20"
        >
          <Countdown />
        </div>
      </ScrollReveal>

      <GoldDivider />

      {/* =========================================
          GALLERY
      ========================================= */}

      <ScrollReveal delay={100}>
        <div className="w-full">
          <Gallery />
        </div>
      </ScrollReveal>

      <GoldDivider />

      {/* =========================================
          LOCATION
      ========================================= */}

      <ScrollReveal delay={100}>
        <div className="w-full">
          <Location />
        </div>
      </ScrollReveal>

      {/* =========================================
          GOOGLE CALENDAR
      ========================================= */}

      <ScrollReveal delay={100}>
        <div className="w-full">
          <AddToCalendar />
        </div>
      </ScrollReveal>

      {/* =========================================
          FOOTER
      ========================================= */}

      <Footer />

    </main>
  );
}

export default Home;