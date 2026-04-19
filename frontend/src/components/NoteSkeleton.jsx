import React from 'react'

const NoteSkeleton = () => {
  return (
    <div className="p-4 border rounded-xl shadow animate-pulse space-y-3">
      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
      <div className="h-3 bg-gray-300 rounded w-full"></div>
      <div className="h-3 bg-gray-300 rounded w-5/6"></div>
    </div>
  )
}

export default NoteSkeleton
