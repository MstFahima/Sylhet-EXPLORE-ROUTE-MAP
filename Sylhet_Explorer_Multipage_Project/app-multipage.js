// Sylhet Explorer multi-page application.
// Only the public "publishable" (anon) key belongs here. Never use a service_role / secret key.
const SUPABASE_URL = "https://scpljjzfqnujbsbkioxt.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_phz8efb5oy9x_TC2Y-_f1Q_wKksOxxw";
const sb = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

// Shown only when the database cannot be reached, so public pages are never blank.
const fallbackDestinations = [
  { id: "ratargul", name: "Ratargul Swamp Forest", category: "Nature", region: "Gowainghat", description: "Glide through a rare freshwater swamp forest surrounded by lush green trees.", best_time: "June to September for the flooded forest experience", nearby: "Gowainghat and local river routes", image_url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85", latitude: 25.005, longitude: 91.981, estimated_cost: 900 },
  { id: "jaflong", name: "Jaflong", category: "Nature", region: "Gowainghat", description: "A scenic landscape of hills, river stones and the flowing Dawki River.", best_time: "October to April", nearby: "Dawki border area and tea gardens", image_url: "https://images.unsplash.com/photo-1643001607577-0a0332e79aab?auto=format&fit=crop&w=1200&q=85", latitude: 25.166, longitude: 92.018, estimated_cost: 1200 },
  { id: "bisanakandi", name: "Bisanakandi", category: "Water", region: "Gowainghat", description: "Where mountain streams meet clear water and layers of stone create a natural wonder.", best_time: "Monsoon season for flowing streams; check local conditions", nearby: "Gowainghat countryside", image_url: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=85", latitude: 25.184, longitude: 91.876, estimated_cost: 1400 },
  { id: "lalakhal", name: "Lalakhal", category: "Water", region: "Jaintiapur", description: "Take a boat ride across striking blue-green water framed by green hills.", best_time: "November to March for clearer water", nearby: "Jaintiapur", image_url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85", latitude: 25.122, longitude: 92.126, estimated_cost: 1100 },
  { id: "malnicherra", name: "Malnicherra Tea Estate", category: "Nature", region: "Sylhet Sadar", description: "Wander through rolling tea gardens at one of the region's historic estates.", best_time: "Throughout the year; confirm visitor access locally", nearby: "Sylhet city", image_url: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1200&q=85", latitude: 24.899, longitude: 91.878, estimated_cost: 500 },
  { id: "shahjalal", name: "Hazrat Shahjalal Dargah", category: "Culture", region: "Sylhet City", description: "Visit the actual Hazrat Shahjalal Dargah complex in Sylhet, with its historic shrine buildings and courtyard.", best_time: "Throughout the year; be respectful of local customs", nearby: "Dargah Mahalla and Sylhet city centre", image_url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Hajrat_Shahjalal_Dargah%2C_Sylhet%2C_Bangladesh.jpg/960px-Hajrat_Shahjalal_Dargah%2C_Sylhet%2C_Bangladesh.jpg", latitude: 24.894, longitude: 91.868, estimated_cost: 300 },
  { id: "tanguar", name: "Tanguar Haor", category: "Water", region: "Sunamganj", description: "Experience vast wetlands, migratory birds and peaceful boat journeys.", best_time: "Monsoon for water journeys; winter for migratory birds", nearby: "Sunamganj", image_url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85", latitude: 25.117, longitude: 91.064, estimated_cost: 2200 },
  { id: "sreemangal", name: "Sreemangal Tea Country", category: "Nature", region: "Moulvibazar", description: "Explore green tea slopes, forest trails and the quiet beauty of the countryside.", best_time: "October to March", nearby: "Lawachara National Park and tea estates", image_url: "https://images.unsplash.com/photo-1511537190424-bbbab87ac5eb?auto=format&fit=crop&w=1200&q=85", latitude: 24.306, longitude: 91.729, estimated_cost: 1800 }
];
const fallbackFoods = [
  { name: "Seven-layer tea", description: "A colourful local tea experience, with distinct layers poured into one glass.", tag: "A SYLHET ORIGINAL", image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=85" },
  { name: "Shatkora beef", description: "A fragrant Sylheti curry with the distinctive citrusy flavour of shatkora.", tag: "LOCAL CLASSIC", image_url: "https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=85" },
  { name: "Akni", description: "A comforting aromatic rice dish, often cooked with meat and warming spices.", tag: "COMFORT FOOD", image_url: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85" },
  { name: "Pitha", description: "Traditional homemade rice cakes enjoyed in different shapes and flavours.", tag: "TRADITIONAL", image_url: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=85" },
  { name: "Local citrus", description: "Taste the region's distinctive citrus fruits, including the famous shatkora.", tag: "FRESH & LOCAL", image_url: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=800&q=85" },
  { name: "Tea garden snacks", description: "Take a slow break with fresh tea and simple local snacks among the gardens.", tag: "SLOW MOMENTS", image_url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=85" }
];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => "৳ " + Math.round(Number(n) || 0).toLocaleString("en-BD");
const get = (k, d = []) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const param = name => new URLSearchParams(location.search).get(name) || "";
const LOCAL_TRIPS = "sx_demo_trips";
const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

let destinations = fallbackDestinations, foods = fallbackFoods;
let user = null, favIds = new Set(), activeFilter = "All";

/* ---------- Shared helpers ---------- */
function toast(message) {
  const el = $("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 3200);
}
function setStatus(id, message, ok = false) {
  const el = $(id);
  if (!el) return;
  el.textContent = message;
  el.classList.toggle("ok", ok);
}
function errorText(error) {
  const code = error?.code, msg = error?.message || "Something went wrong. Please try again.";
  if (code === "invalid_credentials") return "Incorrect email or password.";
  if (code === "email_not_confirmed") return "Please confirm your email first. Check your inbox for the link.";
  if (code === "user_already_exists") return "An account with this email already exists. Please sign in.";
  if (code === "over_email_send_rate_limit") return "Too many emails were requested. Please wait a while and try again.";
  if (code === "23503" && /user_id/.test(msg)) return "Your account has no profile row yet. Run supabase/update-01.sql in the Supabase SQL Editor.";
  if (/failed to fetch|networkerror|load failed/i.test(msg)) return "Cannot reach the server. Check your internet connection and try again.";
  return msg;
}
// Runs an async action with the button disabled, so a double click cannot submit twice.
async function busy(button, action) {
  if (button?.disabled) return;
  if (button) button.disabled = true;
  try { return await action(); }
  finally { if (button) button.disabled = false; }
}
function onSubmit(form, statusId, action) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    busy(form.querySelector("button:not([type=button])"), async () => {
      setStatus(statusId, "");
      if (!sb) { setStatus(statusId, "Cannot load the Supabase library. Check your internet connection."); return; }
      try { await action(new FormData(form)); }
      catch (error) { setStatus(statusId, errorText(error)); }
    });
  });
}
// Throws on a Supabase error, otherwise returns the data.
async function run(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}
function currentPage() {
  const p = location.pathname.split("/").pop() || "index";
  return p.replace(/\.html$/, "");
}
const pageUrl = page => new URL(page, location.href.split(/[?#]/)[0]).href;
// Only ever return to one of this site's own pages after sign-in.
function nextPage() {
  const next = param("next");
  return /^[a-z-]+\.html(\?[^#]*)?$/i.test(next) ? next : "account.html";
}
const signinUrl = () => "signin.html?next=" + encodeURIComponent(currentPage() + ".html" + location.search);
// Finds by database id, and also accepts the old short ids such as "jaflong".
function findDestination(id) {
  const direct = destinations.find(d => String(d.id) === String(id));
  if (direct) return direct;
  const old = fallbackDestinations.find(d => d.id === id);
  return old && destinations.find(d => d.name === old.name);
}

/* ---------- Backend loading ---------- */
async function loadContent(table, fallback) {
  try {
    if (!sb) throw new Error("Supabase library not loaded");
    return await run(sb.from(table).select("*").order("created_at").order("name").abortSignal(AbortSignal.timeout(10000)));
  } catch (error) {
    console.error(`Could not load ${table} from Supabase:`, error);
    toast("Live content is unavailable. Showing the built-in guide.");
    return fallback;
  }
}
async function loadFavourites() {
  if (!user) return;
  try {
    favIds = new Set((await run(sb.from("favourites").select("destination_id").eq("user_id", user.id))).map(f => f.destination_id));
  } catch (error) { toast(errorText(error)); }
}
async function toggleFavourite(id) {
  if (!user) { location.href = signinUrl(); return; }
  if (!UUID.test(id)) { toast("Favourites are unavailable while offline."); return; }
  try {
    if (favIds.has(id)) {
      await run(sb.from("favourites").delete().eq("user_id", user.id).eq("destination_id", id));
      favIds.delete(id);
      toast("Removed from your favourites.");
    } else {
      await run(sb.from("favourites").upsert({ user_id: user.id, destination_id: id }, { onConflict: "user_id,destination_id", ignoreDuplicates: true }));
      favIds.add(id);
      toast("Saved to your favourites.");
    }
  } catch (error) { toast(errorText(error)); }
  document.querySelectorAll("[data-fav]").forEach(paintHeart);
}
function paintHeart(b) {
  const saved = favIds.has(b.dataset.fav);
  b.classList.toggle("saved", saved);
  b.setAttribute("aria-pressed", saved);
  b.textContent = b.classList.contains("heart-text") ? (saved ? "♥ Saved" : "♡ Save") : (saved ? "♥" : "♡");
}

/* ---------- Public pages ---------- */
function cardHtml(d) {
  const url = "destination.html?id=" + encodeURIComponent(d.id), saved = favIds.has(d.id);
  return `<article class="card"><div class="card-photo"><a href="${url}"><img loading="lazy" src="${esc(d.image_url)}" alt="${esc(d.name)}"></a><span class="tag">${esc(d.category)}</span><button class="heart${saved ? " saved" : ""}" type="button" data-fav="${esc(d.id)}" aria-pressed="${saved}" aria-label="Save ${esc(d.name)}">${saved ? "♥" : "♡"}</button></div><div class="card-body"><h3>${esc(d.name)}</h3><p>${esc(d.description)}</p><div class="card-foot"><span>⌖ ${esc(d.region)}</span><a href="${url}">Explore ↗</a></div></div></article>`;
}
function renderCards(targetId, items) {
  $(targetId).innerHTML = items.map(cardHtml).join("") || "<p>No destinations match your search.</p>";
}
function renderFoods(targetId, items) {
  $(targetId).innerHTML = items.map(f => `<article class="food-card"><img loading="lazy" src="${esc(f.image_url)}" alt="${esc(f.name)}"><div><h3>${esc(f.name)}</h3><p>${esc(f.description)}</p><small>${esc(f.tag)}</small></div></article>`).join("");
}
function initHome() {
  renderCards("homeFeatured", destinations.slice(0, 5));
  renderFoods("homeFoods", foods.slice(0, 3));
  $("quickLocation").insertAdjacentHTML("beforeend", destinations.map(d => `<option>${esc(d.name)}</option>`).join(""));
  $("quickSearch").addEventListener("submit", e => {
    e.preventDefault();
    set("sx_search_preferences", { duration: $("quickDuration").value, budget: $("quickBudget").value });
    const params = new URLSearchParams();
    if ($("quickLocation").value) params.set("q", $("quickLocation").value);
    if ($("quickType").value) params.set("type", $("quickType").value);
    location.href = "destinations.html" + (params.toString() ? "?" + params : "");
  });
}
function initDestinations() {
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const filter = () => {
    const q = $("destinationSearch").value.toLowerCase().trim();
    const list = destinations.filter(d => (activeFilter === "All" || d.category === activeFilter) && (!q || `${d.name} ${d.region} ${d.description}`.toLowerCase().includes(q)));
    buttons.forEach(b => b.classList.toggle("active", b.dataset.filter === activeFilter));
    $("destinationCount").textContent = `${list.length} PLACES`;
    renderCards("destinationCards", list);
  };
  $("destinationSearch").value = param("q");
  if (buttons.some(b => b.dataset.filter === param("type"))) activeFilter = param("type");
  $("destinationSearch").addEventListener("input", filter);
  buttons.forEach(b => b.addEventListener("click", () => { activeFilter = b.dataset.filter; filter(); }));
  filter();
}
function initDestinationDetail() {
  const root = $("destinationDetail"), d = findDestination(param("id"));
  if (!d) {
    root.innerHTML = '<h2>Destination not found</h2><p>It may have been removed.</p><a class="btn" href="destinations.html">All destinations</a>';
    return;
  }
  document.title = `${d.name} | Sylhet Explorer`;
  const id = encodeURIComponent(d.id);
  root.innerHTML = `<div class="detail-hero"><img src="${esc(d.image_url)}" alt="${esc(d.name)}"><div class="detail-copy"><div class="eyebrow">${esc(d.category)} · ${esc(d.region)}</div><h1>${esc(d.name)}</h1><p>${esc(d.description)}</p><div class="detail-facts"><div class="detail-fact"><b>Best time to visit</b>${esc(d.best_time || "Check locally")}</div><div class="detail-fact"><b>Nearby attractions</b>${esc(d.nearby || d.region)}</div><div class="detail-fact"><b>Indicative cost</b>${money(d.estimated_cost)} per traveller</div><div class="detail-fact"><b>Location</b>${esc(d.region)}, Sylhet Division</div></div><a class="btn" href="planner.html?add=${id}">Add to a trip plan →</a> <button class="outline-btn heart-text" type="button" data-fav="${esc(d.id)}"></button> <a class="underlink" href="map.html?place=${id}">View map →</a></div></div><div class="section-head detail-more"><div><div class="eyebrow">KEEP EXPLORING</div><h2>More places to <em>discover.</em></h2></div><a href="destinations.html">All destinations ↗</a></div><div class="cards">${destinations.filter(x => x !== d).slice(0, 3).map(cardHtml).join("")}</div>`;
  root.querySelectorAll("[data-fav]").forEach(paintHeart);
}
function initMap() {
  // Google's embed needs no API key. It shows one place at a time, searched by name.
  // Names Google does not know as a place need a different search text here.
  const searchNames = { "Sreemangal Tea Country": "Sreemangal" };
  const search = d => [searchNames[d.name] || d.name, d.region, "Sylhet Division, Bangladesh"].filter(Boolean).join(", ");
  // Replacing the frame's address this way keeps the browser's Back button working.
  const load = (query, zoom) => $("map").contentWindow.location.replace(`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`);
  // Always send a starting point. Without one, Google guesses it from the internet
  // connection, which in Bangladesh is often Dhaka.
  let origin = "Sylhet, Bangladesh", selected = null;
  const setDirections = d => {
    $("mapDirections").href = "https://www.google.com/maps/dir/?api=1&origin=" + encodeURIComponent(origin) + "&destination=" + encodeURIComponent(search(d));
  };
  const show = d => {
    selected = d;
    load(search(d), 13);
    setDirections(d);
    $("mapDirections").hidden = false;
    document.querySelectorAll("[data-map]").forEach(b => b.classList.toggle("active", b.dataset.map === String(d.id)));
  };
  $("mapPlaces").innerHTML = destinations.map(d => `<button class="map-place" type="button" data-map="${esc(d.id)}">${esc(d.name)} <span>↗</span></button>`).join("");
  $("mapPlaces").addEventListener("click", e => {
    const b = e.target.closest("[data-map]");
    if (b) show(findDestination(b.dataset.map));
  });
  const locate = $("useLocation");
  setStatus("locationStatus", "Directions start from Sylhet city.", true);
  locate.onclick = () => busy(locate, async () => {
    setStatus("locationStatus", "Finding your location…", true);
    try {
      if (!navigator.geolocation) throw new Error("not supported");
      const { coords } = await new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: true, timeout: 15000 }));
      // Computers without GPS may only report the city of the internet provider.
      if (coords.accuracy > 5000) {
        setStatus("locationStatus", `Your device only gave a rough guess (within ${Math.round(coords.accuracy / 1000)} km), so directions still start from Sylhet city. Try a phone with GPS and Wi-Fi on.`);
        return;
      }
      origin = `${coords.latitude},${coords.longitude}`;
      if (selected) setDirections(selected);
      else load(origin, 15);
      setStatus("locationStatus", `Directions now start from your location (accurate to about ${Math.round(coords.accuracy)} m).`, true);
    } catch (error) {
      setStatus("locationStatus", error.code === 1
        ? "Location is blocked. Allow it for this site in your browser, then try again. Directions start from Sylhet city."
        : "Your location could not be found. Directions start from Sylhet city.");
    }
  });
  const wanted = findDestination(param("place"));
  if (wanted) show(wanted);
  else load("Sylhet Division, Bangladesh", 8);
}
function initWeather() {
  $("weatherLocation").insertAdjacentHTML("beforeend", destinations.filter(d => d.latitude != null && d.longitude != null).map(d => `<option value="${esc(d.latitude)},${esc(d.longitude)}">${esc(d.name)}</option>`).join(""));
  let latest = 0;
  async function load() {
    const request = ++latest, select = $("weatherLocation"), [lat, lng] = select.value.split(",").map(Number);
    $("weatherPlaceName").textContent = select.selectedOptions[0].text.toUpperCase() + ", BANGLADESH";
    $("weatherUpdated").textContent = "Fetching current conditions…";
    try {
      const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,wind_speed_10m&timezone=Asia%2FDhaka`);
      if (!r.ok) throw new Error("Weather service unavailable");
      const c = (await r.json()).current;
      if (request !== latest) return; // a newer location was chosen meanwhile
      $("temp").textContent = Math.round(c.temperature_2m) + "°";
      $("feels").textContent = Math.round(c.apparent_temperature) + "°";
      $("wind").textContent = Math.round(c.wind_speed_10m) + " km/h";
      $("humidity").textContent = c.relative_humidity_2m + "%";
      $("condition").textContent = c.precipitation > 0 ? "Rain or showers possible" : (c.is_day ? "Daytime conditions" : "Night-time conditions");
      $("weatherIcon").textContent = c.precipitation > 0 ? "☂" : (c.is_day ? "☀" : "☾");
      $("weatherUpdated").textContent = "Updated: " + c.time.replace("T", " ") + " (Bangladesh time)";
    } catch (error) {
      if (request !== latest) return;
      ["temp", "feels"].forEach(id => { $(id).textContent = "--°"; });
      $("wind").textContent = "-- km/h";
      $("humidity").textContent = "--%";
      $("condition").textContent = "Weather data is temporarily unavailable.";
      $("weatherUpdated").textContent = errorText(error);
    }
  }
  $("refreshWeather").onclick = load;
  $("weatherLocation").onchange = load;
  load();
}
function initContact() {
  const form = $("contactForm");
  const prefill = () => {
    if (!user) return;
    form.elements.name.value = user.user_metadata?.full_name || "";
    form.elements.email.value = user.email;
  };
  prefill();
  onSubmit(form, "contactStatus", async f => {
    const row = Object.fromEntries(["name", "email", "message"].map(k => [k, f.get(k).trim()]));
    if (!row.name || !row.message) throw new Error("Please enter your name and a message.");
    await run(sb.from("contact_messages").insert(row));
    form.reset();
    prefill();
    setStatus("contactStatus", "Thank you. Your message has been submitted.", true);
  });
}

/* ---------- Trip planner and saved items ---------- */
async function initPlanner() {
  const prefs = get("sx_search_preferences", {}), form = $("tripForm"), saveBtn = $("saveTrip");
  let trip = null, editingId = null;
  if (prefs.duration) $("tripDays").value = { "1 day": 1, "2–3 days": 2 }[prefs.duration] || 4;
  if (prefs.budget) $("travelStyle").value = prefs.budget.toLowerCase();
  const date = new Date();
  date.setDate(date.getDate() + 7);
  $("tripDate").value = date.toISOString().slice(0, 10);
  $("tripPlaces").innerHTML = destinations.map(d => `<option value="${esc(d.id)}">${esc(d.name)}</option>`).join("");
  const selectPlaces = ids => {
    const wanted = new Set(ids.map(id => String(findDestination(id)?.id)));
    [...$("tripPlaces").options].forEach(o => { o.selected = wanted.has(o.value); });
  };
  function calculate() {
    const places = [...$("tripPlaces").selectedOptions].map(o => findDestination(o.value));
    if (!places.length) { toast("Please choose at least one destination."); return false; }
    const days = Math.max(1, Number($("tripDays").value) || 1), travellers = Math.max(1, Number($("travellers").value) || 1), style = $("travelStyle").value;
    const total = Math.round((places.reduce((sum, d) => sum + d.estimated_cost, 0) + days * 700) * travellers * { budget: 1, comfort: 1.6, premium: 2.5 }[style]);
    trip = { name: $("tripName").value.trim() || "My Sylhet trip", start_date: $("tripDate").value || null, travellers, days, travel_style: style, place_ids: places.map(d => String(d.id)), estimated_total: total };
    $("previewName").textContent = trip.name;
    $("previewMeta").textContent = `${travellers} travellers · ${days} days · ${style}`;
    $("itinerary").innerHTML = places.map((d, i) => `<div class="itinerary-row"><b>${String(i + 1).padStart(2, "0")}</b><span>${esc(d.name)}</span><small>${esc(d.region)}</small></div>`).join("");
    $("totalCost").textContent = money(total);
    $("perPerson").textContent = money(total / travellers) + " / person";
    return true;
  }
  form.addEventListener("submit", e => { e.preventDefault(); calculate(); });
  saveBtn.onclick = () => busy(saveBtn, async () => {
    // Recalculate so that what is saved always matches the form.
    if (!form.reportValidity() || !calculate()) return;
    if (!user) {
      set(LOCAL_TRIPS, [trip, ...get(LOCAL_TRIPS)]);
      toast("Saved on this device only. Sign in to keep it in your account.");
      return;
    }
    try {
      if (editingId) {
        const rows = await run(sb.from("trips").update(trip).eq("id", editingId).select("id"));
        if (!rows.length) throw new Error("This trip no longer exists.");
        toast("Trip updated.");
      } else {
        editingId = (await run(sb.from("trips").insert({ ...trip, user_id: user.id }).select("id").single())).id;
        saveBtn.textContent = "♡ Update this trip";
        toast("Trip saved to your account.");
      }
    } catch (error) { toast(errorText(error)); }
  });
  if (param("add")) selectPlaces([param("add")]);
  if (param("trip")) {
    if (!user) { location.replace(signinUrl()); return; }
    try {
      const t = UUID.test(param("trip")) && await run(sb.from("trips").select("*").eq("id", param("trip")).maybeSingle());
      if (!t) { toast("That trip was not found."); return; }
      editingId = t.id;
      $("tripName").value = t.name;
      $("tripDate").value = t.start_date || "";
      $("travellers").value = t.travellers;
      $("tripDays").value = t.days;
      $("travelStyle").value = t.travel_style;
      selectPlaces(t.place_ids);
      saveBtn.textContent = "♡ Update this trip";
      calculate();
    } catch (error) { toast(errorText(error)); }
  }
}
async function initSaved() {
  const root = $("savedPageContent");
  const tripRow = (t, actions) => `<div class="saved-row"><div><b>${esc(t.name)}</b><small>${esc([t.start_date, `${t.days} days`, `${t.travellers} travellers`, t.place_ids.map(id => findDestination(id)?.name).filter(Boolean).join(", ")].filter(Boolean).join(" · "))}</small></div><span class="row-actions">${money(t.estimated_total)} ${actions}</span></div>`;
  async function render() {
    const local = get(LOCAL_TRIPS);
    let trips = [];
    if (user) {
      try { trips = await run(sb.from("trips").select("*").order("created_at", { ascending: false })); }
      catch (error) { root.innerHTML = `<p class="status">${esc(errorText(error))}</p>`; return; }
    }
    const favs = destinations.filter(d => favIds.has(d.id));
    root.innerHTML = `<div class="saved-section">${user ? `<h2>Favourite destinations</h2><div class="saved-cards">${favs.map(d => `<article class="saved-card"><img src="${esc(d.image_url)}" alt=""><h3>${esc(d.name)}</h3><a href="destination.html?id=${encodeURIComponent(d.id)}">View destination →</a><p><button class="outline-btn" type="button" data-unfav="${esc(d.id)}">Remove</button></p></article>`).join("") || "<p>No favourite destinations saved yet.</p>"}</div><h2>Saved trips</h2>${trips.map(t => tripRow(t, `<a href="planner.html?trip=${t.id}">View / edit</a><button type="button" data-delete-trip="${t.id}">Delete</button>`)).join("") || "<p>No saved trips yet.</p>"}` : `<p>Sign in to view your saved destinations and trips.</p><a class="btn" href="${esc(signinUrl())}">Sign in</a> <a class="outline-btn" href="register.html">Register</a>`}${local.length ? `<h2>Trips on this device</h2>${local.map((t, i) => tripRow(t, `<button type="button" data-delete-local="${i}">Delete</button>`)).join("")}${user ? '<p><button class="btn" type="button" id="importTrips">Move these to my account</button></p>' : ""}` : ""}</div>`;
  }
  root.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    busy(b, async () => {
      try {
        if (b.dataset.unfav) await toggleFavourite(b.dataset.unfav);
        else if (b.dataset.deleteTrip) {
          if (!confirm("Delete this trip?")) return;
          await run(sb.from("trips").delete().eq("id", b.dataset.deleteTrip));
        } else if (b.dataset.deleteLocal) set(LOCAL_TRIPS, get(LOCAL_TRIPS).filter((_, i) => i !== Number(b.dataset.deleteLocal)));
        else if (b.id === "importTrips") {
          // Old device trips may hold short ids, so convert them to database ids first.
          await run(sb.from("trips").insert(get(LOCAL_TRIPS).map(t => ({ name: t.name, start_date: t.start_date || null, travellers: t.travellers, days: t.days, travel_style: t.travel_style, estimated_total: t.estimated_total, place_ids: t.place_ids.map(id => String(findDestination(id)?.id ?? id)), user_id: user.id }))));
          localStorage.removeItem(LOCAL_TRIPS);
          toast("Trips moved to your account.");
        }
        await render();
      } catch (error) { toast(errorText(error)); }
    });
  });
  await render();
}

/* ---------- Accounts ---------- */
function setupResend(getEmail) {
  const b = $("resendBtn");
  b.onclick = () => busy(b, async () => {
    const { error } = await sb.auth.resend({ type: "signup", email: getEmail(), options: { emailRedirectTo: pageUrl("signin.html") } });
    setStatus("authStatus", error ? errorText(error) : "Confirmation email sent. Please check your inbox.", !error);
  });
  return () => { b.hidden = false; };
}
function keepNextLinks() {
  if (param("next")) document.querySelectorAll("[data-keep-next]").forEach(a => { a.href += "?next=" + encodeURIComponent(param("next")); });
}
function initSignin(linkError) {
  if (user) { location.replace(nextPage()); return; }
  keepNextLinks();
  const form = $("signinForm"), showResend = setupResend(() => form.elements.email.value);
  if (linkError) setStatus("authStatus", linkError);
  onSubmit(form, "authStatus", async f => {
    const { error } = await sb.auth.signInWithPassword({ email: f.get("email"), password: f.get("password") });
    if (error) {
      if (error.code === "email_not_confirmed") showResend();
      throw error;
    }
    location.replace(nextPage());
  });
}
// Used by Register, Reset password and My account.
function checkPasswords(f) {
  const password = f.get("password"), missing = [];
  if (password.length < 8) missing.push("at least 8 characters");
  if (!/[A-Z]/.test(password)) missing.push("a capital letter");
  if (!/[0-9]/.test(password)) missing.push("a number");
  if (!/[^A-Za-z0-9\s]/.test(password)) missing.push("a symbol such as @ or #");
  if (missing.length) throw new Error("Your password still needs: " + missing.join(", ") + ".");
  if (f.get("password") !== f.get("confirm")) throw new Error("The two passwords do not match.");
}
function initRegister() {
  if (user) { location.replace(nextPage()); return; }
  keepNextLinks();
  const form = $("registerForm");
  let email = "";
  const showResend = setupResend(() => email);
  onSubmit(form, "authStatus", async f => {
    checkPasswords(f);
    const full_name = f.get("full_name").trim();
    if (!full_name) throw new Error("Please enter your full name.");
    email = f.get("email");
    const data = await run(sb.auth.signUp({ email, password: f.get("password"), options: { data: { full_name }, emailRedirectTo: pageUrl("signin.html") } }));
    if (data.session) { location.replace(nextPage()); return; }
    // With email confirmation on, Supabase reports an existing address as a user without identities.
    if (data.user?.identities?.length === 0) throw { code: "user_already_exists" };
    form.reset();
    showResend();
    setStatus("authStatus", `Account created. Open the confirmation link sent to ${email}, then sign in.`, true);
  });
}
function initForgot(linkError) {
  if (linkError) setStatus("authStatus", linkError);
  onSubmit($("forgotForm"), "authStatus", async f => {
    await run(sb.auth.resetPasswordForEmail(f.get("email"), { redirectTo: pageUrl("reset-password.html") }));
    setStatus("authStatus", "If an account exists for this email, a reset link is on its way.", true);
  });
}
function passwordForm() {
  const form = $("passwordForm");
  onSubmit(form, "authStatus", async f => {
    checkPasswords(f);
    await run(sb.auth.updateUser({ password: f.get("password") }));
    form.reset();
    setStatus("authStatus", "Your password has been changed.", true);
  });
}
function initReset(linkError) {
  if (!user) {
    $("passwordForm").hidden = true;
    setStatus("authStatus", linkError || "This reset link is invalid or has expired. Please request another one.");
    return;
  }
  passwordForm();
}
async function getRole() {
  return (await run(sb.from("profiles").select("role").eq("id", user.id).maybeSingle()))?.role;
}
async function initAccount() {
  if (!user) { location.replace(signinUrl()); return; }
  const count = table => sb.from(table).select("id", { count: "exact", head: true }).eq("user_id", user.id).then(r => r.error ? "–" : r.count);
  const [role, trips, favs] = await Promise.all([getRole().catch(() => null), count("trips"), count("favourites")]);
  const name = user.user_metadata?.full_name || "";
  $("accountContent").innerHTML = `<div class="eyebrow">YOUR TRAVEL SPACE</div><h1 id="accountHello"></h1><p>${esc(user.email)} · Member since ${new Date(user.created_at).toLocaleDateString()}</p>
<div class="account-stats"><a href="saved.html"><b>${esc(favs)}</b>Favourite places</a><a href="saved.html"><b>${esc(trips)}</b>Saved trips</a></div>
<form class="panel account-panel" id="profileForm"><h3>Profile</h3><label class="field">Full name<input name="full_name" maxlength="100" autocomplete="name" required value="${esc(name)}"></label><button class="btn full">Save profile</button></form>
<form class="panel account-panel" id="passwordForm"><h3>Change password</h3><label class="field">New password<input type="password" name="password" autocomplete="new-password" minlength="8" required><small>At least 8 characters, with a capital letter, a number and a symbol (such as @ or #).</small></label><label class="field">Confirm new password<input type="password" name="confirm" autocomplete="new-password" minlength="8" required></label><button class="btn full">Change password</button></form>
<p class="status" id="authStatus" role="status"></p><div class="account-actions">${role === "admin" ? '<a class="btn dark" href="admin.html">Admin dashboard</a>' : ""}<button class="outline-btn" type="button" id="logoutBtn">Sign out</button></div>`;
  const hello = n => { $("accountHello").textContent = n ? `Hello, ${n}.` : "Hello."; };
  hello(name);
  onSubmit($("profileForm"), "authStatus", async f => {
    const full_name = f.get("full_name").trim();
    if (!full_name) throw new Error("Please enter your full name.");
    await run(sb.auth.updateUser({ data: { full_name } }));
    hello(full_name);
    setStatus("authStatus", "Profile saved.", true);
  });
  passwordForm();
  $("logoutBtn").onclick = () => busy($("logoutBtn"), async () => {
    // "local" signs out this browser only, and works even if the server cannot be reached.
    await sb.auth.signOut({ scope: "local" });
    location.replace("index.html");
  });
}

/* ---------- Admin ---------- */
const ADMIN_FIELDS = {
  destinations: [["name", "Name"], ["category", "Category", "category"], ["region", "Region"], ["estimated_cost", "Estimated cost (৳)", "number", 'min="0" step="1"'], ["latitude", "Latitude", "number", 'min="-90" max="90" step="any"'], ["longitude", "Longitude", "number", 'min="-180" max="180" step="any"'], ["best_time", "Best time to visit", "optional"], ["nearby", "Nearby attractions", "optional"], ["description", "Description", "textarea"], ["image_url", "Image URL", "url"]],
  foods: [["name", "Name"], ["tag", "Tag"], ["description", "Description", "textarea"], ["image_url", "Image URL", "url"]]
};
function adminField([name, label, type = "text", attrs = ""], row) {
  const value = esc(row?.[name]);
  if (type === "category") return `<label class="field">${label}<select name="${name}">${["Nature", "Water", "Culture"].map(c => `<option${c === row?.category ? " selected" : ""}>${c}</option>`).join("")}</select></label>`;
  if (type === "textarea") return `<label class="field full">${label}<textarea name="${name}" rows="3" required>${value}</textarea></label>`;
  const inputType = type === "optional" ? "text" : type;
  return `<label class="field${type === "url" ? " full" : ""}">${label}<input name="${name}" type="${inputType}" ${attrs} value="${value}"${type === "optional" ? "" : " required"}></label>`;
}
async function initAdmin() {
  const root = $("adminContent");
  if (!user) { location.replace(signinUrl()); return; }
  try {
    if (await getRole() !== "admin") { root.innerHTML = "<p>Admin access is restricted to authorised administrators.</p>"; return; }
  } catch (error) { root.textContent = errorText(error); return; }
  const tabs = [...document.querySelectorAll("[data-admin-tab]")];
  let tab = "destinations", rows = [], editing = null;
  $("adminTabs").hidden = false;
  function draw() {
    if (tab === "contact_messages") {
      root.innerHTML = rows.map(m => `<div class="admin-message"><b>${esc(m.name)} · ${esc(m.email)}</b><p>${esc(m.message)}</p><small>${esc(m.status)} · ${new Date(m.created_at).toLocaleString()}</small><div class="row-actions"><button class="edit" type="button" data-review="${m.id}">Mark as ${m.status === "new" ? "reviewed" : "new"}</button><button type="button" data-delete="${m.id}">Delete</button></div></div>`).join("") || "<p>No messages yet.</p>";
      return;
    }
    root.innerHTML = `<form class="admin-form panel" id="adminForm"><h3 class="full">${editing ? "Edit " + esc(editing.name) : "Add a new record"}</h3>${ADMIN_FIELDS[tab].map(f => adminField(f, editing)).join("")}<button class="btn full">${editing ? "Save changes" : "Add record"} →</button>${editing ? '<button class="outline-btn full" type="button" data-cancel>Cancel</button>' : ""}</form><div class="admin-list">${rows.map(r => `<div class="admin-row"><span>${esc(r.name)}</span><span class="row-actions"><button class="edit" type="button" data-edit="${r.id}">Edit</button><button type="button" data-delete="${r.id}">Delete</button></span></div>`).join("")}</div>`;
    onSubmit($("adminForm"), "adminStatus", async f => {
      const row = Object.fromEntries(ADMIN_FIELDS[tab].map(([name, , type]) => [name, type === "number" ? Number(f.get(name)) : f.get(name).trim() || null]));
      const wasEditing = !!editing;
      await change(editing ? sb.from(tab).update(row).eq("id", editing.id) : sb.from(tab).insert(row));
      editing = null;
      await load();
      setStatus("adminStatus", wasEditing ? "Changes saved." : "Record added.", true);
    });
  }
  // Row-level security silently skips rows, so confirm that something really changed.
  async function change(query) {
    if (!(await run(query.select("id"))).length) throw new Error("Nothing was changed. The record may be gone, or your admin access was removed.");
  }
  async function load() {
    const wanted = tab, data = await run(sb.from(tab).select("*").order("created_at", { ascending: false }).order("name"));
    if (wanted !== tab) return; // another tab was opened meanwhile
    rows = data;
    draw();
  }
  root.addEventListener("click", e => {
    const b = e.target.closest("button[type=button]");
    if (!b) return;
    const { edit, review, delete: del } = b.dataset;
    if (edit || "cancel" in b.dataset) {
      editing = edit ? rows.find(r => r.id === edit) : null;
      setStatus("adminStatus", "");
      draw();
      root.scrollIntoView({ behavior: "smooth" });
      return;
    }
    busy(b, async () => {
      try {
        if (review) {
          const status = rows.find(r => r.id === review).status === "new" ? "reviewed" : "new";
          await change(sb.from(tab).update({ status }).eq("id", review));
        } else if (del) {
          if (!confirm("Delete this permanently?")) return;
          await change(sb.from(tab).delete().eq("id", del));
          if (editing?.id === del) editing = null;
        }
        await load();
        setStatus("adminStatus", del ? "Deleted." : "Updated.", true);
      } catch (error) { setStatus("adminStatus", errorText(error)); }
    });
  });
  const open = async name => {
    tab = name === "messages" ? "contact_messages" : name;
    editing = null;
    setStatus("adminStatus", "");
    tabs.forEach(b => b.classList.toggle("active", b.dataset.adminTab === name));
    root.innerHTML = "<p>Loading…</p>";
    try { await load(); } catch (error) { root.textContent = errorText(error); }
  };
  tabs.forEach(b => { b.onclick = () => open(b.dataset.adminTab); });
  await open("destinations");
}

/* ---------- Start ---------- */
function paintHeader() {
  const a = $("accountLink");
  a.textContent = user ? "My account" : "Sign in";
  a.href = user ? "account.html" : "signin.html";
}
// page: [needs destinations, needs foods, start function]
const PAGES = {
  index: [true, true, initHome],
  destinations: [true, false, initDestinations],
  destination: [true, false, initDestinationDetail],
  food: [false, true, () => renderFoods("foodCards", foods)],
  map: [true, false, initMap],
  weather: [true, false, initWeather],
  planner: [true, false, initPlanner],
  saved: [true, false, initSaved],
  contact: [false, false, initContact],
  signin: [false, false, initSignin],
  register: [false, false, initRegister],
  "forgot-password": [false, false, initForgot],
  "reset-password": [false, false, initReset],
  account: [false, false, initAccount],
  admin: [false, false, initAdmin]
};
async function boot() {
  // Expired or used email links come back with an error in the address.
  const linkError = new URLSearchParams(location.hash.slice(1)).get("error_description");
  document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.getAttribute("href") === currentPage() + ".html"));
  $("hamburger").addEventListener("click", () => $("nav").classList.toggle("open"));
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fav]");
    if (b) busy(b, () => toggleFavourite(b.dataset.fav));
  });
  if (sb) {
    user = (await sb.auth.getSession()).data.session?.user || null;
    sb.auth.onAuthStateChange((_event, session) => { user = session?.user || null; paintHeader(); });
  }
  paintHeader();
  const [needsDestinations, needsFoods, start] = PAGES[currentPage()] || PAGES.index;
  await Promise.all([
    needsDestinations && loadContent("destinations", fallbackDestinations).then(rows => { destinations = rows; }),
    needsFoods && loadContent("foods", fallbackFoods).then(rows => { foods = rows; }),
    needsDestinations && loadFavourites()
  ]);
  await start(linkError);
}
// Replace any picture that fails to load with a neutral placeholder.
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG" || img.dataset.failed) return;
  img.dataset.failed = "1";
  img.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#07547f"/><path d="M0 260 130 110l70 80 60-60 140 130z" fill="#42b7d2"/></svg>');
}, true);
document.addEventListener("DOMContentLoaded", boot);

/* ---------- Food page: search, filter, details, places ---------- */
// Keys must match the food names. Supabase can replace this object later.
const FOOD_INFO = {
  "Seven-layer tea": {
    category: "Drinks", area: "Sreemangal", place: "Sreemangal Tea Country",
    made: "Different teas, milk, sugar and spices. The exact recipe is closely kept.",
    about: "Each layer has its own colour and taste. It became famous through Sreemangal's tea cabins."
  },
  "Shatkora beef": {
    category: "Traditional", area: "Sylhet", place: "Hazrat Shahjalal Dargah",
    made: "Beef, shatkora peel, onion, garlic, ginger and spices.",
    about: "Shatkora, a citrus fruit of the region, gives the curry its sharp, slightly bitter aroma."
  },
  "Akni": {
    category: "Traditional", area: "Sylhet", place: "Hazrat Shahjalal Dargah",
    made: "Aromatic rice, meat, ghee or oil and whole spices.",
    about: "A Sylheti favourite, especially at iftar during Ramadan."
  },
  "Pitha": {
    category: "Snacks & sweets", area: "Across the Sylhet region",
    made: "Rice flour or sticky rice, often with coconut or jaggery.",
    about: "Made at home for winter and festivals. Chunga pitha is cooked inside bamboo."
  },
  "Local citrus": {
    category: "Fruits", area: "Sylhet's hilly areas",
    made: "Fresh fruit such as shatkora and Sylheti lemons.",
    about: "The region's citrus is used in curries, pickles and drinks."
  },
  "Tea garden snacks": {
    category: "Snacks & sweets", area: "Tea garden areas", place: "Malnicherra Tea Estate",
    made: "Tea with simple local snacks; choices differ from stall to stall.",
    about: "A relaxed break during a tea garden visit."
  }
};
const foodInfo = f => {
  const d = FOOD_INFO[f.name] || {};
  return {
    category: f.category || d.category || "Other", area: f.area || d.area || "Sylhet",
    made: f.made || d.made, about: f.about || d.about, place: f.place || d.place
  };
};
function foodPlaceLink(info) {
  const d = info.place && destinations.find(x => x.name === info.place);
  return d ? `<a href="destination.html?id=${encodeURIComponent(d.id)}">Visit ${esc(d.name)}</a>` : "";
}
function showFood(f) {
  const i = foodInfo(f), box = $("foodDialog");
  box.innerHTML = `<button type="button" class="food-close" aria-label="Close">×</button><img src="${esc(f.image_url)}" alt="${esc(f.name)}"><div><h2 id="foodDialogTitle">${esc(f.name)}</h2><p>${esc(f.description)}</p>${i.made ? `<h4>What goes in it</h4><p>${esc(i.made)}</p>` : ""}${i.about ? `<h4>Why it is loved</h4><p>${esc(i.about)}</p>` : ""}<h4>Area</h4><p>${esc(i.area)}</p>${foodPlaceLink(i)}</div>`;
  box.querySelector(".food-close").onclick = () => box.close();
  box.showModal();
}
function initFoodPage() {
  // Older food.html without the new sections: show the plain list.
  if (!$("foodSearch")) { renderFoods("foodCards", foods); return; }
  let category = "All";
  const categories = ["All", ...new Set(foods.map(f => foodInfo(f).category))];
  const button = f => `<button type="button" class="btn btn-small" data-food="${foods.indexOf(f)}">View details</button>`;
  const draw = () => {
    const q = $("foodSearch").value.toLowerCase().trim();
    const list = foods.filter(f => (category === "All" || foodInfo(f).category === category) && `${f.name} ${f.description || ""}`.toLowerCase().includes(q));
    $("foodCards").innerHTML = list.map(f => `<article class="food-card"><img loading="lazy" src="${esc(f.image_url)}" alt="${esc(f.name)}"><div><h3>${esc(f.name)}</h3><p>${esc(f.description)}</p>${button(f)}</div></article>`).join("");
    $("foodCount").textContent = list.length ? `${list.length} foods` : "No food found. Try another name or category.";
    $("foodFilters").innerHTML = categories.map(c => `<button type="button" class="filter${c === category ? " active" : ""}" aria-pressed="${c === category}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  };
  const star = foods[new Date().getMonth() % foods.length];
  if (star) $("featuredFood").innerHTML = `<img src="${esc(star.image_url)}" alt="${esc(star.name)}"><div><h2>Taste of the month: ${esc(star.name)}</h2><p>${esc(star.description)}</p>${button(star)}</div>`;
  $("foodPlaces").innerHTML = foods.map(f => { const link = foodPlaceLink(foodInfo(f)); return link ? `<p><b>${esc(f.name)}</b>${link}</p>` : ""; }).join("");
  $("foodSearch").addEventListener("input", draw);
  $("foodFilters").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]");
    if (b) { category = b.dataset.cat; draw(); }
  });
  document.querySelector(".food-section").addEventListener("click", e => {
    const b = e.target.closest("[data-food]");
    if (b) showFood(foods[b.dataset.food]);
  });
  draw();
}

// Turn on the new food page without editing the code above.
PAGES.food = [true, true, initFoodPage];
// Admin fields for the five new Supabase columns in "foods".
ADMIN_FIELDS.foods.push(["category", "Category", "optional"], ["area", "Area", "optional"], ["made", "Ingredients", "optional"], ["about", "About", "optional"], ["place", "Destination name", "optional"]);
/* ---------- End of food page additions ---------- */