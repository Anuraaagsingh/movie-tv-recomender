# Movie TV Recommender — MVP

This repo is a scaffold for the Movie/TV/Anime recommender MVP.

## Setup (local)
1. Clone the repo
   ```bash
   git clone <your-repo-url>
   cd movie-tv-recommender
   ```
2. Install dependencies
   ```bash
   npm install
   ```
3. Create a `.env` file in the project root with the keys (for local testing)
   ```env
   TMDB_API_KEY=your_tmdb_key
   OMDB_API_KEY=your_omdb_key
   YOUTUBE_API_KEY=your_youtube_key  # optional
   ```
   Or copy the included `.env.example` and fill it.
4. Run the dev server
   ```bash
   npm run dev
   ```

## Deploy to Vercel (recommended)
1. Push the repo to GitHub
2. Create a new Vercel project and connect it to the GitHub repo
3. In the Vercel project settings -> Environment Variables, add exactly:
   - `TMDB_API_KEY`
   - `OMDB_API_KEY`
   - `YOUTUBE_API_KEY` (optional)
4. Deploy. Vercel will run the build and host both the frontend and the serverless functions. Your site will be available at `your-project.vercel.app`.

## Testing endpoints
- `GET /api/random` — returns the 3 picks (movie/tv/anime)
- `GET /api/details?tmdbId=XXXX&mediaType=movie` — returns consolidated details and ratings

## Notes & limitations
- Letterboxd has no official public API. This MVP provides a Letterboxd search link in the modal.
- Rotten Tomatoes data via OMDb is unreliable on the free tier. For RT consistently, use a paid data provider.
- Caching in serverless functions is minimal. For heavy traffic, add Redis or Upstash.
