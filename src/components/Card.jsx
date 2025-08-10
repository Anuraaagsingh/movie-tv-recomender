import React from 'react'

export default function Card({ item, onOpen, onFav }){
  if(!item) return (
    <div className="bg-slate-800/40 rounded p-4 h-56 flex items-center justify-center">Loading…</div>
  )
  return (
    <div className="bg-slate-800/60 rounded p-3 text-center cursor-pointer" onClick={onOpen}>
      <img src={`https://image.tmdb.org/t/p/w342${item.poster_path}`} alt={item.title || item.name} className="mx-auto rounded mb-2" />
      <div className="flex items-center justify-between">
        <div>
          <div className="font-semibold">{item.title || item.name}</div>
          <div className="text-sm text-slate-300">{(item.release_date||item.first_air_date||'').slice(0,4)}</div>
        </div>
        <button onClick={(e)=>{e.stopPropagation(); onFav()}} className="text-sm text-emerald-400">★</button>
      </div>
    </div>
  )
}
