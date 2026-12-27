---
name: madstack-x-baku
description: Use when someone wants a short 3D animation, motion graphic or film made from code with Baku (`ba`, Blender without a window), Three.js or Bloodshot. Covers product shots, exploded views, cutaways, logo and name reveals, kinetic words, charts that grow, counters, percentages, globes and routes, timelines, phone screens, notifications, 3D buttons, cities, comparisons and seamless loops, plus putting a 3D scene live on a web page (drag to turn, scroll to play), filming a web scene to video, or cutting several 3D shots into one film with sound. Also use for /madstack-x-baku. Not for editing camera footage, flat 2D video or AI video generators.
---

# madstack × Baku × Three.js × Bloodshot

Three engines, one job each. Everything is code: no video model, no stock clips.

| Stage | Engine | Job |
|---|---|---|
| 1 | **Baku** (Blender without a window) | Build, light and film a shot |
| 2 | **Three.js** | Run the same shot live in a browser, or film it fast |
| 3 | **Bloodshot** | Cut shots together, mix sound, check the film |

Most requests need only stage 1. Use stage 2 when the result must be live or interactive, and stage 3 when there is more than one shot or any sound.

## Start

`mx.mjs` runs every stage. Set `MX` to its full path once:

```bash
MX=/path/to/madstack-x-baku/scripts/mx.mjs
node $MX doctor          # what is installed; each stage needs only its own tools
node $MX shots           # the 18 shots
node $MX shots bars      # one shot's settings, with working example values
```

If `ba` is missing, stages 1 and 2 can't build anything new. Say so, and ask before installing anything.

## Make a shot

1. **Say the shot in one sentence:** what is seen, what changes, what the viewer should remember. If you need two sentences, it is two shots.
2. **Pick a shot** from the table below. Only build your own when none fits (`references/own-shot.md`).
3. **Ask only for what you can't invent:** real numbers, names, logo, screenshot, model file, brand colour or font. Never make up a statistic, quote or logo. Use the defaults for everything else and say which ones you used.
4. **Look before you render.** It takes seconds:
   ```bash
   node $MX look bars --set 'data=[["Q1",12],["Q2",19],["Q3",31]]' --set title="New customers" --out out
   ```
   Open the sheet and go through "Judge it". Fix and look again until it passes.
5. **Show the user the sheet** if the shot carries their brand or numbers, or if the render will take more than about five minutes. If they can't answer now, carry on and list what you chose.
6. **Render:** `node $MX render bars <same settings> --out out`. Then watch the video, or at least six frames of it.
7. **Report** the file's path, length and size, which values were theirs and which were defaults, and anything you did not check.

For vertical video add `--size 1080x1920`, or `"size": [1080, 1920]` in a film plan; the camera moves back by itself. Put long settings in a file: `--json settings.json`.

## Pick a shot

| They want to show | Shot |
|---|---|
| One product or object looking its best | `hero` (give it their model: `--set model=file.glb`) |
| What something flat is made of | `layers` |
| What is inside something round | `slice` |
| A name or logo | `mark` (`--set svg=logo.svg` for a logo file) |
| A short phrase that hits hard | `words` |
| A playful word | `pixels` |
| Amounts side by side | `bars` |
| Change over time | `trend` |
| A share of the whole | `ring` |
| One big number | `drums` |
| This outweighs that | `balance` |
| Places and routes | `globe` (a grid, without continents) |
| Steps or milestones | `road` |
| An app screen | `phone` (`--set screen=shot.png`) |
| Things arriving one after another | `toasts` |
| One action, "press this" | `key` |
| Growth, a place, scale | `city` |
| A background that loops for ever | `wave` |

Limits and tips for each: `references/shots.md`.

## Judge it

Look at the sheet as a stranger would. Fix the first "no" before going on.

1. **One subject.** Covering the title, can you still say what the shot is about?
2. **Readable at phone size.** Shrink the frame to 300 px wide. Can you read every word that matters?
3. **Nothing cut off** in the last frame, and no word sitting on top of another.
4. **It has an ending.** The last 0.7 s or more holds still enough to read.
5. **Shapes stand out from the background.** Dark on dark needs a bright edge; pale on pale needs a shadow.
6. **The numbers and names are exactly what the user gave you.** Check them on the picture, not in the settings.
7. **The colours mean something.** One accent colour, on the thing that matters.

Taste, light, motion and sequencing are in `references/craft.md`. Read it before building your own shot or a film.

## Put it on the web

```bash
node $MX web ring --set percent=64 --size 800x1000 --title "Finished" --out out      # makes out/ring-web/
node $MX serve out/ring-web                       # http://localhost:4173
```

Give `--size` the shape of the space it will fill on the page. Drag turns it. `?scroll` lets the page's scroll position drive it. Every shot except `slice` works. For embedding, speed and offline use, read `references/web.md`.

## Make a film

Two things to show means two shots, so "our numbers, ending on our name" is a film: `bars`, then `mark`. Write a plan, then run `node $MX film plan.json`:

```json
{
  "size": [1920, 1080], "fps": 30,
  "shots": [
    { "shot": "words", "set": { "lines": ["BUILD", "IT IN", "CODE"], "seconds": 2.2 } },
    { "shot": "bars", "via": "three", "set": { "title": "Orders" } },
    { "video": "my-clip.mp4", "seconds": 3 },
    { "shot": "mark", "set": { "word": "madstack" } }
  ],
  "music": "track.mp3"
}
```

`"via": "three"` films that shot in the browser instead of Baku, which is much faster. Soft sounds are placed automatically where things land. The command ends with measured checks: frame count, loudness and flashes. **Any line that says BAD means the film is not finished.** Details: `references/film.md`.

## Rules

- **Rights.** Use only models, fonts, logos and music the user owns or may use. For a style reference, take the idea (pace, contrast, camera), never someone's characters, artwork or logo.
- **No fake proof.** Invented reviews, users, earnings or orders must be labelled as examples on screen, or left out.
- **Flashing light can hurt people.** Never ship a film whose flash check failed.
- **Ask before** installing tools, downloading files, publishing anything or replacing the user's files.
- `mx.mjs` writes only inside `--out` (or beside the plan) and stops Baku after a render. After using `look` or `web`, finish with `node $MX stop` from the same folder: each folder keeps its own warm Baku session, and it holds graphics memory.

## When something breaks

`references/fixes.md` lists what you see, why, and what to do. For raw `ba` commands use the `baku` skill if it is installed, or `ba guide`.
