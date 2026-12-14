"use client";
import React, { useState } from 'react'
import Image from 'next/image'
import { toast } from 'react-toastify'
import { useTimeline } from '@/context/TimelineContext'
import StatusBadge from './StatusBadge'
import TagList from './TagList'

const checkInButtons = [
  { type: "call", label: "Call", icon: "/assets/call.png" },
  { type: "text", label: "Text", icon: "/assets/text.png" },
  { type: "video", label: "Video", icon: "/assets/video.png" },
]

// "2026-12-22" -> "Dec 22, 2026"
const formatDate = (dateString) =>
  new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })

const FriendDetails = ({ friend }) => {
  const { addEntry } = useTimeline()
  const [goal, setGoal] = useState(friend.goal)
  const [isEditing, setIsEditing] = useState(false)

  const handleCheckIn = (button) => {
    addEntry(button.type, friend.name)
    toast.success(`${button.label} with ${friend.name} added to timeline`)
  }

  const stats = [
    { label: "Days Since Contact", value: friend.days_since_contact },
    { label: "Goal (Days)", value: goal },
    { label: "Next Due", value: formatDate(friend.next_due_date) },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left column - friend info */}
        <div className="flex flex-col gap-4">
          <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center gap-3 text-center">
            <Image
              src={friend.picture}
              alt={friend.name}
              width={80}
              height={80}
              className="w-20 h-20 rounded-full object-cover"
            />
            <h2 className="text-xl font-semibold text-[#1F2937]">{friend.name}</h2>
            <StatusBadge status={friend.status} />
            <TagList tags={friend.tags} />
            <p className="italic font-medium text-[#1F2937]">&quot;{friend.bio}&quot;</p>
            <p className="text-sm text-[#64748B]">
              <i className="fa-regular fa-envelope mr-1"></i>
              {friend.email}
            </p>
          </div>

          <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E9E9E9] rounded p-4 font-medium text-[#1F2937] hover:bg-base-200">
            <i className="fa-regular fa-bell"></i>
            Snooze 2 Weeks
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E9E9E9] rounded p-4 font-medium text-[#1F2937] hover:bg-base-200">
            <i className="fa-solid fa-box-archive"></i>
            Archive
          </button>
          <button className="w-full flex items-center justify-center gap-2 bg-white border border-[#E9E9E9] rounded p-4 font-medium text-[#EF4444] hover:bg-red-50">
            <i className="fa-regular fa-trash-can"></i>
            Delete
          </button>
        </div>

        {/* Right column */}
        <div className="lg:col-span-2 flex flex-col gap-6">

          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-lg shadow-sm py-8 px-4 text-center">
                <h3 className="text-3xl font-semibold text-[#244D3F]">{stat.value}</h3>
                <p className="mt-2 text-lg text-[#64748B]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Relationship goal */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-xl font-medium text-[#244D3F]">Relationship Goal</h3>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="px-3 py-1.5 text-sm font-medium bg-[#F8FAFC] border border-[#E9E9E9] rounded text-[#1F2937]"
              >
                {isEditing ? "Save" : "Edit"}
              </button>
            </div>
            {isEditing ? (
              <div className="mt-4 flex items-center gap-2 text-lg text-[#64748B]">
                Connect every
                <input
                  type="number"
                  min="1"
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                  className="input input-sm w-20"
                />
                days
              </div>
            ) : (
              <p className="mt-4 text-lg text-[#64748B]">
                Connect every <span className="font-semibold text-[#1F2937]">{goal} days</span>
              </p>
            )}
          </div>

          {/* Quick check-in */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-xl font-medium text-[#244D3F]">Quick Check-In</h3>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {checkInButtons.map((button) => (
                <button
                  key={button.type}
                  onClick={() => handleCheckIn(button)}
                  className="flex flex-col items-center gap-2 bg-[#F8FAFC] border border-[#E9E9E9] rounded-lg p-4 text-lg text-[#1F2937] hover:bg-[#CBFADB] transition"
                >
                  <Image src={button.icon} alt={button.label} width={32} height={32} />
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FriendDetails
