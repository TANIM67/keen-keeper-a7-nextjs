"use client";
import React, { createContext, useContext, useEffect, useState } from 'react'

const TimelineContext = createContext(null)

// returns a date string for "n" days before today
const daysAgo = (n) => {
  const date = new Date()
  date.setDate(date.getDate() - n)
  return date.toISOString()
}

const getStarterEntries = () => [
  { id: 1, type: "text", friendName: "Mia Tanaka", title: "Text with Mia Tanaka", date: daysAgo(1) },
  { id: 2, type: "call", friendName: "Marcus Johnson", title: "Call with Marcus Johnson", date: daysAgo(4) },
  { id: 3, type: "video", friendName: "James Wright", title: "Video with James Wright", date: daysAgo(2) },
  { id: 4, type: "call", friendName: "Sofia Rossi", title: "Call with Sofia Rossi", date: daysAgo(3) },
  { id: 5, type: "text", friendName: "Ryan Brooks", title: "Text with Ryan Brooks", date: daysAgo(9) },
  { id: 6, type: "video", friendName: "Olivia Bennett", title: "Video with Olivia Bennett", date: daysAgo(12) },
  { id: 7, type: "text", friendName: "Tom Baker", title: "Text with Tom Baker", date: daysAgo(18) },
]

export const TimelineProvider = ({ children }) => {
  const [entries, setEntries] = useState([])
  const [loaded, setLoaded] = useState(false)

  // load saved entries from localStorage (only in the browser)
  // localStorage does not exist on the server, so we read it after the first render
  useEffect(() => {
    const saved = localStorage.getItem("timeline")
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEntries(saved ? JSON.parse(saved) : getStarterEntries())
    setLoaded(true)
  }, [])

  // save entries every time they change
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("timeline", JSON.stringify(entries))
    }
  }, [entries, loaded])

  const addEntry = (type, friendName) => {
    const label = type.charAt(0).toUpperCase() + type.slice(1)
    const newEntry = {
      id: Date.now(),
      type,
      friendName,
      title: `${label} with ${friendName}`,
      date: new Date().toISOString(),
    }
    setEntries((prev) => [newEntry, ...prev])
  }

  return (
    <TimelineContext.Provider value={{ entries, addEntry, loaded }}>
      {children}
    </TimelineContext.Provider>
  )
}

export const useTimeline = () => useContext(TimelineContext)
