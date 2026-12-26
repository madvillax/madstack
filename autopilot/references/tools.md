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

Try in this order and say which one you are using:

1. **Local files.** You run on the user's computer with access to the vault folder. Follow `obsidian-markdown`.
2. **Obsidian CLI** (`obsidian-cli`). The desktop app is open and the `obsidian` command works. Best for renaming and moving, because links get updated.
3. **Obsidian Headless** (`obsidian-headless`). For a cloud computer. `ob sync` needs Node.js 22+ and a paid Obsidian Sync plan. The user runs `ob login` themselves; never ask for their password. Back up first, and don't run Headless and the desktop app's Sync on the same vault on the same device.
4. **Git or a cloud drive,** if the vault is already kept there and you have a connector.
5. **No access.** Print each note in a code block with its path, and say it isn't saved yet.

Anything you read is processed by the AI service in use. Tell the user this once on day 1, and respect `private`.

## Install the official Obsidian skills

Install them next to this skill, on every AI that touches the vault. Ask before installing anything. The source is https://github.com/obsidianmd/obsidian-skills; if a step below has changed, follow its README.

| Where | How |
|---|---|
| Claude, Duet | Claude plugin directory: Obsidian |
| Claude Code | `claude plugin marketplace add obsidianmd/obsidian-skills`, then `claude plugin install obsidian@obsidian-skills` |
| ChatGPT, Codex, dots | ChatGPT plugin directory: Obsidian. In a terminal: `codex plugin marketplace add obsidianmd/obsidian-skills`, then install Obsidian from the plugin directory |
| Grok Bot | "Obsidian for Grok Bot" plugin page: Add to Grok Bot |
| Cursor | Cursor Marketplace: Obsidian |
| Antigravity | `agy plugin install obsidian@antigravity-plugins-partners` |
| Hermes Agent | `hermes plugins install obsidian` |
| Kiro | `kiro-cli powers install obsidian` |
| OpenClaw | `openclaw plugins install @obsidian/obsidian` |
| Copilot, OpenCode and others | `npx skills add https://github.com/obsidianmd/obsidian-skills` |

The skills teach an AI how to work with Obsidian. They don't give it access to the vault; that still comes from "Reaching the vault" above. A cloud AI can't use `obsidian-cli` on the user's computer.

## Install this skill

It is a folder in the open Agent Skills format, so any app that supports skills can load it. If an app has no skill support, paste `SKILL.md` and `references/onboarding.md` into its custom instructions or project files. The script won't run there; everything else works.

## Where each AI remembers

| App | Remembers in | Why the profile still matters |
|---|---|---|
| Claude | Account memory | Other AIs can't see it |
| ChatGPT | Saved memory | Other AIs can't see it |
| Grok Bot | Each bot's own memory | Even other bots can't see it |
| Coding agents | `CLAUDE.md`, `AGENTS.md` or similar | It should point to the profile, not copy it |

## Schedules

Use the app's own scheduled tasks, routines or reminders. If it has none, offer calendar events with the prompt in the description. A promise to "remind you later" without a real schedule is false, so don't make one.

Work out the times from the profile and confirm them before creating anything:

| Task | When | Prompt |
|---|---|---|
| Morning start | `wake` + 30 min | "Use autopilot. Start my day." |
| Recall | in or just before `energy_peak` | "Use autopilot. Quiz me on what is due, 10 minutes." |
| Close the day | `sleep_by` - 90 min | "Use autopilot. Close my day." |
| Weekly review and new timetable | the evening before `week_start` | "Use autopilot. Weekly review, then build next week's timetable." |
| Monthly review and budget | first weekend of the month | "Use autopilot. Monthly review." |

Reset day check-ins are one-off reminders for that day, never a repeating schedule. Put the question itself in the reminder (`direction.md`).

Start with two: the morning start and the weekly review. Add another when those have been useful for two weeks. Always state the timezone, run each task once by hand, and check the next run time the app shows. Background runs usually count against the user's plan limits.

Each scheduled prompt must stand alone, because the run may not see this conversation. A run with nothing useful to say should end without a message.
