# Sylhet Explorer — Multi-page Project

A responsive tourism and travel-planning website for Sylhet, Bangladesh. This version uses **separate HTML pages**: clicking Destinations opens `destinations.html`, and selecting a destination opens `destination.html?id=jaflong` (or another destination ID). Navigation does not jump to sections on the homepage.

## Pages included
- `index.html` — Home
- `destinations.html` — Searchable and filterable destination directory
- `destination.html?id=...` — Individual destination detail page
- `food.html` — Sylheti food guide
- `map.html` — Leaflet map with a marker and popup for every destination, plus Google Maps links
- `weather.html` — Current weather from Open-Meteo
- `planner.html` — Itinerary and estimated cost calculator
- `saved.html` — Saved destinations and trips
- `signin.html` / `register.html` — Sign in and registration
- `forgot-password.html` / `reset-password.html` — Password recovery by email
- `account.html` — Profile, password change and sign out (signed-in users)
- `contact.html` — Contact form
- `admin.html` — Admin: add, edit and delete destinations and foods; review messages

## Run locally
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Start a local server (recommended): `python -m http.server 8000`
4. Visit `http://localhost:8000`.

You can also use the VS Code Live Server extension. Do not open pages as `file://` when testing API or authentication features.

## Supabase setup
The project URL and publishable key are already set at the top of `app-multipage.js`.

1. In the Supabase SQL Editor run `supabase/schema.sql` (skip if already done), then `supabase/update-01.sql` and `supabase/update-02.sql`.
2. In Authentication → URL Configuration, set the Site URL to where the site runs (for example `http://localhost:8000`) and add `http://localhost:8000/**` to the Redirect URLs. Do the same for your deployed domain.
3. Emails: Supabase's built-in email service is for testing only. It has a very low hourly limit and may deliver only to members of your Supabase team. For real visitors set up custom SMTP. For a classroom demo you can instead turn off "Confirm email" in the Email provider settings; password reset still needs working email.
4. Register an account on the site, then make it an administrator in the SQL Editor:
   `update public.profiles set role = 'admin' where email = 'you@example.com';`
5. Never put a Supabase service-role / secret key in frontend code.

## Deploy on Netlify
1. Push to GitHub. In Netlify choose **Add new site → Import an existing project** and select the repository. `netlify.toml` in the repository root already points Netlify at this folder; there is no build command.
2. In Supabase, Authentication → URL Configuration, set the Site URL to your Netlify address and add `https://YOUR-SITE.netlify.app/**` to the Redirect URLs.

## Notes
- Destinations, foods, favourites, trips, contact messages and accounts are stored in Supabase. Row-level security limits trips and favourites to their owner and admin changes to administrators.
- If the database cannot be reached, public pages show the built-in guide from `app-multipage.js` with a message.
- Trips saved while signed out stay in that browser. After signing in, use "Move these to my account" on the Saved page.
- Weather uses Open-Meteo; the map uses Leaflet with OpenStreetMap. Both need an internet connection.
- Estimated trip costs are illustrative and not live quotes.

## Visual design update
The homepage now uses a travel-discovery layout inspired by the supplied reference: bright white navigation, ocean-blue photo hero, orange search button, multi-field trip search and a five-card featured destinations row. The selected duration and budget are carried into the trip planner as initial preferences.

## Corrected Hazrat Shahjalal Dargah image
The destination card no longer uses the unrelated Makkah/Kaaba stock image. It now points to a photograph specifically identified as Hazrat Shahjalal Dargah, Sylhet, Bangladesh, by Rafidh Hasan Arnab, via Wikimedia Commons (CC BY-SA 4.0). Image source: https://commons.wikimedia.org/wiki/File:Hajrat_Shahjalal_Dargah,_Sylhet,_Bangladesh.jpg.

Homepage hero and Jaflong card use a Sylhet/Jaflong river landscape photograph hosted by Unsplash (photo ID 1643001607577-0a0332e79aab). Image source: https://unsplash.com/photos/a-body-of-water-surrounded-by-trees-and-rocks-9UqzeQYkCgg

## Inner-page photo banners
All inner pages now have scenic photographic banners with a consistent dark-blue overlay and readable white headings. Food, map, weather, planner, saved trips, contact and admin pages use different topic-appropriate banner images; the destinations page has its own scenic destination banner.
