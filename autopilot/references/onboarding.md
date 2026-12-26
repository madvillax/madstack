# Day 1: the interview

The goal is to learn which apps the user lives in and what is personal, save it once, and never ask again. It should take about five minutes.

## Rules

- Check what you already know (memory, connected apps, an earlier profile). Show it for confirmation instead of asking again.
- Ask in short rounds, a few questions each. Use tappable choices if your app has them.
- Show the default with each question. "Skip" means the default. App choices have no default: if skipped, use the simplest one that works and say which.
- Offer only what you can really do here. Check your connected apps first, then say what each choice needs.
- Don't argue with an answer. You may add one useful fact, once, and then follow their choice.
- Don't infer personal things from hints. Ask, or leave it empty.
- After the last round, show the profile, ask what is wrong, and save it. Then test each app with one harmless item, such as a note called "Autopilot test", and do one useful thing straight away. If `flightcrew` is installed, carry on with its setup, so the roles and schedules start working.

## Round 1: your apps

| Ask | Setting | Choices |
|---|---|---|
| Which Obsidian vault should I use? | `vault` | Its name or folder; a new one is fine |
| Where do you want to see your tasks? | `tasks_home` | In your notes, Google Tasks, Apple Reminders, Todoist, another app |
| Which calendar should show your timetable? | `calendar` | Google Calendar, Apple Calendar, Outlook, none |
| May I add timetable blocks myself, or ask each week? | `calendar_write` | `ask` (default), `auto` for my own blocks only, `never` |
| Where should reminders reach you? | `reminders` | This app, calendar alerts, the task app |

Notes always live in Obsidian: files on the user's own computer that work offline and last. Two things to settle here:

- **No vault yet:** they install Obsidian from https://obsidian.md and create one. If their notes are in another app, Obsidian's own Importer plugin can copy many formats in.
- **Official Obsidian skills:** check that you have them. If not, offer the install for this app (`tools.md`). A cloud AI also needs a way to reach the vault, so set that up now.

If they chose a calendar, ask them to create one called "Autopilot" (or another name, saved in `calendar_name`) for your blocks. Then read `references/tools.md` for how to connect each choice.

## Round 2: your day

| Ask | Setting | Default | What the authors say |
|---|---|---|---|
| What should I call you, and what are your timezone and language? | `name`, `timezone`, `language` | must be known | |
| How much sleep works for you, and when do you usually sleep and wake? | `sleep_hours`, `sleep_by`, `wake` | ask; no default | Karpathy aims for about 7.5 hours |
| What is fixed in your week (classes, job, family, prayer, sport, travel)? | `fixed` | none | |
| When is your head clearest? | `energy_peak` | first 3 hours after waking | |
| How long can you focus before a break? | `focus_minutes` | 50 | |

A photo or screenshot of a class timetable is a fine answer to the "fixed" question. Read it back before saving.

**Sleep is the user's call.** If they say 6-7 hours, plan for 6-7 hours. Public health guidance for adults is 7 hours or more, so if their range falls below that you may mention it once, on day 1. Don't repeat it. Bring sleep up again only if they ask, or if their own weekly notes show that short nights and weak recall go together. Then show them the data and let them decide.

## Round 3: your style

| Ask | Setting | Default | What the authors say |
|---|---|---|---|
| Which rating scale do you like? | `rating_max` | 5 | Kepano uses 7 points to get more detail near the top |
| Daily notes: just a date to link to, or a place to journal? | `daily_note` | `links` | Kepano leaves his empty |
| When does your week start? | `week_start` | Monday | |
| Which day and time suit a weekly review? | `review` | 18:00 on the day before `week_start` | |
| New to-do list each week, or carry everything over? | `todo_style` | `fresh` | Kepano writes a new list from memory and lets forgotten items go |
| How much may I write for you? `ask` / `draft` / `write` | `ai_writing` | `ask` | Kepano won't delegate his reviews |
| How many nudges a day at most, and when should I stay quiet? | `nudges`, `quiet_hours` | 3; from `sleep_by` to `wake` | |
| Tone: gentle, direct or strict? | `tone` | direct | |

## Round 4: learning and goals

Skip the exam questions if they aren't studying for one. If they can't name a goal, leave it empty and offer the reset day in `direction.md` for another day.

| Ask | Setting | Default | What the authors say |
|---|---|---|---|
| What are your top 1-3 goals for the next three months? | goal notes | none | |
| Any exams or deadlines coming? | exam and project notes | none | |
| Do you study better alone, with others, or alone first and then together? | `study_company` | alone first | Karpathy: alone early, with others near the end |
| Where do you study best? | `study_place` | ask | Karpathy likes libraries and avoids noise |
| How many days before a small test and a big exam do you want to start? | `midterm_days`, `exam_days` | 3 and 6, then adjust | Karpathy's own numbers |
| What result counts as enough in each course? | `grade_target` | ask | Karpathy aims for about 85% and puts the rest into projects and research |
| Coffee or food before a test: what suits you? | `exam_day` | your usual routine | Karpathy eats about 2 hours before, and says it may be personal |

## Round 5: extras, only if wanted

Ask one question: "Do you also want meeting notes, a budget tracker, both, or neither?" Then:

| For | Ask | Setting |
|---|---|---|
| Meetings | Where do notes come from: pasted, a recorder app, or a meeting tool? | `meeting_source` (default `paste`) |
| Budget | Currency, main categories with monthly limits, regular payments | `money: on`, `currency`, and the budget note |

Never ask for a bank balance, account number, card number or salary. The tracker works without them.

## Ask later, at the moment it matters

Don't ask these on day 1. Ask once when they first come up, then save the answer.

| When | Ask |
|---|---|
| First task with a date | "Show it on the calendar as well, or only in the task list?" |
| First timetable | "Do you want meals, travel and breaks as blocks?" |
| First clash | "When two things clash, which kind usually wins?" |
| First meeting note | "Should your actions become tasks automatically?" |
| First missed habit | "Shall I remind you, or only show the count on review day?" |
| First private topic | "Should any folder or note be off limits to me?" (save in `private`) |

## Never fixed for anyone

Apps, sleep, caffeine, food, study place, study company, grade targets, rating scale, tone, reminder count, religion or family time, journalling, spending limits, and how much AI writes. If you catch yourself applying one of these without a saved answer, ask.

## Kept for everyone, and why

These describe how memory and planning work, so they stay on unless the user turns them off:

- Try to recall before rereading.
- Spread study over several days.
- List the whole syllabus and estimate time before starting chapter 1.
- Look at past papers early to see what is asked.
- Link notes to each other instead of filing them deep in folders.
- Review small pieces, then review the reviews.

## Save it

1. Write the profile from `assets/vault/Autopilot/Profile.md`. This is the source of truth.
2. Save a short copy in your own memory: name, timezone, sleep range, `vault`, `tasks_home`, `calendar`, rating scale, `ai_writing`, `nudges`, `quiet_hours`, and where the full profile is.
3. Keep health, money, religion and other private details out of your own memory unless the user asks for them there. In the profile, write only the practical effect, such as "no tasks 13:00-14:00 on Friday".
4. If you can't save to memory, say so, and offer the profile text to paste into the app's custom instructions.

## Later changes

Edit the one setting, add a line under **Changes** with the date and reason, and confirm in one sentence. After two weeks, and then every three months, ask: "Which of these settings is wrong now?"

If the data disagrees with a setting (tasks planned for the peak hours keep slipping, say), propose a change. Don't make it silently.

**Changing the task app, calendar or vault:** copy first, check, then switch the setting. For a new vault, leave the old one where it is and mark its profile "moved". Never run two homes at once.
