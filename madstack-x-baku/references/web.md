# Live in the browser

`node $MX web <shot>` makes a folder with four files:

| File | Holds |
|---|---|
| `shot.glb` | Shapes, surfaces, camera and movement, from Baku |
| `stage.json` | What a `.glb` can't hold: lights, colours, when things appear, lines that draw, glows |
| `stage.js` | The player (Three.js) |
| `index.html` | A page around it |

Build it at the shape of the space it will fill, such as `--size 800x1000` for a phone column. A wide shot in a narrow space gets small.

`index.html` is yours to edit: building again keeps it and refreshes the other three. Delete it to get a new one.

It needs a web server; opening the file directly won't work. `node $MX serve <folder>` is enough for a look.

## Ways to play

| Address | What happens |
|---|---|
| `/` | Plays, with a pause button. Drag to turn |
| `/?scroll` | The scroll position drives it: good for a product page |
| `/?film` | Waits for `mx.seek(seconds)`. Used by `capture` |

From your own code: `window.mx.ready`, `window.mx.seconds` and `window.mx.seek(1.5)`. People who ask their system for less motion get the last frame and a Play button.

## Put it in a site

- Simplest: upload the folder and show it in an `<iframe title="...">`.
- In a bundled app: `npm install three@0.188.0`, copy `stage.js`, `shot.glb` and `stage.json`, and keep a `<canvas>`, a `#play` button and a `#fail` element on the page.
- Three.js loads from the jsDelivr CDN. For a site that must work offline or send nothing to a CDN, install the package and change the two addresses in `index.html`.
- Say what the animation shows with `--title "..."` and `--label "..."` (read aloud by screen readers). If it carries information, such as numbers, put that in text on the page too.

## Speed

- Keep `shot.glb` under about 5 MB. With their default settings, all the shots are. Two things make it grow: a user's own model (simplify it first), and long counters, because each number they pass is its own shape. Ask the host to compress `.glb` files.
- `wave`, `pixels` and `city` hold hundreds of objects. Test them on a real phone, or use a video there.

## How close is it to Baku?

Same movement, timing, camera and colour transform. In our 1280x720 comparisons the last frames were close in brightness. Differences to expect: harder contact shadows, simpler reflections and glass, no motion blur and no background blur. For the finest still or the hero shot of a film, use Baku.

## Film the page

`node $MX capture <folder>` asks the page for each exact frame, so a slow computer gives the same video as a fast one. It needs Chrome and Node 22 or newer.
