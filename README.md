# 🌿 Dramoire

**Dramas. Books. Obsessions.**

A beautiful, mobile-first web app for curating Asian dramas and bookish fiction — built with your Notion database as the source of truth.

---

## 🚀 Quick Start (Replit)

1. Upload all these files to a new Replit project (React template)
2. Click **Run** — the app loads instantly with your 434 dramas + 22 books
3. That's it! No database setup needed for the static version

---

## 📁 Project Structure

```
dramoire/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── MobileNav.js
│   │   ├── Card.js
│   │   ├── Modal.js
│   │   ├── HomePage.js
│   │   ├── DramasPage.js
│   │   ├── BooksPage.js
│   │   ├── AiringPage.js
│   │   ├── QuizPage.js
│   │   └── Footer.js
│   ├── data/
│   │   ├── seriesData.json    ← Your 434 dramas (from Notion export)
│   │   └── booksData.json     ← Your 22 books (from Notion export)
│   ├── utils/
│   │   └── notionApi.js       ← Live Notion API connector
│   ├── App.js
│   ├── index.js
│   └── index.css
├── server.js                  ← Notion proxy backend (optional)
├── package.json
└── .replit
```

---

## ✨ Features

- **434 dramas** from your Notion watchlist (K-Drama, Thai BL, C-Drama, J-Anime, Movies)
- **22 books** with spice levels, pairings, tropes
- **Advanced filtering** by country, genre, status, type, spice
- **Smart search** across title, cast, genres, novel sources
- **Interactive quiz** — get personalized recommendations
- **Currently Airing** section with live indicators
- **Staff Picks** section
- **Mobile-first** with bottom navigation
- **Detail modals** with watch links (Netflix, Viki, iQIYI, YouTube)
- **Affiliate-ready** Amazon links on all books

---

## 🔗 Connecting Notion API (Live Data Sync)

### Step 1: Create a Notion Integration
1. Go to https://www.notion.so/my-integrations
2. Click **"+ New integration"**
3. Name it "Dramoire"
4. Copy the **Internal Integration Secret**

### Step 2: Share Your Databases
1. Open your **Series List** database in Notion
2. Click **...** → **Connections** → **Add connection** → select "Dramoire"
3. Repeat for **Reading List** and **Book Series**

### Step 3: Add Token to Replit
1. In Replit, click **Secrets** (lock icon) in the left sidebar
2. Add: `NOTION_TOKEN` = your integration secret
3. Add: `REACT_APP_PROXY_URL` = `https://your-replit-url.replit.dev:3001`

### Step 4: Run the Proxy Server
In a Replit Shell tab:
```bash
node server.js
```

### Step 5: Enable Live Data in App.js
Uncomment the `useEffect` block in `App.js` to fetch from Notion on load.

---

## 📊 Open Source Databases (Optional Enrichment)

Add more data automatically using these free APIs:

### TMDB (TV Show & Movie Data)
- **What you get**: Posters, synopses, cast photos, ratings
- **API Key**: Free at https://www.themoviedb.org/settings/api
- **Use**: Search by title to get `poster_path`, `overview`, `vote_average`
- **Endpoint**: `https://api.themoviedb.org/3/search/tv?query={title}&api_key={key}`

### Open Library (Books)
- **What you get**: Book covers, descriptions, author info
- **Free**: No key needed
- **Endpoint**: `https://openlibrary.org/search.json?title={title}&author={author}`
- **Covers**: `https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg`

### Google Books API
- **What you get**: Covers, synopses, ISBNs
- **API Key**: Free at https://console.cloud.google.com
- **Endpoint**: `https://www.googleapis.com/books/v1/volumes?q={title}+inauthor:{author}&key={key}`

### AniList API (Anime)
- **What you get**: Anime metadata, posters, descriptions
- **Free**: No key needed (GraphQL)
- **Endpoint**: `https://graphql.anilist.co`

---

## 💰 Monetization (Built In)

### Amazon Affiliate Links
- Every "Buy on Amazon" button uses `?tag=YOUR-TAG-20`
- Register at: https://affiliate-program.amazon.com
- Replace `dramoire-20` in `Modal.js` with your affiliate tag

### Viki / iQIYI Referrals
- Viki Partners: https://www.viki.com/affiliates
- iQIYI Affiliates: Check their partner programs

### Google AdSense
- Add your AdSense script to `public/index.html`
- Place ad components between content sections

---

## 🎨 Customization

### Colors (in `src/index.css`)
```css
:root {
  --green: #4e7047;        /* Primary brand color */
  --rose: #d4907a;         /* Accent / italic text */
  --cream: #faf8f3;        /* Page background */
  --gold: #a07830;         /* Novel/book highlights */
}
```

### Staff Picks (in `HomePage.js`)
```js
const STAFF_PICKS_IDS = [
  'drama_0298', // Add your favorite drama IDs
];
```

### Adding Poster Images
To add images to your dramas, update `seriesData.json`:
```json
{
  "posterImage": "https://image.tmdb.org/t/p/w500/your-poster.jpg"
}
```
Or use the TMDB enrichment script to auto-fetch all posters.

---

## 🛠️ TMDB Auto-Enrichment Script

Run this in Node.js to automatically fetch posters and synopses:

```js
// enrichData.js — Run once to add TMDB data to your JSON
const TMDB_KEY = 'your_tmdb_api_key';
const data = require('./src/data/seriesData.json');
const fs = require('fs');

async function enrich() {
  for (const item of data) {
    if (item.posterImage) continue; // skip if already has image
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/tv?query=${encodeURIComponent(item.title)}&api_key=${TMDB_KEY}`
      );
      const json = await res.json();
      const result = json.results?.[0];
      if (result) {
        item.posterImage = `https://image.tmdb.org/t/p/w500${result.poster_path}`;
        item.synopsis = result.overview;
        item.rating = Math.round(result.vote_average / 2 * 10) / 10;
      }
      await new Promise(r => setTimeout(r, 300)); // rate limit
    } catch (e) { console.log('Failed:', item.title); }
  }
  fs.writeFileSync('./src/data/seriesData.json', JSON.stringify(data, null, 2));
  console.log('Done!');
}
enrich();
```

Run: `node enrichData.js`

---

## 📱 Making It a PWA (App-Like)

Add to `public/manifest.json`:
```json
{
  "name": "Dramoire",
  "short_name": "Dramoire",
  "theme_color": "#4e7047",
  "background_color": "#faf8f3",
  "display": "standalone",
  "icons": [{ "src": "icon-512.png", "sizes": "512x512", "type": "image/png" }]
}
```

---

*Built with 🌿 for drama lovers everywhere*
