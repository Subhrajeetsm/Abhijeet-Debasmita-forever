
import { CalendarDays } from "lucide-react";

function AddToCalendar() {
  const eventDetails = {
    action: "TEMPLATE",
    text: "Abhijeet & Debasmita - Ring Ceremony",
    dates: "20261213/20261214",
    details:
      "Join us to celebrate the ring ceremony of Abhijeet Jena and Debasmita Behera.\n\nIMPORTANT: Set your Google Calendar notification for 12 December 2026 (one day before the ceremony).",
    location: "Bhubaneswar, Odisha, India",
    ctz: "Asia/Kolkata",
  };

  const googleCalendarUrl =
    "https://calendar.google.com/calendar/render?" +
    new URLSearchParams(eventDetails).toString();

  return (
    <section className="w-full px-5 py-16 md:py-20 bg-[#390b19] text-center">
      <div className="max-w-2xl mx-auto">
        <CalendarDays
          className="mx-auto text-[#e6c477] mb-5"
          size={40}
          strokeWidth={1.4}
        />

        <p className="text-[#e6c477] text-xs tracking-[4px] mb-4 invitation-body">
          SAVE THE DATE
        </p>

        <h2 className="text-[#f5dfac] text-4xl md:text-5xl italic invitation-display">
          Mark Your Calendar
        </h2>

        <p className="text-[#e9d8bc] text-sm md:text-base leading-7 mt-5 invitation-body">
          Save our special day and celebrate this beautiful
          occasion with us!
        </p>

        <a
          href={googleCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-3 mt-8 px-7 py-4 bg-[#d8b56a] text-[#390b19] text-xs font-bold tracking-wider invitation-body hover:bg-[#e6c477] hover:scale-105 transition-all duration-300"
        >
          <CalendarDays size={19} />
                      Save the date
        </a>

        <p className="text-[#c9a96a] text-xs mt-5 invitation-body">
          13 December 2026 · Bhubaneswar, Odisha
        </p>

        <p className="text-[#e9d8bc]/70 text-xs mt-3 invitation-body">
   
        </p>       
      </div>
    </section>
  );
}

export default AddToCalendar;