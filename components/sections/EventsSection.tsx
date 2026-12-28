import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredEvents } from "@/data/events";
import EventCard from "@/components/events/EventCard";

export default function EventsSection() {
  const displayedEvents = featuredEvents.slice(0, 6);

  return (
    <section
      id="events"
      aria-label="Associations and Competitions"
      className="mx-auto w-full max-w-6xl px-6"
    >
      <div className="border-t py-12 sm:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-foreground sm:text-4xl">
              Associations &amp; Competitions
            </h2>
          </div>
          <Link
            href="/events"
            className="group inline-flex items-center gap-2.5 text-sm font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <span>View all events</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {displayedEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}


        </div>
      </div>
    </section>
  );
}
