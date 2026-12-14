import React from 'react'

const Banner = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl md:text-5xl font-bold text-[#1F2937]">
        Friends to keep close in your life
      </h1>
      <p className="mt-4 text-[#64748B] max-w-xl mx-auto">
        Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.
      </p>
      <button className="mt-8 inline-flex items-center gap-2 bg-[#244D3F] hover:bg-[#1B3A2F] text-white font-semibold px-4 py-3 rounded">
        <i className="fa-solid fa-plus"></i>
        Add a Friend
      </button>
    </div>
  )
}

export default Banner
