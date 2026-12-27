# Craft

How to make a shot feel made by a person who cares. These are our own working rules. The user's taste beats them.

## One idea, three beats

Every shot is a small sentence:

1. **Before** (about 10% of the time): show the thing at rest, so the change means something.
2. **Change** (about 50%): one main movement. Everything else supports it.
3. **After** (about 40%): the result, still enough to read. A shot that ends while moving feels broken.

If two things compete, delay one by at least 0.3 s, or cut it.

## Motion

`kit.js` names movement by how it feels. The feel describes how something **arrives**.

| Feel | Use it for |
|---|---|
| `settle` | Almost everything that comes in: quick, then calm |
| `glide` | The camera, slow turns |
| `travel` | Something going from A to B while we watch |
| `pop` | Small, light things. One or two in a shot |
| `leave` | Falling, being thrown, going away. It ends at full speed, so it needs an impact after it |
| `steady` | Turntables and tracked keys only. On anything else it looks like a machine |

- Heavy things are slow to start and barely bounce. Light things are quick and may overshoot.
- After an impact, something must react: a tilt, a small bounce, a neighbour that moves.
- Give a group a stagger of 0.4 to 0.9 s in total, whatever the count. Equal long gaps are boring.
- The camera makes **one** move, slow enough that you notice only if you look for it. If the subject moves a lot, the camera hardly does.
- Reading time: 0.3 s for each word on screen, and never less than 0.8 s.

## Light

`stage()` sets three soft lights. Change them for a reason:

- **Key** (big, front left) gives shape. **Fill** (front right) opens the shadows. **Rim** (behind) draws a bright edge.
- A dark subject on a dark set needs more rim, not more key.
- Shiny things show the room, not their colour. Give them something to reflect: a long narrow light that travels makes a surface feel expensive (see `hero`).
- Glowing things look bright because the rest is dark. Lower the set before raising the glow.

## Surfaces

- Nothing real has a perfectly sharp edge. Round every one, even by a few millimetres.
- Nothing real is perfectly even. `wear()` breaks up the shine; use it on large plain surfaces close to the camera.
- Two or three materials per shot, and one accent colour on the subject.
- Colours come out as given: the kit uses the Khronos Neutral view, made to protect brand colours. If a colour looks pale, there is too much light on it.

## Words

- Fewer. Six words on screen is a lot.
- The important word is at least twice the size of the rest.
- Text belongs to an object (a label, a board, a screen) or stands on its own. Never both at once.
- For a label, pull the text into empty space and draw a thin line back.

## Putting shots together

- Open with the strongest picture, not with the logo.
- Order: catch the eye, make the point, prove it, say who it is.
- Change something at every cut: size, colour or direction. Two similar frames in a row look like a mistake.
- Cut while things move, or right after they land.
- Give shots different lengths. For about 15 s: 2 s, 3 s, 4 s, 3.5 s, 2.5 s.
- Music first, if there is any: find its beat, then set `beat`, `every` and `seconds` to match.

## Using a reference

Write down what works in it: how long each shot lasts, how much is empty, how fast things move, how light meets dark. Build that with your own objects, colours and words. Don't rebuild someone's frame.
