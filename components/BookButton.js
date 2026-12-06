
"use client";

export default function BookButton() {
  return (
    <button
      onClick={() => alert("Ticket booking will be available soon!")}
      className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
    >
      Book Tickets
    </button>
  );
}
