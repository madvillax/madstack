<p align="center">
  <img src="assets/madstack.png" alt="madstack" width="100%">
</p>

Skills that let one always-on AI assistant run your week. Made for **Claude Duet**, **Grok Bot** and **ChatGPT dots**: assistants that work on a schedule and message you first.

You need just one of them, and both skills:

| Skill | What it does |
|---|---|
| [**autopilot**](autopilot/SKILL.md) | **How** things are done: planning your week, studying, meetings, money and reviews. Your notes stay in your own Obsidian vault. |
| [**flightcrew**](flightcrew/SKILL.md) | **Who** does it and **when**: gives your assistant six roles, a schedule for each, and one limit on messages, so it works while you're away without spamming you. |

## Install

You need [Obsidian](https://obsidian.md), the official Obsidian skills, and these two.

**1. The official Obsidian skills.** They teach your assistant how to read and write a vault properly.

| Your assistant | How to add them |
|---|---|
| Claude Duet | Add **Obsidian** from the Claude plugin directory |
| Grok Bot | Add **Obsidian for Grok Bot** from its plugin page |
| ChatGPT dots | Add **Obsidian** from the ChatGPT plugin directory |

If a step has changed, see [Obsidian's install guide](https://github.com/obsidianmd/obsidian-skills#installation).

**2. autopilot and flightcrew.** For Duet and dots, [download this repo](https://github.com/madvillax/madstack/archive/refs/heads/main.zip), unzip it, and make one ZIP of the `autopilot` folder and one of the `flightcrew` folder.

| Your assistant | How to add them |
|---|---|
| Claude Duet | In Claude, open **Plugins**, choose **Add**, and upload each ZIP |
| Grok Bot | Send it: "Save the autopilot and flightcrew folders from github.com/madvillax/madstack as two private skills, with all their files." Then check **Connect apps**, under **Private skills** |
| ChatGPT dots | In ChatGPT, open **Plugins**, then **Skills**, choose **Add**, and upload each ZIP. OpenAI lists this for Business, Enterprise, Healthcare and Edu plans |

Can't add skills on your plan? The text you paste in step 3 still carries the essentials.

**3. Set it up.** Say **"Set up flightcrew for me."** Your assistant asks how you like to work, then gives you the text and schedules for [Claude Duet](flightcrew/references/claude-duet.md), [Grok Bot](flightcrew/references/grok-bot.md) or [ChatGPT dots](flightcrew/references/chatgpt-dots.md). You can also open that page and paste it yourself.

## autopilot

During setup it asks which vault, calendar and task app you use and how you like to work. It saves the answers to a profile and follows them from then on. Say **"change my settings"** any time.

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

Six roles inside your one assistant. You don't create six assistants. Start with Main, Scheduler and Librarian, then add the rest.

| Role | Job |
|---|---|
| **Main** | Manages the others, and runs your goals, decisions and reviews. The one that messages you |
| **Scheduler** | Deadlines, tasks, timetable, calendar and meetings |
| **Librarian** | Keeps your Obsidian vault filed, linked and easy to search |
| **Orchestrator** | Does the work: research, code, drafts, emails and daily jobs |
| **Social** | People, events, social media and your budget |
| **Tester** | Teaches you, quizzes you, and runs weekly and monthly tests |

The roles pass work to each other through one shared list in your vault. Nothing gets sent, posted, paid for, deleted or merged without your yes.

| Your assistant | Where the six roles live |
|---|---|
| [Claude Duet](flightcrew/references/claude-duet.md) | Main is the main thread, the others are channels |
| [Grok Bot](flightcrew/references/grok-bot.md) | One bot plays all six, each with its own routines |
| [ChatGPT dots](flightcrew/references/chatgpt-dots.md) | One dot plays all six, each in its own thread |

Already use more than one? See [a mix of them](flightcrew/references/mixed.md).

## Credits

Autopilot builds on:

- **Obsidian**, [obsidian-skills](https://github.com/obsidianmd/obsidian-skills), the official skills autopilot relies on
- **Steph Ango (kepano)**, [How I use Obsidian](https://stephango.com/vault), for notes and reviews
- **Andrej Karpathy**, [advice to students](https://cs.stanford.edu/people/karpathy/advice.html), for studying and exams
- **Dan Koe**, [How to fix your entire life in 1 day](https://letters.thedankoe.com/p/how-to-fix-your-entire-life-in-1), for the reset day
