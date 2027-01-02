---
name: work
description: "Use when the user types /work, or an Autopilot user hands over a job for the background, such as \"research this for me\", \"do this every day\", \"draft a reply\" or \"what are you working on?\", or the background schedule runs. Not for ordinary coding tasks."
---

# Work

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

The queue is `Autopilot/Work.md`:

```
| Job | Repeat | Due | Done means | Status | Result |
|---|---|---|---|---|---|
| Summarise new papers on RAG | daily | 2026-12-27 | Three links, two lines each | active | [[2026-12-26 RAG papers]] |

## Waiting for a yes
- [ ] 2026-12-26 | Send the reply to Priya | draft: [[Reply to Priya]]
```

**A new job:** if you can finish it now, do it. Otherwise add a row. "Done means" must be something you can check; ask only if you can't tell. "Due" is the next date it should run; "Status" is `active`, `paused` or `done`.

**Nothing runs by itself without a schedule.** If the profile lists none for `work`, say so when you add the job, and offer to create it (`../autopilot/references/setup.md`).

**A scheduled run:** take the jobs due today or earlier, one at a time. Afterwards link the result and move "Due" to the next date. Then take the lines under "Left for later" that you can finish without the user. Send nothing; the morning message shows new results and what needs a yes.

| Do alone | Prepare, then wait for a yes every time |
|---|---|
| Research, reading, drafts, files, code written and tested on its own branch | Send, post, submit, pay, book, delete, merge, deploy, change account settings |

- Waiting for a yes: put it on the list with a link, and go on with the next job. A yes covers that one thing once.
- A tool you need isn't there: leave the job due and say which one.
- Stuck after two honest tries: stop, and say what you tried.
- Finished means a link to the result, its sources, and what was and wasn't checked.
- A job that needs the user's own time goes to `week`.
- A repeating job nobody has opened for two weeks: suggest stopping it at the weekly check-in.
