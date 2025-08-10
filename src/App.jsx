import React, { useEffect, useState } from 'react'
import Card from './components/Card'
import Modal from './components/Modal'
import SearchBar from './components/SearchBar'
import { fetchRandom, fetchDetails } from './utils/api'

export default function App() {
  const [items, setItems] = useState({ movie: null, tv: null, anime: null })
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState({ genre: '', year: '' })
  const [modal, setModal] = useState({ open: false, details: null })
  const [favorites, setFavorites] = useState(() => JSON.parse(localStorage.getItem('favorites') || '[]'))

  useEffect(() => { loadRandom() }, [])

  async function loadRandom() {
    try {
      const res = await fetchRandom()
      setItems(res)
    } catch (e) {
      console.error(e)
    }
  }

  async function openItem(item, type) {
    if(!item) return
    const details = await fetchDetails(item.id, type)
    setModal({ open: true, details })
  }

  function toggleFavorite(item) {
    const key = `${item.type}-${item.id}`
    const exists = favorites.find(f=>f.key===key)
    let next
    if(exists) next = favorites.filter(f=>f.key!==key)
    else next = [...favorites, { key, item }]
    setFavorites(next)
    localStorage.setItem('favorites', JSON.stringify(next))
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold">Recommender</h1>
          <div className="flex gap-2">
            <SearchBar value={query} onChange={setQuery} />
            <button onClick={loadRandom} className="px-3 py-2 bg-emerald-500 text-black rounded">Refresh</button>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['movie','tv','anime'].map((k)=> (
            <Card key={k} item={items[k]} onOpen={()=>openItem(items[k],k)} onFav={()=>toggleFavorite({...items[k],type:k})} />
          ))}
        </section>

        <footer className="mt-6 text-sm text-slate-400">Favorites: {favorites.length}</footer>
      </div>

      {modal.open && <Modal details={modal.details} onClose={()=>setModal({open:false})} />}
    </div>
  )
}
