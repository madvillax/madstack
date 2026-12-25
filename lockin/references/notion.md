# Notes in Notion

Use this when `notes_home: notion`. The routines are the same as in Obsidian; only the containers differ. Tool names below are from Notion's own connector and may look different in your app.

## Layout

One page called **Lockin**, with everything inside it. Create databases when they are first needed. Five empty databases on day 1 help nobody.

| Inside "Lockin" | Kind | Create it |
|---|---|---|
| Profile, Mistakes, Log | Pages | day 1 |
| Direction | Page | first reset day |
| Tasks, Weeks, Timetable | Databases | day 1 |
| Notes (captures and journal) | Database | first capture |
| Concepts, Courses, Exams | Databases | first course |
| Projects, Goals, Decisions | Databases | first one of each |
| Meetings, People, References | Databases | first one of each |
| Expenses, Budget | Databases on a **separate private page** | only if `money: on` |

If the user already has a Notion setup, fit into it: map these names to their databases, write the mapping in the profile, and add missing properties only after a yes.

## Properties

| Database | Properties |
|---|---|
| Tasks | Name; Status (To do, Doing, Done, Dropped); Due (date); Project (relation); Source (relation to Meetings); Minutes (number) |
| Weeks | Name `2026-12-21 Week`; Start (date); Free hours, Planned hours (numbers). Outcomes, Habits and Review go in the page body |
| Timetable | Name; When (date with start and end time); Kind (fixed, deep, light, rest); Status (planned, done, moved, dropped); Task (relation) |
| Concepts | Name; Course (relation); Reviewed, Due (dates); Interval (number); Recall (forgot, hard, good, easy) |
| Exams | Name; Course; Start (date); Target; Result |
| Projects | Name; Status (active, paused, done, stopped); End (date); Next (text); Goal (relation) |
| Goals | Name; Status; End (date) |
| Decisions | Name; Status (open, made); End, Review (dates); Choice; Confidence |
| Meetings | Name; Start (date); People, Projects (relations); Source |
| References | Name; Type; Author; Genre; Rating (number from 1 to `rating_max`); Finished (date) |
| Expenses | Note; Date; In or out; Amount (number in the user's currency); Category |
| Budget | Category; Limit (number) |

Use the headings from the matching template in `assets/vault/Templates/` for the page body.

## Views worth making

- Concepts: "Due now", filtered to Due on or before today, oldest first.
- Tasks: "This week", filtered by Due; and "Waiting", for tasks with no date.
- Timetable: a calendar or weekly view on When.
- Projects: "Active", showing Next and End.
- Expenses: "This month", grouped by Category with a sum of Amount.

## Working in Notion

1. **Find before you create.** Search for the Lockin page and the database first. Two "Tasks" databases is the most common mess.
2. **Fetch the database** to read its real property names before writing.
3. **Reading rows:** query the database if the tool and plan allow it. If not, open a saved view, or search inside the database. Say so if you may have seen only part of it.
4. **Recall dates:** the script can't open Notion. Run `lockin.sh next INTERVAL GRADE --exam DATE`, then write the two values it prints. Without a shell, use the table in `learning.md`.
5. **Timetable check:** write the week as table rows (format in `timetable.md`), pipe them to `lockin.sh week -`, fix what it reports, then create the rows in Notion.
6. **Budget:** add the numbers from Expenses for the month. Use a tool to add them up, not mental arithmetic.
7. **Links:** use relations between databases, and @-mentions inside text. They do the job of `[[links]]`.
8. **Authorship:** put your text in a callout titled "AI draft". The user removes the callout when the words are theirs.
9. **Deleting:** move to Trash only after a yes.

## Capture

Add a row to Notes with the user's words unchanged, and reply with one line. A thought waits for the next review; a task goes to Tasks; something to learn becomes a Concept with one question; a book, film, place or person gets a Reference or People row. Ask the user for the rating.

## Privacy and backup

- The connector can reach what the user can reach in that workspace. In a shared or work workspace, check who can see the Lockin page before writing anything personal.
- Kepano's reason for plain files is that they outlive any app. Suggest a Notion export twice a year, at the monthly review.
