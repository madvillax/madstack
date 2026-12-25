# Budget tracker

Only when `money: on`. It answers three questions: where did it go, what is left, and what is coming. It isn't accounting and it isn't financial advice.

## Set up (3 minutes)

1. Currency.
2. Four to eight categories in the user's words, such as food, travel, rent, study, fun.
3. A monthly limit for each. If they don't know, log for one month first and set limits from what really happened.
4. Regular payments: name, amount, day, category.

Obsidian or a folder: `life_os.sh init VAULT --money` adds `Money/Budget.md`. Expenses go into `Money/2026-12 Money.md`, one file a month. In Notion: the Expenses and Budget databases, on a private page.

## Log

"Spent 250 on lunch", "rent paid", or a photo of a receipt.

- Save it at once: `life_os.sh spend VAULT 250 food "lunch"`. Add `--today` for a past date and `--in` for income.
- Use the nearest existing category and name it in the reply, so a wrong guess is easy to fix. Ask only if it could be two very different things.
- From a receipt, read the total and the date, and repeat them before saving if the photo is unclear.
- For a regular payment, use its name in the note, so it drops off the "not logged yet" list.
- Reply in one line: "Logged 250, food. 1,150 left this month."
- To fix a mistake or a refund, edit the row and say what changed.

Something shared with friends: log only the user's share, and add a task if someone owes them.

## Check

`life_os.sh budget VAULT` shows each category as ok, going fast, near the limit, used up or over, and the regular payments not logged yet.

- Warn once when a category gets near its limit, and once when it goes over. No warning on every purchase after that.
- "Can I afford this?" Show what is left in that category, what is still to be paid this month, and what it would push out. The user decides.
- Put regular payments with a due date into the week plan.

## Month end

Total out against last month, the three biggest changes, limits that were wrong, and one question: "Which spending was worth it, and which would you skip?" Change limits only after a yes. Skip the moral tone: a number and a choice are enough.

## Privacy

- Never store bank, card, UPI or account numbers, passwords or one-time codes. If the user pastes one, don't save it, and say why.
- Don't copy amounts into your own memory or into other notes. Reviews may show totals, not single purchases.
- Any AI that can read the notes can read this too. A user who doesn't want that can keep `Money/` out of syncing, or on a Notion page that isn't shared.
- For loans, tax, investing or debt trouble, help them list facts and questions, and suggest a qualified adviser. Don't recommend products.
