// No secret belongs in this file. Set only the deployed backend URL for Capacitor builds.
window.ITINERARIUM_API_URL = '';
// Free CARTO basemaps key (https://carto.com/basemaps/apikey/). It is a public, referrer-scoped key, not a secret.
window.ITINERARIUM_CARTO_KEY = '';
// Accounts and shared trips (Supabase). Both values are public: the anon key only allows what the row level
// security rules in supabase/migrations permit. Leave them empty to ship without accounts (guest mode only).
window.ITINERARIUM_SUPABASE_URL = '';
window.ITINERARIUM_SUPABASE_ANON_KEY = '';
// Google sign-in: the *Web* OAuth client ID from Google Cloud (also entered in Supabase > Auth > Google).
window.ITINERARIUM_GOOGLE_WEB_CLIENT_ID = '';
