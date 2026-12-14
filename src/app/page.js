"use client";
import { useEffect, useState } from "react";
import Banner from "@/components/Banner";
import SummaryCards from "@/components/SummaryCards";
import FriendCard from "@/components/FriendCard";

export default function Home() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch friends data from public/friends.json
  useEffect(() => {
    fetch("/friends.json")
      .then((res) => res.json())
      .then((data) => {
        setFriends(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-20">
      <Banner />

      {loading ? (
        <div className="flex flex-col items-center gap-3 py-24">
          <span className="loading loading-spinner loading-lg text-[#244D3F]"></span>
          <p className="text-[#64748B]">Loading your friends...</p>
        </div>
      ) : (
        <>
          <div className="mt-10">
            <SummaryCards friends={friends} />
          </div>

          <hr className="my-10 border-[#E9E9E9]" />

          <h2 className="text-2xl font-semibold text-[#1F2937] mb-4">Your Friends</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {friends.map((friend) => (
              <FriendCard key={friend.id} friend={friend} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
