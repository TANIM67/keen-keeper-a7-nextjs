import React from 'react'

// background color for each status (same as the Figma design)
const statusStyles = {
  "overdue": { label: "Overdue", className: "bg-[#EF4444]" },
  "almost due": { label: "Almost Due", className: "bg-[#EFAD44]" },
  "on-track": { label: "On-Track", className: "bg-[#244D3F]" },
}

const StatusBadge = ({ status }) => {
  const style = statusStyles[status]

  return (
    <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-medium text-white ${style.className}`}>
      {style.label}
    </span>
  )
}

export default StatusBadge
