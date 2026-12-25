---
name: lockin-squad
description: Splits a personal life management system across several always-on AI agents - Claude Duet channels, Grok Bots, ChatGPT dots, or a mix of them sharing one set of notes in Obsidian or Notion. Use it when the user asks which bots or channels to create, what each one should do, wants ready-to-paste instructions for each, wants to schedule briefs, quizzes, timetables and reviews across agents, asks which agent handles meetings, tasks, calendar or budget, wants to run a reset day across agents, or when agents repeat each other, lose context or send too many messages. Pairs with the lockin skill, which holds the study, planning and review methods.
---

# Lockin Squad

One assistant is enough for most people. Several help when work must continue while the user is away, or when one long chat mixes studying, projects and notes until nothing is easy to find. This skill decides who does what and gives the text to paste.

The methods (how to quiz, plan, build a timetable, handle meetings and money, and review) live in the `lockin` skill. Install both. If an agent can't load skills, the pasted instructions below still carry the essentials.

## Three rules that keep a team working

1. **The notes are the shared memory.** Channels on one platform may share memory, separate bots often don't, and two companies' AIs never do. So settings live in the profile (`Lockin/Profile.md` in Obsidian, or the Profile page in Notion), and every agent reads it first.
2. **One owner for each note, database, task list and calendar.** Others may read it, but only the owner edits it. Two agents editing one note is how text gets lost, and two agents writing to one calendar is how doubles appear.
3. **One voice to the user.** Only the Lead sends notifications. The rest work in their own channel and hand over anything urgent. Otherwise five helpful agents become fifteen interruptions a day.

## Set up

Do these in order. Confirm before creating bots, channels or schedules.

1. **Profile.** If it is missing, run the day 1 interview from `lockin` once, with the Lead only. It asks which apps the user wants: Obsidian or Notion for notes, where tasks should show, and which calendar. No other agent asks those questions again.
2. **Access.** Read `references/shared-notes.md` and prove it works: write a test line, then have the user see it on their own device. Do the same with one test task and one test calendar block.
3. **Platform.** Read the matching file and follow it:
   - Claude Duet: `references/claude-duet.md` (channels that share one memory)
   - Grok Bot: `references/grok-bot.md` (separate bots that share one computer)
   - ChatGPT dots: `references/chatgpt-dots.md` (usually one dot, several threads)
   - More than one of these: also read `references/mixed.md`
4. **Start with two:** Lead and Study, or Lead and Projects. Add the next role after the first two have been useful for two weeks. A role with nothing recurring to do is not worth having.
5. **Fill in the brackets** in the pasted instructions from the profile. Never paste text with an empty bracket.
6. **Schedules.** Create them, state the timezone, run each once by hand.
7. **Board.** Write who owns what in `Lockin/Board.md` (template at the end).

## The roles

| Role | Job | Owns (only it writes these) | Regular output |
|---|---|---|---|
| **Lead** | Day, week and timetable, capture, sorting requests, decisions, expenses, all notifications | Week notes and timetable, the task list, the Lockin calendar, reset day check-ins, new captures, Decision notes, `Money/`, Profile, Board | Morning start, day close, new timetable each week |
| **Study** | Lecture and reading notes, teaching, recall, exam plans, explain-back | Course, Exam and Concept notes, Mistakes | Quiz on what is due |
| **Projects** | Goals, projects, next actions, stuck work, meeting notes and follow-ups | Project, Goal and Meeting notes | One status line in each project note before the weekly review |
| **Library** | Clippings, references, ratings, links, tidy-up | `References/`, `Clippings/`, `Categories/`, `Templates/` | Monthly notes report |
| **Review** | Weekly, monthly and yearly reviews, reset day, habits, gaps, month-end budget summary | Month and Year notes, Direction, the Review section of the week note | Weekly review |

Optional, only for a real need: **Speaking** (explain-back, interview and language practice; hands errors to Study) and **Career** (applications, contacts, portfolio; owns its own project notes).

The week note is the one note with two writers, at different times: Lead during the week, Review only in the Review section on review day.

**Timetable, tasks and calendar have one writer: the Lead.** Study hands over exam study hours, Projects hands over deadlines and meeting actions, and the Lead fits them together. When a deadline changes, whoever hears it first writes a handoff, and the Lead rebuilds the rest of the week. This is the only way the hours add up.

**Money is read by two roles only:** Lead logs it, Review reads monthly totals. Tell the others not to open it. A separate Money role is worth it only if the user wants to talk about spending often; it then takes over `Money/` from the Lead.

**A reset day has one host:** Review, or the Lead if there is no Review yet. The method is in `references/direction.md` of the `lockin` skill.

1. The host asks the morning and evening questions in one private chat, and saves the Direction page in the user's words. Raw answers never go into Handoffs or the Board.
2. The Lead sends the check-ins, at most three and inside `nudges`, and pauses other notifications that day except urgent ones.
3. The host hands the one-year result and one-month project to Projects, which makes the notes, and tomorrow's actions to the Lead, who puts them in the timetable.
4. Every agent may read Direction. Only the host edits it, and only with the user.

How the thirteen goals are shared:

| Goal | Main role | Helps |
|---|---|---|
| Direction | Review | Projects turns it into a goal and a project, Lead finds the time |
| Active recall and retention | Study | |
| Review and spaced reinforcement | Study | Lead finds the time |
| Communication and explanation | Study, or Speaking | |
| Knowledge capture and organisation | Library | Lead captures, Study and Projects write notes |
| Feedback and gap analysis | Review | Study supplies evidence |
| Consistency and habits | Review | Lead logs them |
| Progress and accountability | Review | Projects |
| Decisions and priorities | Lead | |
| Time and energy, timetable | Lead | Study and Projects send hours and deadlines |
| Projects and goals | Projects | |
| Less stress through structure | Lead | everyone, by staying quiet |
| Long-term compounding | Review | Projects |

## Handing work over

Append one line to `Lockin/Handoffs.md` (create it if missing). In Notion, use a Handoffs database with Date, From, To, Request, By, Link and Done. Everyone may append; nobody edits another agent's line, except to tick it when done.

```
- [ ] 2026-12-25 14:10 | Study -> Lead | Graph exam needs 6 h more than planned | by 2026-12-27 | [[Graphs Exam]]
```

- Write what is needed, by when, and one link. The receiver won't have seen your chat.
- Each agent checks its open lines at the start of every run.
- If a line passes its date, the Lead decides: do it, move it or drop it.
- Never pass a request in a circle. If it comes back to you, take it to the user through the Lead.
- A handoff is not permission. An action that needs the user's yes still needs it, whichever agent asks.

## Attention budget

The profile's `nudges` is the total for the whole team, not for each agent. The Lead spends it. Others post silently in their own channel, or not at all when there is nothing new. Something is urgent only if waiting until the next morning start would cause real harm, such as a deadline today.

## What needs a yes

Anything sent to another person, payments, deletions, bulk edits, changes to the user's own writing, changes to calendar events the team didn't create or that involve others, and any new agent or schedule. Reading, drafting, quizzes, recall dates, logging expenses the user reports and the agent's own files don't. New timetable blocks follow `calendar_write`.

## Weekly health check (Lead, five minutes)

- Did each agent produce something the user used this week? Two weeks of nothing: pause it and pass its files to the Lead.
- Did two agents say the same thing? Fix the ownership table.
- Did the user ignore messages? Send fewer.
- Is background work eating too much of the plan limit? Run it less often.

## Board template

```markdown
# Board

| Role | Where it runs | Owns | Schedule | Last useful output |
|---|---|---|---|---|
| Lead | | Week notes, timetable, tasks, calendar, captures, decisions, money, Profile, Board | | |

## Rules
- Notes: (Obsidian or Notion). Tasks: (app). Calendar: (app, calendar name).
- Only the owner edits a note. Everyone may append to Handoffs.
- Only the Lead writes tasks and calendar blocks.
- Only the Lead sends notifications.
- Access: (method, and who syncs)
- Private, do not read: Money (except Lead and Review), (other folders or pages)
```
