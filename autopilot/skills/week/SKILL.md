---
name: week
description: "Use when the user types /week, or an Autopilot user says \"plan my week\", \"make my timetable\", \"the exam moved\", \"I'm ill today\", \"new deadline Thursday\" or \"put it in my calendar\", or a schedule asks for tomorrow's plan."
---

# Week

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

A timetable is rebuilt from what is true this week. It is a plan, not a promise, so changing it must be quick.

| They want | Do |
|---|---|
| The week planned | **Plan**, then **Build** |
| Something moved, illness, a new deadline | **Change** |
| `week tomorrow` (the evening schedule) | **Evening** |

## Plan

One note per week, named by its first day: `2026-12-21 Week`.

1. Ask "What needs to happen this week?" before showing last week's list. What nobody remembers is often safe to drop.
2. Then check the hard edges: calendar, exams, project ends, meeting actions, bills, promises. Show anything with a date or another person attached that they missed, and the open lines in Work.
3. Pick up to three outcomes, each finished or not finished.
4. Write a "Not this week" list.

## Build

One row per block, in the Timetable of the week note:

```
| Date | Start | End | What | Kind | Status |
|---|---|---|---|---|---|
| 2026-12-28 | 09:00 | 13:00 | College | fixed | |
| 2026-12-28 | 17:00 | 18:40 | [[Graphs]]: exercises 1-12 | deep | |
```

Kind: `fixed`, `deep`, `light`, `rest`. Status: empty (not known yet), `done`, `missed`, `moved`, `dropped`. "What" names a result, not a subject. A block over midnight becomes two rows, ending 24:00 and starting 00:00.

1. **Anchors:** `fixed`, `review`, calendar events, travel time. Write them as rows too, so the check sees them. Sleep needs no row; the check gets it from the times.
2. **Demand:** tasks, exam days, next actions, goal work, recall, habits, with minutes for each. People guess low: add a third to anything new to them.
3. **Room:** fill about 60% of the free hours.
4. **Place in this order:** hard deadlines, finished a day early; exam study, spread out; one block per top goal, the one-month project first; short daily recall; the rest.
5. **Where:** `deep` in `energy_peak`, in blocks of `focus_minutes`, no more than three in a row. `light` in tired hours. Keep one evening or half-day empty.
6. **Check:** `autopilot.sh week FILE --wake [wake] --sleep [sleep_by]`, with the times from the profile. Fix everything it reports.
7. **Doesn't fit:** say by how much and offer cuts: drop, shrink, ask for more time, move to next week. The user picks. Sleep is not spare time. Keep the "Won't trade" lines in Direction.

Show it by day, short enough for a phone, with what was left out. After a yes, save it and copy the blocks to the calendar.

## Change

1. Save the new fact where it lives: the exam, project or task. An exam moved: redo its plan with `../study/references/exam.md`.
2. Leave the past, `done` and `fixed` blocks alone. Rebuild only from now on, and move as little as possible.
3. Check again, show only the difference, ask for one yes:

```
Moved:  Graphs exercises  Thu 17:00 -> Tue 17:00
New:    Mock exam  Wed 16:00-18:00
Out:    Repo refactor (next week)
```

4. Mark old rows, add new ones, write one line with the reason under "Changes to the timetable", and update only your own calendar blocks.

**Ill or a hard day:** clear today at once, without asking, except for what is due by tomorrow. Exam study can wait a day. Say what you cleared, and propose new places for it when they're better.

**A missed block** isn't stacked on tomorrow. If it has a deadline, give it the next free slot. If not, ask whether it still matters.

Rows for next week go in next week's note. Make it from the template if needed, and leave the outcomes for the user.

## Evening (silent)

1. Mark today's blocks from their check-in. No answer and nothing in the notes that shows it: leave the status empty, and add one line for `today` under "Left for later" to ask about it.
2. Write tomorrow's rows with **Build**. Something due within 48 hours that may not be finished gets time, marked "if still open". Add rows only: if a block the user already agreed to has to move, leave it and put the move under "Waiting for a yes".
3. Calendar changes that need a yes go there too. Send nothing.

## Learn

Compare planned and real each week. "Assignments took 1.5 times your estimate for three weeks, so I've planned for that." Say it before you do it.
