# Notes in Obsidian

A vault is a folder of Markdown files. Keep it that way: it should still make sense in ten years, in any editor, with no AI at all.

## Use the official Obsidian skills

Obsidian publishes its own skills for Claude, ChatGPT, Codex and other AIs: `obsidianmd/obsidian-skills`. They know the syntax and the commands; this skill knows what to write and when. Load the matching one before you do the job:

| Job | Official skill |
|---|---|
| Write or edit any note: properties, links, embeds, callouts | `obsidian-markdown` |
| Search, read, append, rename, move or set properties while the desktop app is open | `obsidian-cli` |
| Add or change an overview in `Categories/` | `obsidian-bases` |
| Save a web page to `Clippings/` | `defuddle` |
| Draw a syllabus, project or idea map | `json-canvas` |
| Turn a list or CSV into many notes, such as a syllabus into concept notes | `knap` |
| Sync the vault on a computer without the desktop app | `obsidian-headless` |

- **They're missing:** offer the install for the user's app from `tools.md`, once. Without them, edit the Markdown files directly in the house style below.
- **They disagree with this skill:** theirs wins on syntax and commands. The profile and this skill win on where notes go, what they say and what needs a yes.
- **Dates, recall, timetable and budget:** use `autopilot.sh`. The official skills don't work these out.
- **Rename and move** with `obsidian-cli` when you can, so links to the note get updated.
- **Never publish.** `obsidian-headless` can also put notes on a public website. Do that only if the user asks for it and has seen the list of notes.

## Layout

| Place | What goes there | Who writes |
|---|---|---|
| Root | Journal entries, ideas, essays, concept notes, projects, weekly notes | The user, or you filling a template with their words |
| `References/` | Things in the world: books, films, people, places, courses | Both |
| `Clippings/` | Articles written by others | Saved, not written |
| `Daily/` | `YYYY-MM-DD.md`, often empty, there to be linked | Depends on `daily_note` |
| `Categories/` | Overviews made with Bases | You |
| `Templates/` | Templates | You, rarely |
| `Attachments/` | Images, audio, PDFs | Both |
| `Autopilot/` | Profile, log, mistakes, AI drafts | You |
| `Autopilot/Direction.md` | What the user is aiming for | The user; you save their words |
| `Money/` | Budget and monthly expenses, only if `money: on` | You |

`Autopilot/` and `Money/` are this skill's additions. They keep AI text and spending apart from the user's own notes. The rest follows kepano's layout. If the user already has a vault, **fit into it**: map these places to what they have, write the mapping in the profile, and don't reorganise anything unless they ask.

## House style (defaults, change them in the profile)

- One vault.
- No nested folders. Find things through links, search and categories.
- Dates are always `YYYY-MM-DD`.
- Category names are plural: `[[Books]]`, `[[Projects]]`.
- Property names are short and shared between templates: `start`, not `start-date`.
- Use a list when a property could ever hold more than one value.
- Link the first mention of a person, place, book or idea, even if that note doesn't exist yet. An unresolved link marks something worth writing later.
- Standard Markdown plus Obsidian links and properties. No syntax that needs a community plugin.

A fixed style saves a hundred small decisions. If the user breaks the style on purpose twice, update the profile instead of correcting them.

## Capture

Capture must take one step, or it won't happen. Don't ask questions before saving.

1. Save a note in the root named `YYYY-MM-DD HHmm Short title.md`, with the user's words unchanged.
2. Add links to obvious people, projects and concepts.
3. Reply with one line: the file name, plus one question only if the thought contains a date or a promise ("Add this to the week?").

Sort by type:

| It is | Then |
|---|---|
| A thought | Leave it for the next review |
| A task | Add it to `tasks_home` |
| Notes from a meeting or call | `meetings.md` |
| Something bought | `money.md` |
| Something to learn | Make a concept note with one question |
| A link | Clip it to `Clippings/` with `defuddle`, and record why it was saved |
| Media, a place or a person | Reference note |

A clipping without a reason is clutter. If the user gives none, write `why:` as empty and ask at the weekly review; delete the ones they no longer care about, with permission.

## Ratings

The scale comes from `rating_max`. On the default 5-point scale:

| Rating | Meaning | Test |
|---|---|---|
| 5 | Exceptional | I'd go out of my way for it and press it on friends |
| 4 | Very good | I'd happily do it again |
| 3 | Fine | Enjoyed it, no need to repeat |
| 2 | Weak | I'd avoid it given a choice |
| 1 | Harmful or awful | I'd warn people |

Whole numbers only. Most things should land on 3; a 5 should be rare, or it stops meaning anything. Ask the user for the number. Don't guess one from their tone.

On another scale, write a line of meaning for each step with the user and keep it in the profile. If they start from kepano's 7-point vault, preview the conversion with `autopilot.sh rescale VAULT --from 7 --to 5`. It maps 7→5, 6→4, 5→4, 4→3, 3→2, 2→2, 1→1. Run it only once, on a backed-up vault, because a converted number looks the same as an unconverted one.

## Templates

They are in `assets/vault/Templates/`: Concept, Course, Exam, Project, Goal, Decision, Meeting, Reference, Person, Week, Month, Year. Fill what you know, leave the rest blank, and never invent values. A note may combine templates: a person can also be an author.

## Overviews

`assets/vault/Categories/` has Bases for concepts due, projects, exams, meetings, decisions and ratings. They need no plugins, only the core Bases feature. To add one, copy the closest file and change its filter.

## Tidy-up

Monthly, or on request. Report first, change after a yes.

- Run `autopilot.sh check VAULT`.
- Look for concept notes with no links and suggest two links each.
- Look for two notes about the same thing and suggest which to keep.
- Look for unresolved links used three or more times: those are notes waiting to be written.

Random revisit: every month or so, open three random old notes with the user and ask, "What would you add or link now?" This is for wandering, so don't turn it into a task list.
