
import { MapPin, Navigation } from "lucide-react";

function Location() {
  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Bhubaneswar%2COdisha";

  return (
    <section
      id="location"
      className="w-full bg-[#fff8ed] py-14 md:py-20 px-5 text-center scroll-mt-20"
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">

        <p className="w-full text-center text-[#a47b32] tracking-[3px] md:tracking-[4px] text-xs md:text-sm font-semibold mb-5">
          JOIN US FOR THE CELEBRATION
        </p>

        <MapPin
          className="text-[#a47b32] mb-3"
          size={36}
          strokeWidth={1.5}
        />

        <h2 className="w-full text-center text-3xl md:text-5xl text-[#6d263b] italic font-serif mb-3">
          Find the Venue
        </h2>

        <p className="w-full max-w-xl mx-auto text-center text-[#725b51] text-sm md:text-base leading-7 mb-6">
          We look forward to celebrating this special occasion with you.
        </p>

        <div className="inline-flex items-center justify-center gap-2 bg-[#390b19] text-[#f5dfac] rounded-full px-5 py-2 mb-7">
          <MapPin size={17} />
          <span className="text-sm tracking-wide">
            Bhubaneswar, Odisha
          </span>
        </div>

        <div className="w-full max-w-5xl mx-auto overflow-hidden rounded-xl border-2 border-[#d8b56a] shadow-lg">
          <iframe
            title="Bhubaneswar Map"
            src="https://maps.google.com/maps?q=Bhubaneswar%2COdisha&z=12&output=embed"
            className="block w-full h-[260px] sm:h-[340px] md:h-[400px]"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto inline-flex items-center justify-center gap-3 mt-7 bg-[#390b19] text-[#f5dfac] px-8 py-4 rounded-md tracking-[2px] text-xs md:text-sm font-semibold hover:bg-[#6d263b] hover:-translate-y-1 transition-all duration-300 shadow-md"
        >
          <Navigation size={18} />
          GET DIRECTIONS
        </a>

      </div>
    </section>
  );
}

export default Location;