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

The app supports itinerary building, activity management, interactive maps, weather forecasts, currency conversion, trip archives, and travel notes. A shared HTML, CSS, and JavaScript codebase is packaged for Android with Capacitor.

---

# Features

## Trip Planner

- Create personalized travel itineraries
- Build and update a day-by-day schedule
- Organize activities for every travel day
- Edit and manage travel plans easily

---

## Maps

- Explore destinations using Leaflet maps
- Visualize attractions and routes
- Responsive map interface

---

## Travel Tools

- Weather forecast
- Currency converter
- Travel utilities
- Trip document management

---

## Trip Management

- Save previous itineraries
- Organize trip history
- Access travel plans anytime

---

## Cross-Platform

- Responsive Web Application
- Native Android Application
- Shared codebase with Capacitor

---

## Interface

- Roman-inspired premium design
- Elegant typography
- Mobile-first interface
- Dark luxury theme
- Fast and lightweight

---

# Screenshots


## Demo

<p align="center">
<img src="screenshots/demo.gif" width="900">
</p>

---

## Home

<p align="center">
<img src="screenshots/home.jpeg" width="900">
</p>

<p align="center">
The entry point for browsing destinations and starting a trip.
</p>

---

## Trip Planner

<p align="center">
<img src="screenshots/plan.jpeg" width="900">
</p>

<p align="center">
Create personalized itineraries with an intuitive day-by-day planner.
</p>

---

## Travel Tools

<p align="center">
<img src="screenshots/tool.jpeg" width="900">
</p>

<p align="center">
Built-in weather forecast, currency converter and interactive maps.
</p>

---

## Past Plans

<p align="center">
<img src="screenshots/pastplans.jpeg" width="900">
</p>

<p align="center">
Access and manage previously created travel plans.
</p>

---

## Travelogue

<p align="center">
<img src="screenshots/travelogue.jpeg" width="900">
</p>

<p align="center">
Document memorable moments and keep your travel experiences organized.
</p>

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
- **Weather, currency and maps** come straight from Open-Meteo, Frankfurter and Leaflet/OpenStreetMap in the browser.

## Project layout

```text
www/
  index.html            markup only
  css/app.css           styles, themes, print and mobile layout
  js/i18n.js            Turkish and English strings
  js/destinations.js    destination data and starter plans
  js/state.js           trip state and local storage
  js/render.js          day tickets, timeline and activity cards
  js/ai-planner.js      AI itinerary dialog and backend detection
  js/...                documents, archive, journal, currency, weather, map, PDF export
  js/main.js            startup
server/
  index.js              process entry point and graceful shutdown
  app.js                routes: /api/health, /api/ai-itinerary, static files
  lib/itinerary.js      request validation, prompt and model output validation
  lib/places.js         OpenStreetMap place lookup
  lib/rate-limit.js     per-client AI request limit
  lib/static.js         static file serving with content types and safe paths
test/                   node:test suites with a fake upstream (no network needed)
android/                Capacitor Android project
```

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Status, uptime and whether the AI planner is configured. |
| `POST` | `/api/ai-itinerary` | Builds a day-by-day plan from verified places. Returns `400` for invalid input, `413` for oversized bodies, `429` when rate limited, `502` for upstream errors and `503` when no key is configured. |

The app checks `/api/health` on startup and only shows **AI ile Oluştur** when the AI planner is available.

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

# Highlights

- Responsive Web Application
- Native Android Application
- Shared Web & Mobile Codebase
- Interactive Maps
- Weather Forecast Integration
- Currency Converter
- Travel Planner
- Roman-inspired visual style
- Modern Responsive Design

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
