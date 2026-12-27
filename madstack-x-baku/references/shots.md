# The shots

Run `node $MX shots <name>` for a shot's settings and their defaults. Every shot takes `seconds` and `mood`. An unknown setting is refused, with the list of real ones.

The shortest lengths are for the default settings; more items need more time. A length that would cut the movement off is refused, because a number that stops early is a wrong number.

**Moods:** `paper` (warm white), `ink` (near black), `clay` (terracotta), `mint` (soft green), `violet` (deep purple). For your own colours, see `stage` in `own-shot.md`. Keep one mood for a whole film, or change it once, on purpose.

| Shot | Length (shortest) | Keep within | Good to know |
|---|---|---|---|
| `hero` | 4 s | a title of 14 letters | `model` takes glb, gltf, obj, fbx, stl, ply, usd or blend. It is stood on the floor and scaled to `tall` metres. `turn` is how far it rotates, in degrees; it ends almost facing the viewer. `title` and `color` belong to the built-in bottle |
| `layers` | 5 s (3.5 s) | 3 to 6 layers | Listed bottom first. `look` is `metal` or `glass`; `parts: true` adds chips. Lower `gap` for more layers |
| `slice` | 5 s (4 s) | 2 to 5 layers | Listed outside first, `r` is each radius (1.4 at most). `hot` makes a layer glow. Video only, not web |
| `mark` | 3 s (2.4 s) | 12 letters | For `svg`, turn text into outlines first. A logo with gradients comes in as flat colours |
| `words` | 3.5 s (1.9 s) | 5 lines of 10 letters | `beat` is the seconds between lines: 60 ÷ BPM puts them on the music. `star` is the dark line, counted from 0 |
| `pixels` | 3.5 s (2.5 s) | 6 letters | More `cols` gives finer letters and a slower build |
| `bars` | 4 s (2.8 s) | 3 to 7 bars, no negatives | Bars start at zero, always. `star` picks the coloured bar; by default the biggest. `prefix` and `unit` go around the number |
| `trend` | 4 s (1.3 s) | 5 to 20 points | `end` is the text on the last point: type it as you want it read. `labels` name the first and last point |
| `ring` | 3.5 s (2.7 s) | 1 to 100 | Whole percentages |
| `drums` | 3.5 s (2.9 s) | 9 characters | Give `number` as text, with its commas |
| `balance` | 4 s (3.1 s) | names of 12 letters | `heavier` is `left`, `right` or `same`. The two blocks have fixed sizes, so this shows which is more, not by how much. Use `bars` when the amount matters |
| `globe` | 5 s (3.5 s) | 2 to 6 places | Places are `[latitude, longitude]`; south and west are negative. Keep them within about 120 degrees, or some land on the far side |
| `road` | 6 s | 2 to 6 stops | Allow about 1.5 s for each stop. The last board is coloured |
| `phone` | 4 s (2.8 s) | 3 rows | `screen` takes a screenshot, best at 9:19.5. With one, the built-in rows are left out |
| `toasts` | 4 s (3.2 s) | 5 messages | `every` is the gap in seconds. Label invented messages as examples |
| `key` | 2.5 s (1.9 s) | 7 letters | `press` is when it goes down. Good as the last shot |
| `city` | 4.5 s (3.7 s) | – | `name` labels the main building. Another `seed` gives another city |
| `wave` | 4 s | – | Loops without a seam. Leave out the text and put your own over it |

## Vertical video

Every shot works at 1080x1920. Wide ones (`bars`, `trend`, `pixels`, `road`, `drums`) become small, because their width has to fit. Three or four bars or five letters are fine; with more, cut some or use `words`, `phone`, `ring`, `toasts`, `hero` and `key`.
