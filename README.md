<p align="center">
  <img src="assets/madstack.png" alt="madstack" width="100%">
</p>

Skills I've built to get the most out of my AI agents. Each one is a folder of plain Markdown in the open Agent Skills format, so it works with Claude, ChatGPT, Codex, Grok Bot and any other app that supports skills.

| Skill | What it does |
|---|---|
| [**autopilot**](autopilot/SKILL.md) | Plans your week, helps you study, and keeps you following through. Your notes stay in your own Obsidian vault. |
| [**flightcrew**](flightcrew/SKILL.md) | Splits autopilot across six agents that share one vault, so each has a clear job and they don't talk over each other. |

## Install

You need [Obsidian](https://obsidian.md) and two sets of skills: Obsidian's own, and these.

**1. The official Obsidian skills.** They teach your AI how to read and write a vault properly. Autopilot uses them for all its vault work.

| Your AI | How to add them |
|---|---|
| Claude | Add **Obsidian** from the Claude plugin directory |
| Claude Code | `claude plugin marketplace add obsidianmd/obsidian-skills`<br>`claude plugin install obsidian@obsidian-skills` |
| ChatGPT, Codex, dots | Add **Obsidian** from the ChatGPT plugin directory |
| Everything else | `npx skills add https://github.com/obsidianmd/obsidian-skills` |

Cursor, Grok Bot, Antigravity, Hermes, Kiro and OpenClaw have their own Obsidian plugin too. See [Obsidian's install guide](https://github.com/obsidianmd/obsidian-skills#installation).

**2. These skills.**

```bash
npx skills add madvillax/madstack
```

Just want one? Add its name:

```bash
npx skills add madvillax/madstack --skill autopilot
```

You can also copy a folder into wherever your agent keeps its skills. If your app doesn't support skills, paste in `autopilot/SKILL.md` and `autopilot/references/onboarding.md` as custom instructions.

## autopilot

Say **"set me up"** first. It asks which vault, calendar and task app you use and how you like to work, saves the answers to a profile, and follows them from then on.

After that, just talk to it:

| Say | Get |
|---|---|
| "Plan my week" | A timetable built around your fixed hours, deadlines and energy |
| "The exam moved to Friday" | Only the rest of the week rebuilt, showing what changed |
| "Quiz me" | Questions on what's due, spaced so you remember it |
| "Here are my meeting notes" | Decisions, and who does what by when |
| "Spent 250 on food" | A logged expense and what's left this month |
| "Weekly review" | What happened, what slipped, and one change to try |
| "I'm stuck" | A guided reset day that ends with a direction and a plan for tomorrow |

It asks before deleting, sending or rewriting anything of yours, and it keeps nudges to the limit you set.

### Helper script

Dates, clashes and sums are easy for an AI to get wrong, so [`autopilot.sh`](autopilot/scripts/autopilot.sh) does them. It needs only a shell and `awk`, and runs on macOS, Linux, WSL and Git Bash.

```bash
sh autopilot/scripts/autopilot.sh init ~/Notes    # add starter files, never overwrites
sh autopilot/scripts/autopilot.sh due ~/Notes     # what to recall today
sh autopilot/scripts/autopilot.sh                 # every command
```

## flightcrew

Six agents that work together through your vault. Start with Main, Scheduler and Librarian, then add the rest.

| Role | Job |
|---|---|
| **Main** | Manages the others, and runs your goals, decisions and reviews. The one that messages you |
| **Scheduler** | Deadlines, tasks, timetable, calendar and meetings |
| **Librarian** | Keeps your Obsidian vault filed, linked and easy to search |
| **Orchestrator** | Does the work: research, code, drafts, emails and daily jobs |
| **Social** | People, events, social media and your budget |
| **Tester** | Teaches you, quizzes you, and runs weekly and monthly tests |

They pass work to each other through one shared list. Nothing gets sent, posted, paid for, deleted or merged without your yes.

It comes with ready-to-paste instructions for [Claude Duet](flightcrew/references/claude-duet.md), [Grok Bot](flightcrew/references/grok-bot.md), [ChatGPT dots](flightcrew/references/chatgpt-dots.md), or [a mix of them](flightcrew/references/mixed.md). Install `autopilot` too, because it holds the methods.

## Credits

Autopilot builds on:

- **Obsidian**, [obsidian-skills](https://github.com/obsidianmd/obsidian-skills), the official skills autopilot relies on
- **Steph Ango (kepano)**, [How I use Obsidian](https://stephango.com/vault), for notes and reviews
- **Andrej Karpathy**, [advice to students](https://cs.stanford.edu/people/karpathy/advice.html), for studying and exams
- **Dan Koe**, [How to fix your entire life in 1 day](https://letters.thedankoe.com/p/how-to-fix-your-entire-life-in-1), for the reset day
