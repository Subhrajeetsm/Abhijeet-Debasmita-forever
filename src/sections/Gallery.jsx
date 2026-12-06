
import { useEffect, useState } from "react";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function Gallery() {
  const photos = [
    {
      title: "A Beautiful Beginning",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    },
    {
      title: "Traditions & Celebrations",
      image:
        "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200",
    },
    {
      title: "Moments of Happiness",
      image:
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200",
    },
    {
      title: "Together Forever",
      image:
        "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1200",
    },
  ];

  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const showPrevious = () => {
    setSelectedPhoto((current) =>
      current === 0 ? photos.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setSelectedPhoto((current) =>
      current === photos.length - 1 ? 0 : current + 1
    );
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  // Keyboard navigation and background scroll control
  useEffect(() => {
    if (selectedPhoto === null) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }

      if (event.key === "ArrowLeft") {
        setSelectedPhoto((current) =>
          current === 0 ? photos.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setSelectedPhoto((current) =>
          current === photos.length - 1 ? 0 : current + 1
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="w-full bg-[#fff8ed] py-12 md:py-16 px-4 sm:px-6 text-center scroll-mt-20"
    >
      <div className="w-full max-w-[1500px] mx-auto flex flex-col items-center">

        {/* GALLERY HEADING */}
        <div className="w-full max-w-4xl mx-auto mb-9 md:mb-12 flex flex-col items-center animate-[fadeIn_1s_ease-out_both]">

          <p className="text-center text-[#a47b32] tracking-[3px] md:tracking-[5px] text-xs md:text-sm font-semibold mb-4">
            MEMORIES TO CHERISH
          </p>

          <Camera
            size={38}
            strokeWidth={1.5}
            className="text-[#a47b32] mb-4"
          />

          <h2 className="text-3xl md:text-5xl text-[#6d263b] italic font-serif mb-4">
            Our Gallery
          </h2>

          <p className="w-full max-w-xl mx-auto text-center text-[#725b51] leading-7 md:leading-8 text-sm md:text-base">
            A glimpse of beautiful moments, love, happiness
            and the beginning of a wonderful journey.
          </p>
        </div>

        {/* PHOTO GRID */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center items-stretch gap-5 md:gap-6">

          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.title}
              style={{ animationDelay: `${index * 150}ms` }}
              onClick={() => setSelectedPhoto(index)}
              aria-label={`View ${photo.title}`}
              className="w-full max-w-[380px] min-w-0 group overflow-hidden rounded-xl border-2 border-[#d8b56a] bg-[#390b19] shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-500 animate-[fadeIn_1s_ease-out_both] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a47b32]"
            >
              {/* IMAGE */}
              <div className="w-full h-64 md:h-72 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="block w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* CAPTION */}
              <div className="w-full min-h-[68px] px-3 flex items-center justify-center text-center">
                <p className="w-full text-center text-[#f5dfac] italic font-serif text-sm md:text-base">
                  {photo.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* GALLERY FOOTER */}
        <p className="w-full text-center text-[#a47b32] italic mt-9 md:mt-11 text-sm md:text-base tracking-wide">
          Every picture tells a beautiful story.
        </p>
      </div>

      {/* FULLSCREEN PHOTO LIGHTBOX */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-[100] bg-[#17050c]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-[fadeIn_200ms_ease-out_both]"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo preview"
            className="absolute top-5 right-5 z-20 w-11 h-11 flex items-center justify-center rounded-full border border-[#d8b56a]/60 text-[#f5dfac] hover:bg-[#d8b56a] hover:text-[#390b19] transition-all"
          >
            <X size={24} />
          </button>

          {/* PREVIOUS BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous photo"
            className="absolute left-2 sm:left-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#d8b56a]/60 bg-[#390b19]/70 text-[#f5dfac] flex items-center justify-center hover:bg-[#d8b56a] hover:text-[#390b19] transition-all"
          >
            <ChevronLeft size={28} />
          </button>

          {/* PHOTO CONTENT */}
          <div
            className="relative w-full max-w-5xl flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="w-full h-[65vh] sm:h-[75vh] flex items-center justify-center">
              <img
                key={selectedPhoto}
                src={photos[selectedPhoto].image}
                alt={photos[selectedPhoto].title}
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-[#d8b56a]/50 animate-[fadeIn_300ms_ease-out_both]"
              />
            </div>

            <p className="text-[#f5dfac] text-lg sm:text-2xl italic font-serif mt-5 text-center">
              {photos[selectedPhoto].title}
            </p>

            <p className="text-[#d8b56a] text-xs tracking-[3px] mt-3">
              {selectedPhoto + 1} / {photos.length}
            </p>
          </div>

          {/* NEXT BUTTON */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
            className="absolute right-2 sm:right-6 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#d8b56a]/60 bg-[#390b19]/70 text-[#f5dfac] flex items-center justify-center hover:bg-[#d8b56a] hover:text-[#390b19] transition-all"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
