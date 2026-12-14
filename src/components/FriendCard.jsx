import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import StatusBadge from './StatusBadge'
import TagList from './TagList'

const FriendCard = ({ friend }) => {
  return (
    <Link
      href={`/friends/${friend.id}`}
      className="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center gap-3 text-center hover:shadow-md hover:-translate-y-1 transition"
    >
      <Image
        src={friend.picture}
        alt={friend.name}
        width={80}
        height={80}
        className="w-20 h-20 rounded-full object-cover"
      />
      <div>
        <h3 className="text-xl font-semibold text-[#1F2937]">{friend.name}</h3>
        <p className="text-xs text-[#64748B] mt-1">{friend.days_since_contact}d ago</p>
      </div>
      <TagList tags={friend.tags} />
      <StatusBadge status={friend.status} />
    </Link>
  )
}

export default FriendCard
