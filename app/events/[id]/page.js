
import Link from "next/link";
import events from "../../../data/events";
import BookButton from "../../../components/BookButton";

// Allow this dynamic route to use runtime data
export const instant = false;

export default async function EventDetails({ params }) {
  const { id } = await params;

  // Find the selected event
  const event = events.find(
    (item) => item.id === Number(id)
  );

  if (!event) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-800">
          Event Not Found
        </h1>

        <Link
          href="/"
          className="mt-5 bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <nav className="bg-white shadow-md px-6 py-5">
        <div className="max-w-5xl mx-auto flex justify-between items-center">

          <Link href="/" className="text-2xl font-bold text-indigo-600">
            EventEase
          </Link>

          <Link href="/" className="text-indigo-600 hover:underline">
            Back to Events
          </Link>

        </div>
      </nav>

      {/* Event Details */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="h-64 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
            <span className="text-8xl">{event.image}</span>
          </div>

          <div className="p-8">

            <p className="text-indigo-600 font-semibold">
              {event.category}
            </p>

            <h1 className="text-3xl font-bold text-gray-800 mt-3">
              {event.title}
            </h1>

            <p className="text-gray-600 mt-5 leading-7">
              {event.description}
            </p>

            {/* Event Information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">

              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="text-gray-500">Date</p>
                <p className="font-semibold mt-2">{event.date}</p>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="text-gray-500">Time</p>
                <p className="font-semibold mt-2">{event.time}</p>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="text-gray-500">Location</p>
                <p className="font-semibold mt-2">{event.location}</p>
              </div>

              <div className="bg-indigo-50 p-4 rounded-lg">
                <p className="text-gray-500">Venue</p>
                <p className="font-semibold mt-2">{event.venue}</p>
              </div>

            </div>

            {/* Ticket Price and Booking */}
            <div className="mt-8 flex justify-between items-center flex-wrap gap-4">

              <div>
                <p className="text-gray-500">Ticket Price</p>
                <p className="text-3xl font-bold text-indigo-600">
                  ₹{event.price}
                </p>
              </div>

              <BookButton />

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}
