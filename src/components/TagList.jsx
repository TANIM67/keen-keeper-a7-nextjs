import React from 'react'

const TagList = ({ tags }) => {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {tags.map((tag) => (
        <span key={tag} className="px-3 py-1.5 rounded-full bg-[#CBFADB] text-[#244D3F] text-xs font-medium">
          {tag}
        </span>
      ))}
    </div>
  )
}

export default TagList
