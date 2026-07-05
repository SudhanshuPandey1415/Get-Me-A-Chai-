'use client' // Error components must be Client Components
 
import { useEffect } from 'react'
 
export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
  return (
    <div className="flex justify-center items-center h-screen bg-[#000000] text-white flex-col gap-4">
      <h2 className="text-3xl font-bold">Something went wrong!</h2>
      <p className="text-slate-400">{error.message || "An unexpected error occurred."}</p>
      <button
        className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition"
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </button>
    </div>
  )
}
