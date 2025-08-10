import fetch from 'node-fetch'

export default async function handler(req, res) {
  const TMDB = process.env.TMDB_API_KEY
  if(!TMDB) return res.status(500).json({ error: 'missing TMDB key' })

  const pick = async (type, params='') => {
    const base = `https://api.themoviedb.org/3/discover/${type}?api_key=${TMDB}&language=en-US&sort_by=popularity.desc&include_adult=false`+params
    const r = await fetch(base)
    const j = await r.json()
    const items = j.results || []
    return items[Math.floor(Math.random()*items.length)]
  }

  try{
    const movie = await pick('movie', '&primary_release_date.gte=2000-01-01')
    const tv = await pick('tv')
    const anime = await pick('movie', '&with_genres=16')
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300')
    res.json({ movie, tv, anime })
  }catch(err){
    res.status(500).json({ error: err.message })
  }
}
