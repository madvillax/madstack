<p align="center">
  <img src="assets/madstack.png" alt="madstack" width="100%">
</p>

Two skills for AI agents:

| Skill | What it does | Where it runs |
|---|---|---|
| [**autopilot**](#autopilot) | Runs your week from your notes | Claude Duet, Grok Bot, ChatGPT dots |
| [**madstack-x-baku**](#madstack--baku) | Makes 3D shots, live web scenes and short films from code | A coding agent on your own computer, such as Claude Code or Codex |

## Install

With [`npx skills`](https://github.com/vercel-labs/skills) (needs [Node.js](https://nodejs.org)):

```bash
npx skills add madvillax/madstack --skill madstack-x-baku -g
```

```bash
npx skills add madvillax/madstack --skill autopilot -g
```

Add `-a claude-code` (or another agent's name) to choose where it goes. `-g` makes the skill work in every project; leave it out to install only in the current folder. To update later, run `npx skills update -g`.

This installs to agents on your own computer. Claude Duet, Grok Bot and ChatGPT dots run in the cloud, so set up autopilot there with [the prompt below](#set-up).

# autopilot

**autopilot** turns one always-on AI assistant into someone who runs your week: it plans, reminds, quizzes, does background work and reviews how things went. It's made for **Claude Duet**, **Grok Bot** and **ChatGPT dots**, and your notes stay in your own [Obsidian](https://obsidian.md) vault.

## Set up

Copy this and send it to your Duet, Grok Bot or dot. It's the same for all three. Your assistant does the rest.

```
Set yourself up as my Autopilot. I've chosen this skill and I want you to install it and follow its setup guide:
https://github.com/madvillax/madstack/tree/main/autopilot
(everything in one ZIP: https://github.com/madvillax/madstack/archive/refs/heads/main.zip)

1. Read autopilot/SKILL.md, then autopilot/references/setup.md.
2. Save the whole autopilot folder as a skill called "autopilot", with all its files. If you can't save skills yourself, use the fallback in setup.md.
3. Follow setup.md to the end: ask me the setup questions, connect my Obsidian vault, calendar and task app, save your standing instructions, and create your schedules.

Do everything you can yourself. Ask me only for answers, sign-ins and approvals. Show me the standing instructions and schedules once before you save them. Never ask for a password in chat.
When you finish, tell me what works, what doesn't, and the one thing I should do next.
```

It asks about five minutes of questions, then helps you connect your vault, calendar and task app. You do the sign-ins and approve the plan once.

**You need:** a plan that includes Duet, Grok Bot or a dot, and an Obsidian vault it can reach. These assistants run in the cloud, so they can't see a vault that is only on your laptop. Setup helps you pick a way that works for your app: a cloud drive or access to your computer for Duet and dots, Obsidian Sync for Grok Bot. Wait for its advice before paying for anything. The schedules start once that works.

**To update later,** say "update autopilot". If your app can't save skills, it reads this page each time and gets updates by itself.

## What you can say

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

## What it does on its own

One assistant plays six roles, so each kind of work has its own rules and notes:

| Role | Job |
|---|---|
| **Main** | Goals, decisions and reviews. The one that messages you |
| **Scheduler** | Deadlines, tasks, timetable, calendar and meetings |
| **Librarian** | Keeps your vault filed, linked and easy to search |
| **Orchestrator** | Does the work: research, code, drafts, emails and daily jobs |
| **Social** | People, events, social media and your budget |
| **Tester** | Teaches you, quizzes you, and runs weekly and monthly tests |

It starts with four schedules: a morning message, a short check-in at the end of the day, tomorrow's plan, and a weekly review. Quizzes, tests and background jobs come later, when you want them.

Nothing gets sent, posted, paid for, deleted or merged without your yes.

## How it's built

[`autopilot`](autopilot/SKILL.md) is a folder of plain Markdown in the open Agent Skills format. The assistant opens only the page it needs: [setup](autopilot/references/setup.md), [roles](autopilot/references/roles.md), or a method such as [timetables](autopilot/references/timetable.md) or [learning](autopilot/references/learning.md).

### Helper script

Dates, clashes and sums are easy for an AI to get wrong, so [`autopilot.sh`](autopilot/scripts/autopilot.sh) does them. It needs only a shell and `awk`, and runs on macOS, Linux, WSL and Git Bash.

```bash
sh autopilot/scripts/autopilot.sh init ~/Notes    # add starter files, never overwrites
sh autopilot/scripts/autopilot.sh due ~/Notes     # what to recall today
sh autopilot/scripts/autopilot.sh                 # every command
```

# madstack × Baku

![Twelve of the 18 shots: a bottle, an exploded view, a globe with routes, a glowing key, a bar chart, a cutaway, stacked words, a phone, a ring, a city, pixel letters and a wave](assets/madstack-x-baku.jpg)

Say what you want to see, and your agent builds it in 3D, checks its own pictures and gives you a video, a live page or a finished film. Every picture above is made by the skill, from code. No AI video model and no stock clips.

Three tools, one job each:

| Tool | Job |
|---|---|
| **[Baku](https://anoma.ly/baku/)** (Blender without a window) | Builds, lights and films a shot |
| **[Three.js](https://threejs.org)** | Runs the same shot live on a web page: drag to turn it, or let scrolling play it |
| **[Bloodshot](https://github.com/anomalyco/bloodshot)** | Cuts shots into one film, sets the loudness and checks for unsafe flashing |

## Set it up

Install it with one command:

```bash
npx skills add madvillax/madstack --skill madstack-x-baku -g
```

Or copy this and send it to your coding agent, which also checks your tools and makes a first shot:

```
Install the madstack-x-baku skill for me. I've chosen it and I want you to set it up:
https://github.com/madvillax/madstack/tree/main/madstack-x-baku

1. Run: npx skills add madvillax/madstack --skill madstack-x-baku -g -y
   If that doesn't work, copy the whole madstack-x-baku folder, with all its files, into your skills folder (for Claude Code: ~/.claude/skills/).
2. Read its SKILL.md, then run: node scripts/mx.mjs doctor
3. Tell me what is missing and what each missing tool is for. Ask me before you install any of them. Baku is at https://anoma.ly/baku/
4. If Baku is there, make the "mark" shot with my name as the word, and show me the sheet.
```

**You need:** [Baku](https://anoma.ly/baku/) (the `ba` command) and FFmpeg to make shots, Node.js 22 or newer, and Bloodshot for films. Chrome is only needed to film web scenes. It was built and tested on a Mac with an M4 chip.

## What you can ask for

| Say | Get |
|---|---|
| "Show our bottle turning in the dark" | A product shot, from your own 3D model if you have one |
| "128 orders in March, 190 in April, 275 in May" | A 3D bar chart that grows, with your numbers |
| "Put that chart on my website" | A folder with a page people can turn with a finger |
| "Animate our logo" | Your SVG in 3D, with a line drawn under it |
| "Make a 15-second launch video, vertical" | Several shots cut together, with soft sounds where things land |

There are 18 ready shots, and [a guide](madstack-x-baku/references/own-shot.md) for building your own from the same parts. [All shots and their limits](madstack-x-baku/references/shots.md).

It asks for real numbers, names and logos instead of inventing them. A film that fails the flashing-light check is reported as not finished.

# Credits

Autopilot builds on:

- **Obsidian**, [obsidian-skills](https://github.com/obsidianmd/obsidian-skills), the official skills autopilot relies on
- **Steph Ango (kepano)**, [How I use Obsidian](https://stephango.com/vault), for notes and reviews
- **Andrej Karpathy**, [advice to students](https://cs.stanford.edu/people/karpathy/advice.html), for studying and exams
- **Dan Koe**, [How to fix your entire life in 1 day](https://letters.thedankoe.com/p/how-to-fix-your-entire-life-in-1), for the reset day

madstack × Baku runs on [Baku](https://anoma.ly/baku/), [Three.js](https://github.com/mrdoob/three.js) (MIT), [Bloodshot](https://github.com/anomalyco/bloodshot) (MIT) and [FFmpeg](https://ffmpeg.org). They are separate tools and are not included here.
