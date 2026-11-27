# hearth-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/moraxs/hearth-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/moraxs/hearth-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Hearth — a household budget site: the month at a glance, category budgets, transactions, recurring bills and savings goals for one family of three. Everything is derived from the transactions, so adding or deleting a row moves every total, chart and budget bar at once. Edits are saved on the device only; there is no account and no network request.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly in a browser. No build step, no dependencies.

## What's inside

- `app/index.html` — the shell: header, navigation, footer
- `app/style.css` — the whole look: warm paper, deep green, one amber accent
- `app/data.js` — the November 2026 sample household (income, categories, transactions, bills, goals)
- `app/storage.js` — localStorage persistence with an in-memory fallback
- `app/charts.js` — hand-rolled SVG donut and monthly bar charts
- `app/views.js` — one render function per page
- `app/main.js` — hash routing and every control (add, edit, delete, filter, search, mark paid)
- `main.ts` — the make.fun hand-in program: copies `app/` and `screenshots/` to the output and writes `dossier.json`
- `screenshots/` — renders of the working site (dashboard, transactions, phone)

---

<sub>Entered on [make.fun](https://make.fun/?ref=0p6qxp3w&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
