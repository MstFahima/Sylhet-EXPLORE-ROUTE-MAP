-- Sylhet Explorer update 02. Run once in the Supabase SQL Editor, after update-01.sql.
-- Moves six map markers that were 1 to 7 km away from the real place.
-- Safe to run more than once: it only changes rows that still hold the first seed values.
update public.destinations d
set latitude = v.new_lat, longitude = v.new_lng
from (values
  ('Ratargul Swamp Forest', 25.005, 91.981, 25.0142, 91.9187),
  ('Bisanakandi', 25.184, 91.876, 25.1695, 91.8867),
  ('Lalakhal', 25.122, 92.126, 25.1048, 92.177),
  ('Malnicherra Tea Estate', 24.899, 91.878, 24.9293, 91.8671),
  ('Hazrat Shahjalal Dargah', 24.894, 91.868, 24.9021, 91.866),
  ('Tanguar Haor', 25.117, 91.064, 25.14, 91.0883)
) as v(name, old_lat, old_lng, new_lat, new_lng)
where d.name = v.name
  and abs(d.latitude - v.old_lat) < 0.00001 and abs(d.longitude - v.old_lng) < 0.00001;
