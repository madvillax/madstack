---
name: meeting
description: "Use when the user types /meeting, or an Autopilot user says \"here are my meeting notes\", pastes a call transcript, or asks \"prepare me for the call\" or \"what did we agree?\"."
---

# Meeting

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

Two things matter: what was decided, and who does what by when. A lecture or talk is for `study`.

## Before

Under 100 words: who is coming, what was decided last time, open actions on both sides, and the one thing the user wants from it. Read earlier notes with the same people or project first.

## After

Rough notes, a transcript, a recording's summary or just talking: all fine. If a meeting tool is connected, offer to fetch the notes.

1. Make `YYYY-MM-DD Topic` from the Meeting template. No date given: use today and say so. Keep the user's own notes unchanged under "My notes".
2. Fill in: a summary in three lines marked as an AI draft, decisions, actions, open questions.
3. Actions look like `- [ ] What | who | by YYYY-MM-DD`.
4. Link people, projects and concepts.
5. Reply with the decisions, the user's own actions, and the one question that matters most.

**Don't guess.** Nobody said who or when: write `who?` or `by ?`, and ask about the ones that matter. "We should probably" is not a decision. Speaker names in transcripts are often wrong, so check before you pin a promise on someone.

## Follow through

- **Their actions** become tasks in `tasks_home`, linked to the note. Ones that need time go to `week`; ones you can do go to `work`.
- **Other people's actions** stay in the note. When one is late, offer a short, friendly draft at the weekly check-in. The user sends it.

## Other people

Remind the user once to ask before recording; rules differ by place. If work notes would land in a personal vault, ask once where they belong and save the answer.
