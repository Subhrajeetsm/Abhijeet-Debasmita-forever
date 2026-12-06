
import { useState } from "react";
import { Menu, X, CalendarPlus } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Countdown", href: "#countdown" },
    { name: "Gallery", href: "#gallery" },
    { name: "Location", href: "#location" },
  ];

  // Google Calendar event details
  const calendarUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    "&text=" +
    encodeURIComponent("Abhijeet & Debasmita - Ring Ceremony") +
    "&dates=20261213/20261214" +
    "&location=" +
    encodeURIComponent("Bhubaneswar, Odisha, India") +
    "&details=" +
    encodeURIComponent(
      "Join us to celebrate the ring ceremony of Abhijeet Jena & Debasmita Behera."
    );

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#390b19]/95 backdrop-blur-lg border-b border-[#d8b56a]/50 shadow-lg">

      {/* Navbar Container */}
      <div className="w-full max-w-none mx-auto px-3 min-[380px]:px-5 sm:px-8 md:px-10 lg:px-12 h-[68px] sm:h-[76px] flex items-center justify-between gap-2">

        {/* Logo / Couple Branding */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2 sm:gap-3 group"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border border-[#d8b56a] flex items-center justify-center text-[#f5dfac] font-serif text-sm group-hover:bg-[#d8b56a] group-hover:text-[#390b19] transition-all duration-300">
            A&D
          </div>

          <div className="flex flex-col">
            <span className="text-[#f5dfac] font-serif italic text-[15px] min-[380px]:text-base sm:text-xl tracking-wide leading-tight whitespace-nowrap">
              Abhijeet & Debasmita
            </span>

            <span className="text-[#d8b56a] text-[7px] min-[380px]:text-[8px] sm:text-[9px] tracking-[2px] sm:tracking-[3px] mt-1">
              13 DECEMBER 2026
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-5 lg:gap-9">

          {/* Add to Calendar - First */}
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#d8b56a] text-[#f5dfac] px-3 lg:px-4 py-2.5 text-[10px] lg:text-xs tracking-wider hover:bg-[#d8b56a] hover:text-[#390b19] transition-all duration-300 whitespace-nowrap"
          >
            <CalendarPlus size={15} />
            Save the Date
          </a>

          {/* Navigation Links */}
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-[#f5dfac] font-serif text-sm lg:text-base tracking-wide hover:text-[#e6c477] transition-colors duration-300 group py-2 whitespace-nowrap"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 w-0 h-px bg-[#d8b56a] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden shrink-0 text-[#f5dfac] p-2.5 min-w-11 min-h-11 flex items-center justify-center border border-[#d8b56a]/50 rounded-md hover:bg-[#d8b56a]/10 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center gap-5 px-4 py-6 border-t border-[#d8b56a]/30 bg-[#390b19]">

          {/* Add to Calendar - First */}
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center gap-2 border border-[#d8b56a] text-[#f5dfac] px-6 py-3 text-xs tracking-widest hover:bg-[#d8b56a] hover:text-[#390b19] transition-all duration-300"
          >
            <CalendarPlus size={16} />
            Save the Date
          </a>

          {/* Mobile Navigation Links */}
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="w-full text-center text-[#f5dfac] font-serif text-base tracking-wider hover:text-[#e6c477] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}

          <p className="text-[#d8b56a] text-[9px] tracking-[3px] mt-2">
            ABHIJEET & DEBASMITA
          </p>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;