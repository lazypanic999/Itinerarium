// No secret belongs in this file. Set only the deployed backend URL for Capacitor builds.
window.ITINERARIUM_API_URL = '';
// Free CARTO basemaps key (https://carto.com/basemaps/apikey/). It is a public, referrer-scoped key, not a secret.
window.ITINERARIUM_CARTO_KEY = '';
// Accounts and shared trips (Supabase). Both values are public: the anon key only allows what the row level
// security rules in supabase/migrations permit. Leave them empty to ship without accounts (guest mode only).
window.ITINERARIUM_SUPABASE_URL = 'https://ffepowihapszxuwthrrn.supabase.co';
window.ITINERARIUM_SUPABASE_ANON_KEY = 'sb_publishable_jG3uObU_8med6s4Mg4WjMg_u4DIpX7b';
// Google sign-in: the *Web* OAuth client ID from Google Cloud (also entered in Supabase > Auth > Google).
window.ITINERARIUM_GOOGLE_WEB_CLIENT_ID = '681342114993-i57dm29uk1bp6rr4folh52s7u3mpj283.apps.googleusercontent.com';
