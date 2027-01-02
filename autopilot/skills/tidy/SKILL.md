---
name: tidy
description: "Use when the user types /tidy, or an Autopilot user says \"clean up my vault\", \"file my notes\", \"link my notes\" or \"what's messy?\", or the nightly or monthly schedule runs."
---

# Tidy

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

Links and missing properties you may fix. Everything else is a report first, then a change after a yes: rename, move, merge, delete, rewrite.

## `tidy new` (nightly, silent)

For notes made today or yesterday, going by the name, `created` or the file's time:

1. Fill in missing categories and properties you can be sure of.
2. Link the first mention of people, projects and concepts that have notes.
3. Leave one line under "Left for later" in Work for anything that needs the user: a thought with a promise in it, a clipping with no reason.

Don't change the user's sentences. Send nothing.

## `tidy` (monthly, or when asked)

1. Run `autopilot.sh check VAULT`. It finds bad ratings and dates, and projects with no next action.
2. Look for concept notes with no links; suggest two each.
3. Look for two notes about the same thing; suggest which to keep.
4. Look for links to missing notes used three or more times: those are notes waiting to be written.
5. Ask which of the loose thoughts still matter. Turn those into a concept, a task or a project. Leave the others where they are; nothing has to be deleted.

Report in ten lines at most, worst first. Ask one yes for the safe fixes and a separate one for each deletion. Write bulk changes in `Autopilot/Log.md`.
