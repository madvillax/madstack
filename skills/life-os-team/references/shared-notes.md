# Giving agents the notes, tasks and calendar

## Notion

1. The user connects Notion on each platform and signs in there. Nothing needs syncing.
2. Each agent finds the **Life OS** page and reads Profile. If it finds two, stop and ask.
3. Follow `references/notion.md` in the `life-os` skill for databases and properties. Only the role that owns a database adds properties to it.
4. Keep Money on a page of its own. A connector may reach everything the user can, so instructions alone don't hide it. If the user wants a hard wall, use a workspace the agents aren't connected to.

## Tasks and calendar

- Connect the task app and the calendar on the Lead's platform only. Other agents may get read access to the calendar, but not write access.
- The user creates a calendar called "Life OS" (or the name in `calendar_name`).
- **Apple Calendar:** cloud agents often can't reach it. Check the platform's connector list first. If it isn't there, add a Google account to the iPhone or Mac calendar and let the Lead write to Google Calendar; the blocks then show in Apple Calendar.
- **Apple Reminders:** the Claude app on iPhone or iPad can add items when the user asks there. Don't count on scheduled cloud runs reaching it. If tasks must appear on their own, pick a task app with a connector.

## Obsidian

Cloud agents work on their own computer, not the user's. A vault on a laptop is invisible to them until one of these is set up.

| Way | Good for | Needs | Watch out for |
|---|---|---|---|
| **Obsidian Headless Sync** | An agent with a lasting cloud computer, such as Grok Bot | Obsidian Sync subscription, Node.js 22+ | Notes are stored on that provider's computer |
| **Local folder access** | Duet's Mac app, a dot with local access, Claude Code, Codex | Computer on, app open, folder allowed | Nothing works while the computer sleeps |
| **Git** | People who already use Git | Private repository | Conflicts if two sides edit the same note |
| **Cloud drive connector** | Agents with a Drive or similar connector | Vault kept in that drive | Don't combine with Obsidian Sync on the same folder |
| **Copy and paste** | Trying it out | Nothing | The user must save each note |

If scheduled runs must work while the laptop is closed, local access alone won't do. Tell the user this before they choose.

### Headless Sync

1. Ask the user to back up the vault.
2. `npm install -g obsidian-headless` (needs a yes; if the cloud computer blocks the install or the connection, choose another way).
3. The user opens the agent's computer and runs `ob login` themselves. Never ask for their password in chat. The same goes for the encryption password.
4. `ob sync-setup --vault "NAME" --path /workspace/vault --device-name "agents"`. Use a path that the platform keeps between sessions.
5. For the first days, set `ob sync-config --path /workspace/vault --mode pull-only`, so agents can read but their edits don't reach the user. Change to `bidirectional` when the user trusts the setup.
6. Exclude private folders: `ob sync-config --path /workspace/vault --excluded-folders "Private"`. Add `Money` to that list if the user doesn't want agents to see spending; then nobody can log expenses for them there. Excluding is stronger than asking an agent not to look.
7. Run `ob sync --path /workspace/vault` before and after each job, or leave one `--continuous` process running. One agent, the Lead, looks after this.

In `pull-only` mode, never say a note has been saved to the vault.

## Writing safely

- Obsidian: sync, read, write, sync. Everywhere: read the note right before you edit it.
- Append where you can. Change only the lines you mean to change.
- If the file changed since you read it, read again and redo your edit.
- If you see a conflict copy, stop and show both versions. The user picks.
- Log bulk changes in Log: date, role, what changed, how many notes.

## Privacy

Everything an agent reads is processed by that company's AI. With a mixed team, the same note may go to three companies. Let the user decide per folder or page and write it under `private` in the profile. In Obsidian, also exclude those folders from sync. Never put passwords, ID numbers or bank details in notes that agents read.
