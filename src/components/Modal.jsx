import React from 'react'

export default function Modal({ details, onClose }){
  if(!details) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className="relative bg-slate-900 p-6 rounded max-w-2xl w-full z-10">
        <button className="absolute right-4 top-4" onClick={onClose}>X</button>
        <div className="md:flex gap-4">
          <img src={`https://image.tmdb.org/t/p/w342${details.poster_path}`} className="w-40 rounded" />
          <div>
            <h3 className="text-2xl font-bold">{details.title || details.name}</h3>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <div className="bg-white/5 p-3 rounded"><div className="text-xs text-slate-300">IMDb</div><div className="text-lg">{details.imdb || '—'}</div></div>
              <div className="bg-white/5 p-3 rounded"><div className="text-xs text-slate-300">Letterboxd</div><div className="text-lg">—</div></div>
              <div className="bg-white/5 p-3 rounded"><div className="text-xs text-slate-300">RottenTomatoes</div><div className="text-lg">{details.rotten || '—'}</div></div>
            </div>

            <div className="mt-4">
              {details.trailer ? (
                <a href={details.trailer} target="_blank" rel="noreferrer" className="inline-block bg-emerald-500 text-black px-4 py-2 rounded">Watch Trailer</a>
              ) : <div className="text-sm text-slate-400">Trailer not found</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
