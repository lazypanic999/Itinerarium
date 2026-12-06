<div align="center">

<img src="assets/logo.png" width="170">

# Itinerarium

### Travel planning for web and Android

Itinerarium is a travel planner for building day-by-day itineraries, keeping trip details together, and exploring a destination from one interface.

[![CI](https://github.com/lazypanic999/Itinerarium/actions/workflows/ci.yml/badge.svg)](https://github.com/lazypanic999/Itinerarium/actions/workflows/ci.yml)
![Platform](https://img.shields.io/badge/Platform-Web%20%7C%20Android-black?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)
![Android](https://img.shields.io/badge/Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)

</div>

---

# Overview

Pick a city on the world map, get a starter plan, and shape it day by day. Itinerarium keeps each trip's activities, route map, flights, reservations, notes and photos together, and works the same on the web and as an Android app.

**Download the latest Android build:** [Itinerarium.apk](https://github.com/lazypanic999/Itinerarium/releases/tag/android-latest)

<p align="center">
<a href="docs/itinerarium-promo.mp4"><img src="docs/itinerarium-promo.gif" width="270" alt="Itinerarium promo"></a><br>
<sub><a href="docs/itinerarium-promo.mp4">Watch the live demo with sound</a></sub>
</p>

<p align="center">
<img src="screenshots/home.jpg" width="220">
<img src="screenshots/plan.jpg" width="220">
<img src="screenshots/explore.jpg" width="220">
<img src="screenshots/wizard.jpg" width="220">
<img src="screenshots/food.jpg" width="220">
</p>

Every country dresses the app in its own pattern and tones, and every city has its own line drawing and accent colour:

<p align="center"><img src="screenshots/themes.jpg" width="680"></p>

## What it does

- A world map home screen. Drag and pinch it; dots are cities with starter plans and countries you have planned are gilded. Search finds any other place in the world through Photon (OpenStreetMap data).
- 78 curated cities in 46 countries, each with a starter plan, a line drawing of its landmark and its own accent colour. The country sets the background tones and a pattern from its decorative tradition: arches for Italy, seigaiha waves for Japan, zellij for Morocco, a Greek key for Greece.
- An Explore tab with about 470 must-see places. Photos and descriptions come from Wikipedia (Turkish article when one exists), UNESCO World Heritage and New 7 Wonders places are marked, and every place links to TikTok, Instagram and Google Maps so you can see what people actually share. One tap adds a place to a day.
- A personal plan wizard: who you travel with, budget, pace, number of days and interests. It builds each day from the city's must-see places, a food guide (about 360 restaurants and bites, by price) and about 250 experiences filtered for couples, families, friends or solo travellers, without repeating anything.
- Day tickets and a timeline where activities can be ticked off, with categories, price levels, notes and photos.
- A pocket handbook per country: emergency number, plug type, tap water, tipping, driving side, local tricks and scams to avoid, plus a phrasebook in 31 languages with pronunciation. Tap a phrase to show it full screen to a waiter, or hear it where the device supports speech.
- Plans for any length: after the main sights, the planner walks you through neighbourhoods and every fourth day suggests a day trip. Extending the dates fills the new days automatically.
- A route map per day: activities are placed with Wikipedia coordinates, Photon or Nominatim (queued and cached) and drawn as numbered pins with a route line.
- Route optimisation: places that are close to each other land on the same day, each day is ordered by walking distance, and lunch and dinner move to the day whose sights are nearest. It runs after the wizard and from the plan's Route button.
- Near me: the city's sights, restaurants and your own plan sorted by distance from where you stand, with walking time and a one-tap walking route in Google Maps. Uses the Capacitor Geolocation plugin in the app and the browser's location on the web.
- Offline trips: "Download this trip" stores photos, place coordinates, the weather and exchange rates, so the plan, photos and handbook keep working without a connection. Map tiles are not bulk-downloaded, because the tile providers do not allow it.
- Reminders: in the Android app, a local notification 30 minutes before each activity.
- Spending: add what you spend in any currency and see it in Turkish lira, with a daily budget bar per day and a breakdown by category.
- Visa info for holders of an ordinary Turkish passport for every curated country: visa free, e-visa, online permit, visa on arrival or visa needed, with the allowed stay, notes such as K-ETA or Thailand's TDAC, a link to the official source and the date it was last checked (December 2026). Rules change, so the card always says to check before you go.
- A trip summary card: a 1080x1920 story image with the city drawing, a route sketch of every day, stats and photos, shared straight to Instagram or WhatsApp through the share sheet.
- Weather that always shows something: a 16-day forecast when the trip is close, otherwise the same days from last year, labelled as such. A currency converter preset to the destination's currency, with 35 currencies.
- Flights, reservations, notes and a photo journal per trip. Photos are downscaled before saving so browser storage does not fill up.
- PDF export with embedded Jost and Cormorant Garamond, so Turkish characters print correctly. Plans can be saved to and opened from JSON files.
- An optional AI planner that builds a plan only from verified OpenStreetMap places; its button appears only when the backend reports a configured key.
- Turkish and English, dark and light themes. Fonts and libraries ship with the app; maps, weather, rates and photos need a connection unless the trip has been downloaded.
- PDF, JSON and the summary card are saved through the Android share sheet in the app (Filesystem and Share plugins), and downloaded as files on the web.

---

# Architecture

```text
Browser / Android (Capacitor)
        │  static files: www/
        ▼
Node.js server (server/)  ──►  OpenStreetMap (Nominatim, Overpass)  ──►  NVIDIA NIM
        │                       verified place candidates                 itinerary draft
        ▼
validated itinerary JSON ──► planner UI
```

- **Frontend:** plain HTML, CSS and JavaScript, split by feature with no build step. The same `www/` folder is served by the Node server and packaged for Android with Capacitor.
- **Backend:** a dependency-free Node.js service. It keeps the NVIDIA key on the server, gathers verified places from OpenStreetMap, asks the model to arrange only those places, and validates the answer before returning it.
- **Weather, currency, search, photos and maps** come from MET Norway (CC BY 4.0, through `/api/weather` when needed), Frankfurter, Wikipedia/Wikimedia Commons (CC BY-SA, credited on every place), Photon/Nominatim and CARTO/OpenStreetMap tiles. Every one of them allows use in an app that sells subscriptions; Open-Meteo and NVIDIA's trial API do not, so they were removed or switched off.
- **Itinerarium Pro** is sold through Google Play Billing (`cordova-plugin-purchase`): a yearly subscription with a free trial, or a lifetime purchase. Free users get everything except offline trips, more than two trips at a time, the full phrasebook, budgets and Excel export, reminders and the watermark-free summary card (`www/js/premium.js`).
- **Accounts and shared trips (optional):** sign in with Google through Supabase to back trips up and plan together. "Plan together" makes an 8-character invite code; everyone who joins can edit, and changes reach the others within a second or two through Supabase Realtime, with a live "who is here" dot. Each activity is its own row, so two people editing different stops never overwrite each other. Guest mode keeps working exactly as before. Setup: `docs/play-store/SUPABASE-KURULUM.md`; schema and access rules: `supabase/migrations/`.
- **Profile and badges:** name, photo, colour and travel style (the plan wizard opens with it), a travel history map with city, country and continent counts, and 20 achievement badges, from First Step to Three Continents and Team Spirit.
- **Privacy and KVKK:** no ads or analytics; as a guest, trips, photos, spending and location stay on the device. Signed-in trips are stored in Frankfurt; photos, the journal and location never leave the phone, and the account can be deleted in the app. The privacy notice, terms and licences live in `www/legal/`, are shown in the app (Settings) and are published to GitHub Pages. Settings has a one-tap "Delete all my data".
- **Publishing:** `docs/play-store/YAYIN-REHBERI.md` walks through the Play Console steps; `scripts/make-upload-key.ps1` creates the upload key and GitHub secrets, and pushing a `v*` tag builds a signed `.aab` (`.github/workflows/release.yml`).

## Project layout

```text
www/
  index.html            shell; screens are rendered by the scripts below
  css/app.css           design tokens, light/dark themes, mobile and desktop layout
  js/cities.js          curated cities: names, coordinates, currency, starter plans
  js/city-art.js        a line drawing per city, generated by tools/city_art.py
  js/city-sky.js        where the sun, moon, clouds and birds sit above each drawing, from tools/city_sky.py
  js/themes.js          country patterns and tones, city accent colours
  js/highlights.js      must-see places per city and Wikipedia lookups
  js/explore.js         Explore tab: places, food guide, experiences, social links, add to plan
  js/guide.js           food and experience guide per city
  js/planner.js         plan wizard and the generator behind it
  js/extras.js          neighbourhoods and day trips per city
  js/handbook-data.js   phrasebook and country facts
  js/handbook.js        Handbook tab
  js/world-shapes.js    country outlines (Natural Earth projection), generated by tools/worldmap.py
  js/world-map.js       SVG world map with pan, pinch zoom, tap targets and label placement
  js/store.js           trips and journal in localStorage, migration from the previous version
  js/home.js            home screen: map, place search, plans, starter routes
  js/trip.js            trip screen: header, day strip, timeline, activity editor, menu
  js/trip-map.js        Leaflet route map
  js/geo.js             queued, cached geocoding and distance helpers
  js/route.js           route optimisation across and within days
  js/nearby.js          Near me sheet
  js/offline.js         trip download: photos and map tiles in Cache Storage
  js/native.js          Capacitor bridges: share sheet, location, local notifications
  js/expenses.js        spending tracker in Turkish lira
  js/visa.js            entry rules for Turkish passport holders, with sources
  js/summary.js         story-sized trip summary card
  js/documents.js       flights, reservations, notes
  js/tools.js           weather and currency
  js/memories.js        photo journal
  js/ai-planner.js      AI plan form and backend detection
  js/pdf-export.js      PDF export (jsPDF and fonts load on first use)
  js/auth.js            optional Google sign-in through Supabase (Android: system account picker)
  js/profile.js         profile screen: name, photo, colour, travel style, history map
  js/badges.js          the 20 achievement badges and the counts behind them
  js/sync.js            account sync, invite codes, realtime edits and presence for shared trips
  vendor/               Leaflet, jsPDF, supabase-js, PDF fonts and their licenses
  fonts/                Cormorant Garamond, Jost, IBM Plex Mono (SIL Open Font License)
supabase/
  migrations/           tables, row level security, invite/join/leave/delete-account functions
  tests/                policy tests run by CI on plain Postgres
server/
  index.js              process entry point and graceful shutdown
  app.js                routes: /api/health, /api/ai-itinerary, static files
  lib/itinerary.js      request validation, prompt and model output validation
  lib/places.js         OpenStreetMap place lookup
  lib/rate-limit.js     per-client AI request limit
  lib/static.js         static file serving with content types and safe paths
test/                   node:test suites with a fake upstream (no network needed)
tools/worldmap.py       regenerates www/js/world-shapes.js from a GeoJSON file
tools/city_art.py       regenerates www/js/city-art.js (drawing kit in tools/art_lib.py)
tools/city_sky.py       measures each drawing and places the sky clear of it (needs Playwright)
android/                Capacitor Android project
docs/                   promo video and its preview
```

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Status, uptime and whether the AI planner is configured. |
| `POST` | `/api/ai-itinerary` | Builds a day-by-day plan from verified places. Returns `400` for invalid input, `413` for oversized bodies, `429` when rate limited, `502` for upstream errors and `503` when no key is configured. |

The app checks `/api/health` and only shows **AI ile doldur** when the AI planner is available.

---

# Getting Started

Requires Node.js 20 or newer. The server has no runtime dependencies.

```bash
git clone https://github.com/lazypanic999/Itinerarium.git
cd Itinerarium
cp .env.example .env      # add your NVIDIA_API_KEY to enable the AI planner
npm start                 # http://localhost:3000
```

Without a key the planner, documents, journal and tools still work; only the AI button is hidden.

## Tests

```bash
npm run check   # syntax-checks every script and verifies local references in www/index.html
npm test        # API, validation, rate limit and static-file tests
# Supabase schema and row level security, on a local Postgres 16 (CI runs this too):
psql -f supabase/tests/stub_supabase.sql -f supabase/migrations/001_accounts_and_shared_trips.sql -f supabase/tests/policies_test.sql
```

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `NVIDIA_API_KEY` | – | Enables the AI planner. Never put it in `runtime-config.js`. |
| `NVIDIA_MODEL` | `openai/gpt-oss-20b,deepseek-ai/deepseek-v4-flash-0731` | Comma-separated fallback list of models. |
| `PORT` / `HOST` | `3000` / `0.0.0.0` | Listen address. |
| `ALLOWED_ORIGIN` | `*` | CORS origin for API calls from another domain. |
| `AI_RATE_LIMIT` | `10` | AI requests per client per hour. |
| `TRUST_PROXY` | `0` | Set to `1` behind a reverse proxy so client IPs come from `X-Forwarded-For`. |

## Deploy

**Docker**

```bash
docker build -t itinerarium .
docker run -p 3000:3000 --env-file .env itinerarium
```

**Render:** choose *New → Blueprint*, select this repository and enter `NVIDIA_API_KEY` when asked. `render.yaml` sets up the Docker service and its health check.

## Android

Put your deployed backend address (no secrets) in `www/runtime-config.js`:

```js
window.ITINERARIUM_API_URL = 'https://your-backend.example.com';
```

Then open the project in Android Studio:

```bash
npm install
npx cap sync
npx cap open android
```

To build a debug APK from the command line:

```bash
npx cap copy android
cd android
./gradlew assembleDebug   # android/app/build/outputs/apk/debug/app-debug.apk
```

---

# Author

## Doğukan Sağlık

Computer Engineering Student  
Ostim Technical University

### GitHub

https://github.com/lazypanic999

### LinkedIn

https://www.linkedin.com/in/do%C4%9Fukan-sa%C4%9Fl%C4%B1k-4515a5288/

---

<div align="center">

Built by **Doğukan Sağlık**.

</div>

Promo footage, sound effects and music: [Mixkit](https://mixkit.co/license/) (free licence).
