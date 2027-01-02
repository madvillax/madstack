---
name: save
description: "Use when the user types /save, or an Autopilot user says \"remember this\", \"remind me to...\", \"save this link\", \"rate this\", shares a stray thought, a file, a book, film or place, or asks \"where did I write about...?\"."
---

# Save

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

Saving must take one step, or it won't happen. Save first, ask later.

1. Make a note in the root called `YYYY-MM-DD HHmm Short title.md`, with the user's words unchanged.
2. Add `created`, and links to obvious people, projects and concepts on their own line below.
3. Reply in one line with the file name. Add one question only if the thought holds a date or a promise: "Add this to the week?"

| It is | Then |
|---|---|
| A thought | Nothing more; it waits for `tidy` |
| A task, or "remind me" | Add it to `tasks_home` instead, with the date. A set time: also create a one-off reminder in this app, and name the time in your reply. Can't create one: say so |
| A link | Save the page to `Clippings/` with `why:`, the user's reason. None given: leave it empty |
| A book, film, place or other thing | A note in `References/` from the Reference template |
| A file or photo | `Attachments/`, linked from a note that says what it is |
| Something to learn | `study` |
| Meeting notes | `meeting` |
| A person | `people` |
| Spending | `money` |

## Ratings

Ask for the number; never guess it from their tone. Whole numbers on the scale in the profile. Most things land on 3, and a 5 stays rare. To convert a vault from another scale: back it up, run `autopilot.sh rescale VAULT --from 7 --to 5`, show the preview, and add `--apply` once after a yes.

## Finding things

Search names, text, links and properties. Answer with the note's link and the line that matters, in their words. Not there: say so, and don't fill the gap from general knowledge without saying that you did.
