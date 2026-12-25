# The timetable

A timetable is rebuilt every week from what is true that week: fixed hours, deadlines, exams, goals and tasks. It is a plan, not a promise, so changing it is normal and must be quick.

## Format

One row per block, in the Timetable section of the week note. In Notion, one row each in the Timetable database.

```
| Date | Start | End | What | Kind | Status |
|---|---|---|---|---|---|
| 2026-12-28 | 09:00 | 13:00 | College | fixed | |
| 2026-12-28 | 17:00 | 18:40 | [[Graphs]]: exercises 1-12 | deep | |
```

- **Kind:** `fixed` (can't move), `deep` (needs a clear head), `light` (email, chores, recall), `rest`.
- **Status:** empty, `done`, `moved` or `dropped`.
- A block that crosses midnight becomes two rows, ending at 24:00 and starting at 00:00.
- "What" names a result, not a subject: "exercises 1-12", not "study".

## Build it

1. **Anchors.** Sleep, `fixed`, and events already in the calendar. Meals, travel and breaks too, if the user wants them shown. Add travel time around anything in another place.
2. **Demand.** Collect tasks with their deadline, exam plan days (`lockin.sh exam`), next actions of active projects, goal work, due recall and habits. Estimate minutes for each. If you don't know, ask about the two biggest and guess the rest, marked "?". People guess low, so add about a third to anything new to them.
3. **Room.** Free hours are waking hours minus anchors. Fill about 60%. The rest will be used, just not as planned.
4. **Place, in this order:**
   1. Work with a hard deadline, planned to finish a day early.
   2. Exam study, spread over days.
   3. One block for each top goal, so urgent work never eats all of it. The one-month project on the Direction page goes first, if there is one.
   4. Recall, short and daily.
   5. Everything else.
5. **Where:** `deep` goes in `energy_peak`, in blocks of `focus_minutes` with breaks, and no more than two or three deep blocks in a row. `light` goes in the tired hours. Keep one evening or half-day empty.
6. **Check** with `lockin.sh week FILE --wake .. --sleep ..`. It finds clashes, blocks in sleep time, impossible times and overfull days. Fix everything it reports. Without a shell, check each day in time order.
7. **If it doesn't fit,** say by how much and offer cuts: drop, shrink, ask for more time, or move to next week. The user picks. Sleep and rest are not spare time.
8. **Show it** by day, short enough to read on a phone, with what was left out. After a yes, save it and copy the blocks to the calendar (`tools.md`).

```
Mon 28   09:00 College (fixed)
         17:00 Graphs: exercises 1-12, 100 min
         21:00 Recall, 10 min
Left out: blog post (no deadline), moved to next week
```

## When something changes

"Exam moved to Friday", "I'm ill today", "new assignment due Thursday".

1. Update the deadline or task at its home first.
2. Leave the past, `done` blocks and `fixed` blocks alone.
3. Rebuild only from now on, and move as little as possible. A plan that jumps around is hard to trust.
4. Run the check again.
5. Show only the difference, then ask for one yes:

```
Moved:  Graphs exercises  Thu 17:00 -> Tue 17:00
New:    Mock exam  Wed 16:00-18:00
Out:    Repo refactor (next week)
```

6. Mark the old rows `moved` or `dropped`, add the new ones, write one line under "Changes to the timetable" with the reason, and update the calendar: change or delete only `lockin` blocks.

A missed block isn't stacked on tomorrow. Ask whether it still matters, then place it again or drop it. If the user is ill or having a hard day, clear everything that can wait and keep only what has a real deadline.

## Learn from it

At the weekly review, compare planned and real: which kinds of block get done, at what times, and how far off the estimates were. Use that next week: "Assignments took about 1.5 times your estimate for three weeks, so I've planned for that." Say it before you change it.
