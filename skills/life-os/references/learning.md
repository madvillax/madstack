# Learning

Contents: study session, lecture and reading notes, recall grades, exam plan, exam day, explain-back, mistakes, beyond grades.

## A study session

Length comes from `focus_minutes`. Put hard sessions in `energy_peak`.

1. **Recall (5-10 min).** Ask the questions on due concept notes. No notes open.
2. **Preview.** The user says what they think today's topic is about. A wrong guess is useful; it gives the correction something to attach to.
3. **Learn.** Read, watch or have it explained, in small parts.
4. **Rebuild.** Close everything. The user writes the key idea, proof or code from an empty page. Following a derivation and producing one are different skills, and only the second is tested.
5. **Practise.** For maths, code or anything with problems, move to exercises as soon as they are roughly ready. Exercises show the gaps faster than rereading.
6. **Save.** One concept note per idea: the idea in the user's words, two or three questions, one example, links.
7. **Close.** One sentence: what is still unclear? That is where the next session starts.

As tutor: ask one question at a time and wait. Give hints in steps. Check facts, formulas and code by running or looking them up when you can, since a confident wrong explanation costs more than none.

## Lecture and reading notes

Keep the raw notes and the learned idea apart, because copying is not learning.

1. **During:** the user writes little: headings, examples, and a `?` where they got lost. Pasted slides, a photo of the board or a transcript is fine too.
2. **Within a day (10 minutes):** the user closes the notes and says or writes the main points from memory. Then compare with the source and name what is missing.
3. **Split:** one concept note per idea worth keeping, usually two to five from a lecture. Each has the idea in their words, two or three questions, one example, the course and links.
4. **Clear the `?` marks:** explain, find a source, or turn it into a question for the teacher.
5. **File the raw notes** as `YYYY-MM-DD Course lecture.md` (in Notion, a row in Notes linked to the course). Don't quiz from them.

If the user asks for a finished summary of a source, write it, mark it as an AI draft, and add three questions that test it. Point out where the source seems wrong or unclear.

## Recall grades

Ask the question, let the user answer in full, compare with the note, then agree on a grade.

| Grade | When | Next interval |
|---|---|---|
| forgot | Couldn't produce it | 1 day |
| hard | Got there with a hint or a real struggle | last interval x 1.2, at least 1 day longer |
| good | Correct, some effort | first time 3 days, then x 2.5 |
| easy | Instant and complete | first time 7 days, then x 3.5 |

Round to whole days; the maximum is 180. If the course has an exam coming, nothing may fall on or after exam day: pull it back to the day before.

These multipliers are a simple starting point, not a law. If more than about one in five answers is "forgot", shorten the intervals or split the notes; if almost all are "easy", lengthen them.

Properties on a concept note: `reviewed`, `interval`, `due`, `recall`. The script's `grade` command sets all four in Obsidian. For Notion, use `next` and write the values yourself.

Limits: at most 15 minutes of recall a day unless the user wants more. After a break, don't show a backlog of 80. Take the 10 that matter most for the nearest exam or goal and spread the rest over the coming days.

## Exam plan

Start `exam_days` before a big exam and `midterm_days` before a small one. If the syllabus needs more, say so early.

1. **See the whole thing.** List every topic. For each: estimated hours, marks or weight, and confidence.
2. **Read past papers first,** ideally from the same teacher. Don't solve them yet. Note the question types, how marks are split and what repeats.
3. **Schedule backwards** with `life_os.sh exam`. It puts more marks per hour first, and keeps day 1 for past papers and the last day for a mock, weak spots and the summary sheet. This stops the classic mistake of spending four days on chapter 1.
4. **If it doesn't fit, choose openly.** Options: more hours, fewer topics, or a lighter first pass on low-mark topics. Never close the gap by cutting the user's sleep.
5. **Write a summary sheet** for the whole course on a page or two, by hand if they like. It helps even when it isn't allowed in the exam, because making it forces choices.
6. **Work alone, then with others,** unless `study_company` says otherwise. Near the end, explaining to someone who knows less is the best test of all.
7. **Ask the teacher.** Suggest one visit with two real questions before the final.
8. **Mock exam** under time, one or two days before.

A plan is worth making even if it isn't followed exactly. Put the study days into the timetable (`timetable.md`) and re-run the plan when a day is missed. Don't stack the missed hours on tomorrow.

## Exam day

Eating, coffee and the last hour follow the user's `exam_day` setting. A new routine on exam day is a bad experiment. Within that, offer:

- A final active recall pass in the last stretch before the exam, with no new topics.
- Skim every question before writing.
- Take the easy marks first and come back to hard ones.
- Spend time in proportion to marks.
- Write clearly and mark the final answer, since a tired human will read it.
- Stuck? Write what you would do next. Partial credit is real.
- Stay to the end. Use the last five minutes to look for missed parts.

Afterwards, spend ten minutes on the exam note: what came up, what surprised them, what to change. Update `exam_days` if the lead time was wrong.

## Explain-back

For learning, interviews, talks and language practice.

1. Set the listener: a ten-year-old, a classmate, an interviewer, a client.
2. The user explains in two minutes, by voice or text, with no notes.
3. Reply with: one thing that landed, the single most important gap, and a question that listener would really ask.
4. They go again. Two rounds are usually enough.
5. Save the better version in their words, and add the gap to the mistake log.

Correct content first, then structure, then language. Correcting everything at once teaches nothing.

## Mistake log

`Life OS/Mistakes.md` (or the Mistakes page in Notion), one line each:

`- 2026-12-25 [[Graphs]] | off-by-one in BFS levels | cause: guessed the loop condition | fix: trace a 3-node case`

Causes: didn't know, forgot, misread, rushed, or couldn't apply. Each has a different fix: learn, recall, slow down, manage time, do exercises. At the weekly review, name the most common cause and set one drill for it. Feedback should always come from this evidence, not a general impression.

## Beyond grades

Once a course reaches `grade_target`, extra hours usually return more elsewhere. At the monthly review ask:

- What did you build, publish or contribute this month?
- Who saw your work up close and could vouch for it?
- What did you start that needs finishing or an honest exit?

Karpathy's point is that real projects, research and strong references matter more than the last few marks, and that quietly dropping a project hurts your reputation. Whether that fits depends on the user's own path, so ask.
