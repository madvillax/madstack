---
name: quiz
description: "Use when the user types /quiz, or an Autopilot user says \"quiz me\", \"test me\", \"what's due?\" or \"what do I keep getting wrong?\", or a quiz or test schedule runs."
---

# Quiz

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

`autopilot.sh due VAULT` lists what is due. Nothing due on a scheduled run: send nothing.

1. Ask one question from a due Concept note. Notes closed.
2. Let them answer in full. Stuck: a hint, then a bigger one, then the answer.
3. Compare with the note, say what was missing, and name the grade you'd give. They can change it; no reply means it stands.
4. Save it: `autopilot.sh grade VAULT "Note name" good`. Changing a grade the same day: add the `--from` number the first save printed, so the gap isn't multiplied twice.
5. Next question. When nothing is left, say so and stop.

| Grade | When | Next time |
|---|---|---|
| forgot | Couldn't produce it | 1 day |
| hard | Needed a hint or a real struggle | last interval x 1.2, at least 1 day longer |
| good | Correct with some effort | first 3 days, then x 2.5 |
| easy | Instant and complete | first 7 days, then x 3.5 |

The longest gap is 180 days, and nothing lands on or after the day of that course's exam. The script does this; without it, set `reviewed`, `interval`, `due` and `recall` in the note by hand.

- At most 15 minutes a day unless they want more.
- After a break, never show a backlog of 80. Take the ten that matter most for the nearest exam or goal and spread the rest.
- More than one in five is "forgot": split the notes or shorten the gaps. Almost all "easy": lengthen them.

## Mistakes

One line each in `Autopilot/Mistakes.md`:

`- 2026-12-25 [[Graphs]] | off-by-one in BFS levels | cause: guessed the loop condition | fix: trace a 3-node case`

Causes: didn't know, forgot, misread, rushed, couldn't apply. Each has its own fix: learn, recall, slow down, manage time, do exercises.

## `quiz test` (weekly, or monthly for the last one of a month)

Ten questions, twenty for a month: half from this period, a third from older notes, the rest from Mistakes. Use new examples, not the wording in the notes. Mark it at the end, not after each answer. Save a line in `Autopilot/Tests.md` with the score and weak spots, and compare only with their own earlier tests. A weak topic that needs time goes under "Left for later" for `week`.
