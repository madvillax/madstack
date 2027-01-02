# The vault and the apps

A vault is a folder of Markdown files. It should still make sense in ten years, in any editor, with no AI at all.

## Where things go

| Place | What |
|---|---|
| Root | Journal entries, ideas, concept notes, projects, week notes |
| `References/` | Things in the world: books, films, people, places, courses |
| `Clippings/` | Articles by others, each with a reason |
| `Daily/` | `YYYY-MM-DD.md`, often empty, there to be linked |
| `Categories/`, `Templates/`, `Attachments/` | Overviews, templates, files |
| `Autopilot/` | Profile, Work, Direction, Mistakes, Tests, Social, Log |
| `Money/` | Budget and expenses, if `money: on` |

**If the user already has a vault, fit into it.** Write in the profile what maps to what, and reorganise nothing unless they ask.

## House style

- No nested folders. Find things through links, search and categories.
- Dates are `YYYY-MM-DD`. Category names are plural. Property names are short and shared.
- Link the first mention of a person, place, book or idea, even if that note doesn't exist yet.
- Plain Markdown plus Obsidian links and properties. Nothing that needs a community plugin.
- Start new notes from `Templates/`. Fill what you know, leave the rest blank, never invent a value.

## Writing safely

- Read a note right before you edit it, and change only the lines you mean to. If it changed meanwhile, read again and redo your edit.
- A conflict copy: stop, show both, let the user pick.
- Log bulk changes in `Autopilot/Log.md`: date, what, how many notes.

## Official Obsidian skills

Obsidian publishes its own: https://github.com/obsidianmd/obsidian-skills. If you have them, use them for syntax and commands: `obsidian-markdown` for notes, `obsidian-cli` to search, rename and move while the desktop app is open (it keeps links working; read its output, since it can fail quietly), `obsidian-bases` for overviews, `defuddle` for web pages. Missing: offer them once, from the app's plugin directory, and carry on without them if the user says no. Never publish notes to the web unless asked.

## Reaching the vault

An always-on assistant runs in the cloud, so a vault on a laptop is invisible until one of these is set up:

| Way | Needs | Watch out for |
|---|---|---|
| **Cloud drive connector** | The vault kept in that drive | It must be able to change existing `.md` files. Don't combine with Obsidian Sync |
| **Obsidian Headless** | A cloud computer that keeps its files, Node.js 22+, paid Obsidian Sync | Notes are stored on that provider's computer |
| **Local folder access** | The computer on, the app open, the folder allowed | Schedules can't run while it sleeps. Say so before they choose |
| **Git** | A private repository | Conflicts if two sides edit one note |

**Headless:** ask for a backup first. After a yes, `npm install -g obsidian-headless`. The user runs `ob login` themselves (Grok Bot: Open computer, then Take control), and the next step too if the vault is encrypted. Then `ob sync-setup --vault "NAME" --path /workspace/vault --device-name "autopilot"`, leave out private folders with `ob sync-config --path /workspace/vault --excluded-folders "Private"`, and run `ob sync --path /workspace/vault` before and after each job.

## Tasks

They live in `tasks_home`. `notes` means "To do" in the note of the week the task is due; create that note from the template if it isn't there yet. If it is an app, the week note links to it and keeps no second list. Write a verb first, one owner, and a date only if it is real. Check that the connector can write tasks: a Google Calendar connector alone often can't, and Apple Reminders needs a list that already exists. Ask for one list called "Autopilot".

## Calendar

- Use a separate calendar called `calendar_name`; the user creates it. Without one, start each event's description with `autopilot`, and only ever change events that have it.
- Read fixed events; don't copy them back. If the user drags a block, their move wins.
- Look for your existing blocks before adding, so a second run makes no doubles. No guests.
- No connector: `autopilot.sh ics FILE > week.ics`, and the user opens it. It doesn't update itself, so clear and import again after a change. For Apple Calendar, a Google account added to the phone's calendar also works.
