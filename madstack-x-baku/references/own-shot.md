# Build your own shot

Do this when no shot in the library fits. Start from the closest one in `scripts/shots/`: each is 20 to 40 lines.

A shot is one file, `scripts/shots/<name>.js`, whose first line is `// <name>: what happens in one sentence`. Then `look`, `render`, `web` and `film` all know it.

```js
// drop: a ball falls into a bowl and the bowl nods.
import { stage, camera, view, move, ball, lathe, plastic, empty } from '../kit.js';
export const defaults = { seconds: 3, mood: 'mint' };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 2.4, height: 1 });
  const bowl = empty('BowlHub');
  lathe('Bowl', [[0.3, 0], [0.42, 0.04], [0.8, 0.36], [0.95, 0.75], [0.88, 0.75], [0.72, 0.4], [0.001, 0.14]], plastic('#FFF6E6')).parent = bowl;
  const b = ball('Ball', 0.26, plastic(s.mood.accent), [0, 0, 3]);
  move(b, 'location.z', [[0, 3], [0.7, 0.44, 'leave'], [0.95, 0.75, 'settle'], [1.2, 0.44, 'leave']]);
  move(bowl, 'rotation_euler.y', [[0.7, 0], [0.85, 0.09, 'settle'], [1.3, -0.04, 'glide'], [1.7, 0, 'glide']]);
  camera([[0, view({ look: [0, 0, 0.9], yaw: -12, pitch: 14, wide: 3.4, tall: 2.6 })],
          [p.seconds, view({ look: [0, 0, 0.7], yaw: 4, pitch: 12, wide: 3.0, tall: 2.3 })]]);
  return { subjects: ['Bowl', 'Ball'] };   // checked: must be whole in the last frame
}
```

Units are metres and seconds. Z is up. The camera looks along +Y, so smaller Y is nearer to the viewer.

## The kit

| Call | What it does |
|---|---|
| `stage({mood, seconds, subject, height, floor, samples, blur, bloom})` | World, three lights, a seamless backdrop. `subject` is the rough width of what you film. Returns `{mood, lights, set}`. `mood` can be your own object shaped like `MOODS.paper`. Use `s.mood.print` for words standing on the set, and `s.mood.ink` for words on pale things |
| `view({look, yaw, pitch, wide, tall, lens})` | A camera position that keeps `wide` × `tall` metres in frame, whatever the video's shape |
| `camera([[t, view, feel], ...], {focus, fstop})` | The camera. One entry locks it. `fstop` 2.8 to 5.6 blurs the background |
| `move(ob, 'location.z', [[t, value], [t, value, feel]])` | Movement on one axis or all (`'location'`). Also `rotation_euler`, `scale` |
| `box` `card` `lathe` `ball` `tube` `text` `mesh` | Shapes. `card` stands facing the camera, `lathe` turns a `[radius, height]` profile |
| `letters` `counter` `label` `fitText` | One object per letter, a number that counts, a caption with a line, text squeezed to a width |
| `draw(tube, t0, t1)` | A line that draws itself |
| `visible(ob, from, to)` | Show something only for a while |
| `dial(name, keys)` with `glow(colour, strength, {prop: name})` | A light that changes over time |
| `plastic` `matte` `metal` `glass` `glow` `picture` `wear` | Surfaces |
| `readable(colour)` | Black or white: the text colour that reads on it |
| `bringIn(path, {tall, at, turn})` | The user's 3D model, stood on the floor. Move the returned `.hold` |
| `empty(name, at)` | An invisible handle. Parent things to it and move it |
| `stagger(items, fn, {start, total})` | Starts spread evenly, however many items there are |

## Rules that save time

- Give every object its own name. Glows and web export find things by name.
- Move the **handle**, not each part.
- Hide with `visible`, never by scaling to zero.
- Never key text content: use `counter`, or several texts with `visible`.
- Cut solids with a separate block for each layer, offset by a centimetre or so. Solids cut on one shared plane break.
- Check your inputs at the top and throw a sentence that says what to change.
- **For the web:** movement, `visible`, `draw` and `dial` carry over. Modifiers and shader effects that change over time don't. For those, add `export const web = false;`.
- Then test: `look` at 1920x1080 **and** 1080x1920, with the longest text you expect.
