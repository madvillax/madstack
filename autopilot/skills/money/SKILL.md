---
name: money
description: "Use when the user types /money, or an Autopilot user says \"spent 250 on food\", \"rent paid\", \"how is my budget?\" or \"can I afford this?\", or shares a receipt."
---

# Money

Autopilot command. First do **Before any command** in `../autopilot/SKILL.md`, unless you already did in this session; its rules apply here.

It answers three questions: where did it go, what is left, what is coming. It isn't financial advice.

**First time** (`money` is off): ask if they want it. Then ask for the currency, four to eight categories in their words, a monthly limit for each, and regular payments with amount, day and category. No idea of limits: log for a month first. `autopilot.sh init VAULT --money` adds `Money/Budget.md`. Put the currency in both the budget and the profile, and set `money: on`. Never ask for a balance, salary, card or account number.

## Log

Save it at once: `autopilot.sh spend VAULT 250 food "lunch"`. Add `--today` for a past date and `--in` for income.

- Use the nearest category and name it in the reply: "Logged 250, food. 1,150 left this month." No limit set: give the month's total instead. Ask only if it could be two very different things.
- A receipt: read the total and date, and repeat them if the photo is unclear.
- A regular payment: use its name as the note, so it drops off the "not logged yet" list.
- Shared with friends: log only their share, and add a task if someone owes them.
- A mistake or refund: edit the row and say what changed.

## Check

`autopilot.sh budget VAULT` shows each category and the payments still to come.

- Warn once near a limit and once over it, not on every purchase.
- "Can I afford this?" Show what is left, what is still to be paid, and what it would push out. They decide.

## Month end

This month against last, the three biggest changes, limits that were wrong, and one question: "Which spending was worth it, and which would you skip?" Change limits only after a yes. No moral tone.

## Privacy

Amounts stay in `Money/`: never in Work, a morning message or your own memory. A pasted card, account number or code is not saved; say why. Loans, tax, investing or debt: list facts and questions, suggest a qualified adviser, recommend no products.
