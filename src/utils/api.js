export async function fetchRandom(){
  const res = await fetch('/api/random')
  if(!res.ok) throw new Error('Failed')
  return res.json()
}

export async function fetchDetails(tmdbId, mediaType){
  const res = await fetch(`/api/details?tmdbId=${tmdbId}&mediaType=${mediaType}`)
  if(!res.ok) throw new Error('Failed')
  return res.json()
}
