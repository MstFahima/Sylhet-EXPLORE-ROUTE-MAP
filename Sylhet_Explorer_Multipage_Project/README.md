# Sylhet Explorer — Multi-page Project

A responsive tourism and travel-planning website for Sylhet, Bangladesh. This version uses **separate HTML pages**: clicking Destinations opens `destinations.html`, and selecting a destination opens `destination.html?id=jaflong` (or another destination ID). Navigation does not jump to sections on the homepage.

## Pages included
- `index.html` — Home
- `destinations.html` — Searchable and filterable destination directory
- `destination.html?id=...` — Individual destination detail page
- `food.html` — Sylheti food guide
- `map.html` — Leaflet map with destination markers
- `weather.html` — Current weather from Open-Meteo
- `planner.html` — Itinerary and estimated cost calculator
- `saved.html` — Saved destinations and trips
- `account.html` — Sign in / registration
- `contact.html` — Contact form
- `admin.html` — Admin content management starter page

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Start a local server (recommended): `python -m http.server 8000`
4. Visit `http://localhost:8000`.

You can also use the VS Code Live Server extension. Do not open pages as `file://` when testing API or authentication features.

## Supabase setup
1. Create a Supabase project.
2. Open `supabase/schema.sql` in the Supabase SQL Editor and run it.
3. In `app-multipage.js`, add your Supabase Project URL and anon/public key to `SUPABASE_URL` and `SUPABASE_ANON_KEY`.
4. Configure your Supabase Auth site URL and redirect URLs for local development and your deployed domain.
5. Register an account. To grant admin access to your own account, run this in Supabase SQL Editor after registration (replace the email):
   `update public.profiles set role = 'admin' where email = 'you@example.com';`
6. Never put a Supabase service-role key in frontend code.

## Notes
- Supabase is optional for previewing the public pages. The destination, food, map, weather and basic trip calculator pages work without it.
- Weather needs an internet connection and uses the Open-Meteo API.
- Map tiles use OpenStreetMap through Leaflet.
- When Supabase is not configured, submitted contact messages and draft trip saves are kept only in the current browser's local storage; this is demo behaviour, not cross-device storage.
- Estimated trip costs are illustrative and not live quotes.
- The included admin page is a protected starter workflow; configure Supabase policies and verify all CRUD operations before production use.

## Visual design update
The homepage now uses a travel-discovery layout inspired by the supplied reference: bright white navigation, ocean-blue photo hero, orange search button, multi-field trip search and a five-card featured destinations row. The selected duration and budget are carried into the trip planner as initial preferences.

## Corrected Hazrat Shahjalal Dargah image
The destination card no longer uses the unrelated Makkah/Kaaba stock image. It now points to a photograph specifically identified as Hazrat Shahjalal Dargah, Sylhet, Bangladesh, by Rafidh Hasan Arnab, via Wikimedia Commons (CC BY-SA 4.0). Image source: https://commons.wikimedia.org/wiki/File:Hajrat_Shahjalal_Dargah,_Sylhet,_Bangladesh.jpg.

Homepage hero and Jaflong card use a Sylhet/Jaflong river landscape photograph hosted by Unsplash (photo ID 1643001607577-0a0332e79aab). Image source: https://unsplash.com/photos/a-body-of-water-surrounded-by-trees-and-rocks-9UqzeQYkCgg

## Inner-page photo banners
All inner pages now have scenic photographic banners with a consistent dark-blue overlay and readable white headings. Food, map, weather, planner, saved trips, contact and admin pages use different topic-appropriate banner images; the destinations page has its own scenic destination banner.
