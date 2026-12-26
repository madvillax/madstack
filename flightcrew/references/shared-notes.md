# Giving agents the notes, tasks and calendar

## Official Obsidian skills

Install them on every platform that touches the vault (`references/tools.md` in the `autopilot` skill has the list). Then every agent writes the same Markdown, whichever company made it. They teach an agent how to work in a vault; they don't give it access. That is the next step.

## Reaching the vault

Cloud agents work on their own computer, not the user's. A vault on a laptop is invisible to them until one of these is set up.

| Way | Good for | Needs | Watch out for |
|---|---|---|---|
| **Obsidian Headless Sync** | An agent with a lasting cloud computer, such as Grok Bot | Obsidian Sync subscription, Node.js 22+ | Notes are stored on that provider's computer |
| **Local folder access** | Duet's Mac app, a dot with local access | Computer on, app open, folder allowed | Nothing works while the computer sleeps |
| **Git** | People who already use Git | Private repository | Conflicts if two sides edit the same note |
| **Cloud drive connector** | Agents with a Drive or similar connector | Vault kept in that drive | Don't combine with Obsidian Sync on the same folder |
| **Copy and paste** | Trying it out | Nothing | The user must save each note |

If scheduled runs must work while the laptop is closed, local access alone won't do. Tell the user this before they choose.

### Headless Sync

The official `obsidian-headless` skill has every command. For a team, do it in this order:

1. Ask the user to back up the vault.
2. `npm install -g obsidian-headless` (needs a yes; if the cloud computer blocks the install or the connection, choose another way).
3. The user opens the agent's computer and runs `ob login` themselves. Never ask for their password in chat. The same goes for the encryption password.
4. `ob sync-setup --vault "NAME" --path /workspace/vault --device-name "agents"`. Use a path that the platform keeps between sessions.
5. Ask how to start. `bidirectional` lets the assistant's notes reach the user; the write test and every schedule need it. If the user would rather look around first, set `ob sync-config --path /workspace/vault --mode pull-only`, skip the write test, and switch to `bidirectional` before creating any schedule.
6. Exclude private folders: `ob sync-config --path /workspace/vault --excluded-folders "Private"`. Add `Money` to that list if the user doesn't want agents to see spending; then nobody can log expenses for them there. Excluding is stronger than asking an agent not to look.
7. Run `ob sync --path /workspace/vault` before and after each job, or leave one `--continuous` process running. One agent, Librarian, looks after this.

In `pull-only` mode, never say a note has been saved to the vault.

## Tasks and calendar

- Connect the task app and the calendar on Scheduler's platform only. Other agents may get read access to the calendar, but not write access.
- Connect email and code tools where Orchestrator runs, and social accounts only where Social runs. Give no agent more access than its role needs.
- The user creates a calendar called "Autopilot" (or the name in `calendar_name`).
- **Apple Calendar:** cloud agents often can't reach it. Check the platform's connector list first. If it isn't there, add a Google account to the iPhone or Mac calendar and let Scheduler write to Google Calendar; the blocks then show in Apple Calendar.
- **Apple Reminders:** the Claude app on iPhone or iPad can add items when the user asks there. Don't count on scheduled cloud runs reaching it. If tasks must appear on their own, pick a task app with a connector.

## Writing safely

- On a synced copy: sync, read, write, sync. Everywhere: read the note right before you edit it.
- Write notes with `obsidian-markdown`. Rename and move with `obsidian-cli` where the desktop app is open, so links follow.
- Append where you can. Change only the lines you mean to change.
- If the file changed since you read it, read again and redo your edit.
- If you see a conflict copy, stop and show both versions. The user picks.
- Log bulk changes in Log: date, role, what changed, how many notes.

## Privacy

Everything an agent reads is processed by that company's AI. With a mixed team, the same note may go to three companies. Let the user decide per folder and write it under `private` in the profile. Also exclude those folders from sync. Never put passwords, ID numbers or bank details in notes that agents read.
