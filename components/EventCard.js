
import Link from "next/link";

export default function EventCard({ event }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

      <div className="h-40 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
        <span className="text-6xl">{event.image}</span>
      </div>

      <div className="p-5">

        <p className="text-sm text-indigo-600 font-semibold">
          {event.category}
        </p>

        <h3 className="text-xl font-bold mt-2 text-gray-800">
          {event.title}
        </h3>

        <p className="text-gray-500 mt-2">
          📅 {event.date}
        </p>

        <p className="text-gray-500">
          📍 {event.location}
        </p>

        <p className="text-gray-700 mt-3">
          {event.description}
        </p>

        <Link
          href={`/events/${event.id}`}
          className="block text-center mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}
