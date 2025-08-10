import React from 'react'

export default function SearchBar({ value, onChange }){
  return (
    <input value={value} onChange={(e)=>onChange(e.target.value)} placeholder="Search titles..." className="px-3 py-2 rounded bg-slate-800 text-white" />
  )
}
