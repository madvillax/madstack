<p align="center">
  <img src="assets/madstack.png" alt="madstack" width="100%">
</p>

Two kits for AI agents:

| Kit | What it does | Where it runs |
|---|---|---|
| [**autopilot**](#autopilot) | 14 commands that run your week from your notes | Claude Duet, Grok Bot, ChatGPT dots |
| [**madstack-x-baku**](#madstack--baku) | Makes 3D shots, live web scenes and short films from code | A coding agent on your own computer, such as Claude Code or Codex |

## Install

With [`npx skills`](https://github.com/vercel-labs/skills) (needs [Node.js](https://nodejs.org)):

```bash
npx skills add madvillax/madstack --skill madstack-x-baku -g
```

```bash
npx skills add madvillax/madstack/autopilot --skill '*' -g
```

Add `-a claude-code` (or another agent's name) to choose where it goes. `-g` makes the skill work in every project; leave it out to install only in the current folder. To update later, run `npx skills update -g`.

The first installs one skill, the second all 14 autopilot commands. Both go to agents on your own computer. Claude Duet, Grok Bot and ChatGPT dots run in the cloud, so set up autopilot there with [the prompt below](#set-up).

# autopilot

**autopilot** turns one always-on AI assistant into someone who runs your week: it plans, reminds, quizzes, does background work and reviews how things went. It's made for **Claude Duet**, **Grok Bot** and **ChatGPT dots**, and your notes stay in your own [Obsidian](https://obsidian.md) vault.

## Commands

Each command does one job. Type it, or just say it in your own words.

| | Command | What you get |
|---|---|---|
| **Every day** | `/today` | One must-do, what's due, and what needs your yes |
| | `/save` | A thought, link, file or rating kept in one step |
| | `/checkin` | Three questions to close the day; also the weekly, monthly and yearly review |
| **Every week** | `/week` | A timetable around your fixed hours and energy, rebuilt when something moves |
| | `/tidy` | A vault that stays filed and linked |
| **Learning** | `/study` | Lessons, lecture notes, exam plans, practice at explaining |
| | `/quiz` | Questions on what's due, spaced so you remember it |
| **Direction** | `/aim` | Goals, projects, habits, and a reset day when you're stuck |
| | `/decide` | A hard choice thought through, with a date to look back |
| **People and money** | `/meeting` | Decisions, and who does what by when |
| | `/people` | Who to contact, birthdays, events, post drafts |
| | `/money` | Logged spending and what's left this month |
| **Background** | `/work` | Research, drafts, code and daily jobs done while you're away |
| **Setup** | `/autopilot` | Set up, change a setting, update |

You don't need to learn them all. `/today`, `/save` and `/checkin` are enough to start.

## How it works without typing

- **You say it in plain words.** "My exam moved to Friday" runs `/week`.
- **A schedule runs it.** Setup creates four: `/today` in the morning, `/checkin` in the evening, tomorrow's plan at night, and a review once a week. Quizzes and background jobs can be added later.

Every command reads your profile first and saves to your vault, so the next one knows where things stand. Nothing gets sent, posted, paid for, deleted or merged without your yes, and messages stay within the limit you set.

## Set up

Copy this and send it to your Duet, Grok Bot or dot. It's the same for all three. Your assistant does the rest.

```
Set yourself up as my Autopilot. I've chosen these skills and I want you to install them and follow their setup guide:
https://github.com/madvillax/madstack/tree/main/autopilot
(everything in one ZIP: https://github.com/madvillax/madstack/archive/refs/heads/main.zip)

1. Read autopilot/skills/autopilot/SKILL.md, then references/setup.md next to it.
2. Save every folder in autopilot/skills as its own skill, 14 in all, each with all its files. If you can't save skills yourself, use the fallback in setup.md.
3. Follow setup.md to the end: ask me the setup questions, connect my Obsidian vault, calendar and task app, save your standing instructions, and create your schedules.

Do everything you can yourself. Ask me only for answers, sign-ins and approvals. Show me the standing instructions and schedules once before you save them. Never ask for a password in chat.
When you finish, tell me what works, what doesn't, and the one thing I should do next.
```

It asks about five minutes of questions, then helps you connect your vault, calendar and task app. You do the sign-ins and approve the plan once.

**You need:** a plan that includes Duet, Grok Bot or a dot, and an Obsidian vault it can reach. These assistants run in the cloud, so they can't see a vault that is only on your laptop. Setup helps you pick a way that works for your app: a cloud drive or access to your computer for Duet and dots, Obsidian Sync for Grok Bot. Wait for its advice before paying for anything. The schedules start once that works.

**To update later,** say "update autopilot". If you have the older version, which was one skill with six roles, this replaces it and keeps your notes.

## How it's built

Plain Markdown in the open Agent Skills format. Each command is one short page in [`autopilot/skills`](autopilot/skills), and they share one [base](autopilot/skills/autopilot/SKILL.md) with the rules and the [setup](autopilot/skills/autopilot/references/setup.md).

Dates, clashes and sums are easy for an AI to get wrong, so [`autopilot.sh`](autopilot/skills/autopilot/scripts/autopilot.sh) does them. It needs only a shell and `awk`, and runs on macOS, Linux, WSL and Git Bash.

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
