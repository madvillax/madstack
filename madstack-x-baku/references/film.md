# Cut a film

`node $MX film plan.json` renders each shot, then hands over to Bloodshot. Everything lands in `<plan name>-film/` beside the plan:

| File | What it is |
|---|---|
| `film.mp4` | The film |
| `film-sheet.png` | Twelve frames from it. Look at this first. It uses fewer colours than the film, so ignore stripes in soft areas |
| `film.json`, `film-mastered.json` | The cut, before and after the loudness pass. Plain JSON you can edit |
| `effects.wav`, `music.wav`, `master.wav` | Sound |
| `qa.json` | The flash check in full |
| `01-words.blend`, ... | Each Baku scene, to open in Blender |

## The plan

| Field | Meaning | Default |
|---|---|---|
| `size`, `fps` | One size and rate for the whole film | 1920x1080, 30 |
| `shots` | In order. `{shot, set, via}` or `{video, seconds}`. A clip of another shape gets black bars, so crop it first | |
| `font` | A font file for every shot | A system font |
| `music` | A file the user may use. Cut to length, with a one-second fade out | None |
| `music_db`, `effects_db` | Levels before mastering | -6, -8 |
| `sounds` | `false` turns off the automatic sounds | On |
| `loudness` | Target in LUFS. -14 suits online video, -16 podcasts, -23 European TV | -14 |

Running the same plan again renders only the shots that changed, then cuts the film again.

Before a full-size film, run the plan at `"size": [640, 360]`. It shows order, pace and sound for a fraction of the time.

## Which engine for which shot

| | Baku | Three.js (`"via": "three"`) |
|---|---|---|
| Glass, soft shadows, reflections | Best | Fair |
| Motion blur, background blur | Yes | No |
| Text, charts, interface shots | Very good | Very good |
| Speed | About 1.5 s a frame at 1080p on an Apple M4 | Several times faster |
| Something that must be different in every frame (hands, faces, cloth) | Hard | Best, with your own code |
| Live or interactive | No | Yes |

A good split: Baku for the opening and the hero shot, Three.js for the information shots between them. Look at the joins, because contact shadows and blur differ slightly.

For a long film with people in it: build and light the rooms in Baku, export them, and let Three.js draw everyone who moves. Render in short numbered pieces that are kept when finished, so a stopped render carries on. Then join and mix in Bloodshot.

## Change the cut by hand

The cut is a Bloodshot project. Edit a copy, because running the plan again rewrites the originals. From the film's folder:

```bash
cp film-mastered.json my-cut.json
bloodshot project inspect my-cut.json
bloodshot project schema --section transition --pretty
bloodshot project validate my-cut.json
bloodshot project render my-cut.json -o my-cut.mp4
```

Times are in frames. Clips on track 0 are the picture. To use a dissolve, both shots need spare frames past the cut, so render them a little longer.

## The checks

The command stops with an error if a check fails:

- **frames:** the file holds exactly the planned number.
- **sound** and **loudness:** a sound track exists and its true peak stays below -0.5 dBTP, so it won't crackle.
- **flashes:** Bloodshot's test of the WCAG limit of three flashes a second. If it fails, lengthen the shot, cut less often, or put less contrast between neighbouring shots. Don't raise the limit.

They can't tell whether the film is good. Watch it once with sound and once without.
