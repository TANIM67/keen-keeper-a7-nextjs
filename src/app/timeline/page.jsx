"use client";
import { useState } from "react";
import Image from "next/image";
import { useTimeline } from "@/context/TimelineContext";

const icons = {
  call: "/assets/call.png",
  text: "/assets/text.png",
  video: "/assets/video.png",
};

// "2026-12-12T..." -> "December 12, 2026"
const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

export default function Timeline() {
  const { entries, loaded } = useTimeline();
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");

  // 1. filter by type,  2. search by name or type,  3. sort by date
  const shownEntries = entries
    .filter((entry) => filter === "all" || entry.type === filter)
    .filter((entry) => {
      const text = search.toLowerCase();
      return entry.friendName.toLowerCase().includes(text) || entry.type.includes(text);
    })
    .sort((a, b) =>
      sort === "newest"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-20">
      <h1 className="text-3xl md:text-5xl font-bold text-[#1F2937]">Timeline</h1>

      {/* Filter, sort and search */}
      <div className="mt-6 flex flex-col md:flex-row gap-4">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="select bg-white md:w-72"
        >
          <option value="all">Filter timeline (All)</option>
          <option value="call">Call</option>
          <option value="text">Text</option>
          <option value="video">Video</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="select bg-white md:w-52"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by friend name or type"
          className="input bg-white md:w-80"
        />
      </div>

      {/* Entries */}
      <div className="mt-6 flex flex-col gap-3">
        {!loaded && (
          <span className="loading loading-spinner loading-lg text-[#244D3F] mx-auto my-12"></span>
        )}

        {loaded && shownEntries.length === 0 && (
          <p className="text-center text-[#64748B] py-12">No interactions found.</p>
        )}

        {shownEntries.map((entry) => (
          <div
            key={entry.id}
            className="bg-white border border-[#E9E9E9] rounded-lg p-4 flex items-center gap-4"
          >
            <Image src={icons[entry.type]} alt={entry.type} width={40} height={40} />
            <div>
              <h3 className="text-lg">
                <span className="font-medium text-[#244D3F] capitalize">{entry.type}</span>{" "}
                <span className="text-[#64748B]">with {entry.friendName}</span>
              </h3>
              <p className="text-[#64748B] font-medium">{formatDate(entry.date)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
