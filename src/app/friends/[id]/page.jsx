import { notFound } from "next/navigation";
import friends from "../../../../public/friends.json";
import FriendDetails from "@/components/FriendDetails";
import { Suspense } from "react";

// build a page for every friend at build time
export function generateStaticParams() {
  return friends.map((friend) => ({ id: String(friend.id) }));
}

async function FriendContent({ params }) {
  const { id } = await params;
  const friend = friends.find((f) => String(f.id) === id);
  if (!friend) notFound();
  return <FriendDetails friend={friend} />;
}

export default function FriendPage({ params }) {
  return (
    <Suspense fallback={<div className="flex justify-center py-24"><span className="loading loading-spinner loading-lg text-[#244D3F]"></span></div>}>
      <FriendContent params={params} />
    </Suspense>
  );
}
