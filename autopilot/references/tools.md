# Apps, access and schedules

Checked December 2026. These products change quickly, so trust what the app shows over this page. Before offering a choice, look at which connectors you really have.

## The rule: one home, other places only show it

```
Obsidian (home)   ->  task app (if chosen)  ->  calendar (time blocks)
```

- A **task** lives in `tasks_home`. If that is a separate app, the week note links to it and doesn't keep a second checkbox list.
- A **time block** lives in the timetable (see `timetable.md`) and is copied to the calendar.
- **Fixed events** already in the calendar stay there. Read them; don't copy them back.
- If the user drags a block in the calendar, their move wins. Update the timetable to match at the next read.

## Where tasks can show

| `tasks_home` | Needs | Good to know |
|---|---|---|
| In the notes | Nothing | Checkboxes in the week note |
| Google Tasks | A connector that includes Tasks | A Google Calendar connector alone often can't write tasks. Check first |
| Apple Reminders | The Claude app on iPhone or iPad, or a Mac tool that reaches Reminders | Claude adds items to lists that exist, so the user makes an "Autopilot" list first |
| Todoist, TickTick, Microsoft To Do | That app's connector | One project or list called "Autopilot" |
| Calendar only | A calendar | Works for few tasks; undated tasks have no place, so keep them in the notes |

Task format everywhere: a verb first, one owner, a date only if it is real. "Email Priya the draft, by 2026-12-29".

## Where the timetable can show

| `calendar` | Best route | If that isn't available |
|---|---|---|
| Google Calendar | Google Calendar connector | `.ics` file |
| Outlook | Microsoft 365 connector | `.ics` file |
| Apple Calendar | The AI app's own Apple or iCloud calendar access. Claude has it on iPhone and iPad | Add a Google account under the iPhone or Mac calendar accounts: write to Google, and it shows in Apple Calendar. Otherwise the `.ics` file |
| None | | Show the timetable in the notes and in chat |

**Use a separate calendar.** Ask the user to create one called "Autopilot" (the name goes in `calendar_name`), because many connectors can't create calendars. Then every block you made is easy to see, hide or clear, and the user's own events are safe. If there is no separate calendar, start each event's description with `autopilot` and only ever change events that have it.

**The `.ics` route:** run `autopilot.sh ics`, send the file, and the user opens it and picks the Autopilot calendar. Times are local times with no timezone, so they show as written. An imported file doesn't update itself: when the timetable changes, clear the Autopilot calendar and import again. For someone whose week changes often, a connector is better.

**Writing blocks:** with `calendar_write: ask`, show the list once and add all of them after one yes. With `auto`, add your own blocks and report the count. Give blocks no guests. Check for existing `autopilot` events first, so a second run doesn't create doubles.

## Reaching the vault

An always-on assistant works on its own cloud computer, so a vault on a laptop is invisible to it until one of these is set up. `setup.md` says which one fits each app. Say which one you are using.

| Way | Needs | Watch out for |
|---|---|---|
| **Obsidian Headless** (`obsidian-headless`) | A cloud computer that keeps its files, Node.js 22+, a paid Obsidian Sync plan | Notes are stored on that provider's computer. Don't run it next to the desktop app's Sync on the same device |
| **Cloud drive connector** | A vault kept in that drive, and a connector that can change existing `.md` files | Some connectors can only change files they created, or turn Markdown into another format. Test by editing an existing note. Don't combine it with Obsidian Sync on the same folder |
| **Local folder access** | The computer on, the app open, the folder allowed | Nothing works while the computer sleeps. `obsidian-cli` works only here, and is best for renaming because links get updated |
| **Git** | A private repository | Conflicts if two sides edit the same note |
| **No access yet** | | Print each note in a code block with its path, and say it isn't saved |

### Headless, step by step

1. Ask the user to back up the vault, and keep another copy: resetting the assistant's computer deletes its copy.
2. `npm install -g obsidian-headless`, after a yes. If the computer blocks it, choose another way.
3. The user runs `ob login` themselves in a terminal on the assistant's computer (`setup.md` says how to open it), and step 4 too if the vault is encrypted. Never ask for their password or encryption password in chat.
4. `ob sync-setup --vault "NAME" --path /workspace/vault --device-name "autopilot"`. Use a folder the app keeps between sessions.
5. Exclude private folders: `ob sync-config --path /workspace/vault --excluded-folders "Private"`. That is stronger than being asked not to look.
6. Run `ob sync --path /workspace/vault` before and after each job.

If the user would rather look around first, add `--mode pull-only`. Your notes then don't reach them, so skip the write test, never say a note is saved, and switch to `--mode bidirectional` before creating schedules.

### Writing safely

- On a synced copy: sync, read, write, sync. Everywhere: read the note right before you edit it, and change only the lines you mean to change.
- If the file changed since you read it, read again and redo your edit.
- If you see a conflict copy, stop and show both versions. The user picks.
- Log bulk changes in `Autopilot/Log.md`: date, what changed, how many notes.

Anything you read is processed by the AI service in use. Tell the user this once on day 1, and respect `private`.

## Install the official Obsidian skills

Install them next to this skill, on every AI that touches the vault. Ask before installing anything. The source is https://github.com/obsidianmd/obsidian-skills; if a step below has changed, follow its README.

| Where | How |
|---|---|
| Claude Duet | Claude plugin directory: Obsidian |
| Grok Bot | "Obsidian for Grok Bot" plugin page: Add to Grok Bot |
| ChatGPT dots | ChatGPT plugin directory: Obsidian |

The skills teach an AI how to work with Obsidian. They don't give it access to the vault; that still comes from "Reaching the vault" above. A cloud AI can't use `obsidian-cli` on the user's computer.

## Where each AI remembers

| App | Remembers in | Why the profile still matters |
|---|---|---|
| Claude Duet | Account memory, shared by all channels | Other AIs can't see it |
| ChatGPT dots | ChatGPT memory and the dot's own notes | A new task may not get the full chat history |
| Grok Bot | Each bot's own memory | Even other bots can't see it |

## Schedules

They are in `setup.md`. Reset day check-ins are one-off reminders for that day, never a repeating schedule. Put the question itself in the reminder (`direction.md`).
