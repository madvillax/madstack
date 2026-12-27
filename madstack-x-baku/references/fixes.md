# Fixes

| You see | Why | Do |
|---|---|---|
| `ba is not installed` | Stages 1 and 2 build with Baku | Ask the user to install it. Finished web folders and videos still work without it |
| An empty box instead of a letter or sign | The font lacks it | The kit switches font for signs such as ₹. For another script, pass a font that has it: `--font /abs/font.ttf`. Scripts that join or reorder letters (Arabic, Hindi) may come out wrong: check with someone who reads it, or place the words as a picture |
| `... is cut off at the right` | A subject leaves the last frame | Shorter text, or a larger `wide` or `tall` in the shot's last `view` |
| Bars or words are tiny in vertical video | Their width has to fit | Fewer items, or another shot (`shots.md`) |
| Colours look pale | Too much light | Lower `key` or `air` in a copy of the mood |
| A dark object vanishes | Nothing marks its edge | More `rim`, or a lighter set |
| Speckles in glass or soft shadows | Few samples | `--samples 64` for that shot |
| Rendering is slow | Samples, size and soft shadows | Test at `--size 960x540`. For information shots use Three.js |
| The user's model is lying down or facing away | Its file uses other axes | In a copy of the shot, use `turn` in `bringIn`, or tilt the parts inside `.hold` |
| The user's model is grey | Its textures are missing | Ask for a `.glb` with the textures inside |
| A logo comes in empty | The SVG has live text or a bitmap | Export it with text as outlines |
| The web page says it could not load | Opened as a file, or no connection to the CDN | Use `serve`, and see `web.md` for offline use |
| Something is there from the start on the web only | It was hidden without `visible()` | Hide it with `visible()` |
| `capture` finds no Chrome | It is installed somewhere else | `CHROME=/path/to/chrome node $MX capture ...` |
| A Bloodshot step fails | Its message names the field | `bloodshot project schema --index`, then `--section <name>` |
| A strange error after an update of `ba` | The warm session is from the old version | `node $MX stop`, then again |
