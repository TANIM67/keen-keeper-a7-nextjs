"use client";
import React from 'react'
import { useTimeline } from '@/context/TimelineContext'

const SummaryCards = ({ friends }) => {
  const { entries } = useTimeline()

  const onTrack = friends.filter((friend) => friend.status === "on-track").length
  const needAttention = friends.length - onTrack

  const now = new Date()
  const thisMonth = entries.filter((entry) => {
    const date = new Date(entry.date)
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
  }).length

  const cards = [
    { label: "Total Friends", value: friends.length, color: "text-[#1F2937]" },
    { label: "On Track", value: onTrack, color: "text-[#244D3F]" },
    { label: "Need Attention", value: needAttention, color: "text-[#244D3F]" },
    { label: "Interactions This Month", value: thisMonth, color: "text-[#244D3F]" },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {cards.map((card) => (
        <div key={card.label} className="bg-white rounded-lg shadow-sm p-6 md:p-8 text-center">
          <h3 className={`text-3xl font-semibold ${card.color}`}>{card.value}</h3>
          <p className="mt-2 text-[#64748B] md:text-lg">{card.label}</p>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards
