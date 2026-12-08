import type { Metadata } from "next";
import EventCard from "@/components/EventCard";
import { listPublicEvents } from "@/lib/events-db";

export const metadata: Metadata = {
  title: "Events | BreadBreakers",
  description: "Upcoming BreadBreakers community dinners in Reston, VA.",
};

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await listPublicEvents("Reston");
  const byStart = (a: (typeof events)[number], b: (typeof events)[number]) =>
    (a.calendarStart ?? "").localeCompare(b.calendarStart ?? "");
  const upcomingEvents = events
    .filter((event) => event.isUpcoming)
    .sort(byStart);
  const pastEvents = events
    .filter((event) => !event.isUpcoming)
    .sort((a, b) => byStart(b, a));

  return (
    <>
      <section className="bg-brand px-6 pb-6 pt-16 md:pb-6 md:pt-20">
        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-3xl font-bold text-cream md:text-4xl">
            Upcoming Reston, VA Events
          </h1>
          <p className="mt-4 text-center text-lg font-normal italic leading-snug text-cream/80 md:mt-5 md:whitespace-nowrap md:text-xl">
            Rebuilding the Town Square, One Table at a Time
            <span className="ml-0.5 align-super text-[0.405em] font-medium not-italic tracking-normal">
              TM
            </span>
          </p>
        </div>
      </section>

      <section className="bg-sand px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl space-y-12">
          {upcomingEvents.length === 0 ? (
            <p className="text-center text-brown-dark">
              No upcoming events right now. Check back soon.
            </p>
          ) : (
            upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))
          )}

          {pastEvents.length > 0 && (
            <>
              <hr className="border-brown/20" />
              <div className="space-y-12">
                {pastEvents.map((event) => (
                  <EventCard key={event.slug} event={event} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
