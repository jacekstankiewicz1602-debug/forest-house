import { BookingForm } from "@/components/ui/BookingForm";

export default function Booking() {
  return (
    <div className="flex flex-col min-h-screen pt-32 pb-20 px-6 w-full relative">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-[50vh] bg-gradient-to-b from-forest-900 via-forest-950 to-forest-950 z-0 pointer-events-none"></div>
      <div className="absolute top-20 right-20 w-96 h-96 bg-gold-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="relative z-10 w-full">
        <section className="mb-16 text-center">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">Reservations</h1>
          <p className="text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Begin your journey to absolute tranquility. Select your preferred dates and sanctuary, 
            and our dedicated concierge will contact you to curate the perfect stay.
          </p>
        </section>

        <BookingForm />
      </div>
    </div>
  );
}
