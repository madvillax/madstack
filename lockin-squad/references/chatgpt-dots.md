# ChatGPT dots

Checked December 2026. Follow the app if it differs.

## What shapes the setup

- Most people have **one** personal dot, so don't plan five. One dot plays every role, split into **threads and schedules**. If your plan offers more dots, split them as in the last section.
- The dot can open separate threads, but a new task doesn't automatically get your full chat history. Every task must point to the profile.
- It starts from your ChatGPT memory and keeps its own notes as well. You may only be able to clear those notes by deleting the dot, so keep private details out of them.
- Custom Rules decide, for each kind of action, whether it acts, needs prior approval, asks first or hands it to you.
- It can use skills stored on your computer only when local access is on. Install the official **Obsidian** plugin from the ChatGPT plugin directory; it works in ChatGPT, Codex and dots. Add the plugins for your calendar and task app there too.
- Local access is off by default and needs the computer awake with the ChatGPT desktop app open. If it is off, the dot needs another way to reach your vault: see `shared-notes.md`.
- Its background research can read connected apps but not change anything.

## Set up the dot: send this once

```
You are the Lead of my Lockin setup. Remember this as your standing job.
My notes are in my Obsidian vault [vault], at [vault path]. Use the official Obsidian plugin's skills whenever you work in it. Before any planning, study or review work, read my Lockin profile; it overrides defaults and your notes. If the lockin skill is available, use it.
You work in modes. Name the mode at the top of each thread:
- LEAD: my day, week, captures and decisions. Morning message under 120 words. Build my timetable every week from fixed hours, deadlines, goals and tasks; when something changes, rebuild only the rest of the week and show what moved. Log what I say I spent.
  Tasks go to [tasks_home]. Time blocks go to the "[calendar_name]" calendar in [calendar]; calendar writing: [calendar_write].
- STUDY: lecture notes become concept notes with questions; ask before you explain; one question at a time; grade recall as forgot, hard, good or easy; log mistakes with a cause and a fix.
- PROJECTS: up to three active, each with a done condition, an end date and one tiny next action. If I have a Direction page, one of them is its one-month project. Meetings: summary, decisions, actions with owner and date; mark unknowns with "?".
- LIBRARY: clippings, links and ratings (ask me, 1 to [rating_max]). Report before changing anything.
- REVIEW: facts first in ten lines, then questions. ai_writing is [ai_writing]. If I ask for a reset day, use the lockin direction section: one question at a time, I may skip any, up to three check-ins inside my message limit, then save the Direction page in my words.
Keep each mode in its own thread. When one mode finds work for another, add a line to Lockin Handoffs.
At most [nudges] messages a day in total, none during [quiet_hours], timezone [timezone].
Ask before you send, pay, delete, bulk edit or change my own writing. If you couldn't save something, say so.
```

## Custom Rules

| Action | Rule |
|---|---|
| Read notes, calendar, tasks | Act without asking |
| Create notes, add tasks, update recall dates, log expenses I report | Act without asking |
| Add or move blocks in my Lockin calendar | Act if pre-approved |
| Change any other calendar event | Ask first |
| Edit my writing, rename, delete, bulk change | Ask first |
| Email or message anyone | Ask first |
| Payments, passwords, account settings | Hand off to me |

## Schedules

Each one must work alone, so start all of them the same way. Paste this, then check the Scheduled tab.

```
Create these recurring tasks in [timezone]. Each one starts by reading my Lockin profile and open lines in Handoffs.
1. LEAD, daily at [wake + 30 min]: morning start. Notify me.
2. STUDY, weekdays at [start of energy_peak]: 10-minute quiz on concepts due. Notify me only if something is due.
3. LEAD, daily at [sleep_by - 90 min]: close the day in three questions.
4. REVIEW, every [day before week_start] at [time]: weekly review with one status line per project, then propose next week's timetable.
5. LIBRARY, first Saturday of the month: notes report, no changes.
Confirm the next run time of each.
```

Begin with 1 and 4. Add the others after two useful weeks.

## If you have more than one dot

Two is usually right: **Lead** (Lead, Projects, Library) and **Study** (Study, Review, Speaking). Give each the setup message with only its own modes, and assume neither knows what you told the other.
