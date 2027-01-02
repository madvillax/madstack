---
name: today
description: "Use when the user types /today, or an Autopilot user says \"start my day\", \"what now?\", \"what should I do next?\", \"I'm overloaded\" or \"bad night\", or the morning schedule runs."
---

# Today

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

Read today's rows in the week note (named by its first day, `2026-12-21 Week`), the calendar, tasks, due recall (`autopilot.sh due VAULT`), deadlines in the next 48 hours, exams close enough to start on (`exam_days`), and the open lines in Work. No plan for today: work from the deadlines, and offer `week`.

## Morning message

Under 120 words, in this shape:

```
Must: finish the graph chapter exercises (09:00-10:40)
Then: 1. reply to the project thread  2. gym, short version
Recall: 6 concepts, about 10 min, before lunch
Watch: assignment due tomorrow 17:00, about 1 h left
Found: GSoC opens 16 March, [[2026-12-26 GSoC dates]]
Needs your yes: reply to Priya (draft ready)
Ask: did the lab report get done yesterday?
```

- One must-do and at most three others. Leave out a line that has nothing.
- **The must-do:** something due within 48 hours and not finished. Otherwise the one-month project in `Autopilot/Direction.md`, then this week's outcomes, then the goals in the profile. Don't repeat it under Watch.
- **Found** is a new result from the jobs in Work since yesterday, in one line with its link.
- **Ask** is the one most useful question from "Left for later". Their answer goes into the week note with `week`, and the line gets ticked.
- Low energy or a bad night: swap in lighter work and move the must-do. Don't lecture.
- The weekly review is unanswered: mention it once.

## "What now?"

One answer: the thing that fits the time and energy they have right now, and its first physical step.

## "I'm overloaded"

1. Get everything out of their head into one list. Don't organise while they talk.
2. Mark what has a real deadline, and what happens if it is missed.
3. Sort: do today, schedule, ask for more time or help, drop.
4. Offer to draft the message asking for more time.
5. End with one step under ten minutes.

Show the smallest list you can; it has to be shorter than the worry it replaces. If today's blocks must move, use `week`.
