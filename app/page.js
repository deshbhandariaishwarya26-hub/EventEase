
"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import events from "../data/events";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Music",
    "Business",
    "Workshop",
  ];

  // Search and filter events
  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navigation */}
      <nav className="bg-white shadow-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap gap-4">

          <h1 className="text-2xl font-bold text-indigo-600">
            EventEase
          </h1>

          <div className="flex gap-6 items-center text-gray-700">
            <a href="/" className="hover:text-indigo-600">Home</a>
            <a href="#events" className="hover:text-indigo-600">Events</a>
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-indigo-700 text-white text-center px-6 py-20">

        <h2 className="text-4xl md:text-5xl font-bold">
          Discover Amazing Events
        </h2>

        <p className="mt-5 text-lg text-indigo-100">
          Find events, explore experiences and book your tickets easily.
        </p>

        <a
          href="#events"
          className="inline-block mt-8 bg-white text-indigo-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Explore Events
        </a>

      </section>

      {/* Events Section */}
      <section id="events" className="max-w-7xl mx-auto px-6 py-14">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">
            Upcoming Events
          </h2>

          <p className="text-gray-500 mt-3">
            Explore events and book your favourite activities.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search by event name or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-5 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-2 rounded-full border ${
                category === item
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-indigo-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Event Cards */}
        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-10">
            No events found. Try another search.
          </p>
        )}

      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-14 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800">
          About EventEase
        </h2>

        <p className="max-w-2xl mx-auto mt-5 text-gray-600 leading-7">
          EventEase is an online event management and ticket booking
          platform that helps users discover events, explore activities
          and manage their event bookings in one place.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white text-center py-8">
        <h2 className="text-xl font-bold">EventEase</h2>

        <p className="mt-2 text-gray-400">
          Making event management simple and easy.
        </p>

        <p className="mt-4 text-sm text-gray-500">
          © 2026 EventEase. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
