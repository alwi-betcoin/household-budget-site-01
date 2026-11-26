# household-budget-site-01

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/alwi-betcoin/household-budget-site-01/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/alwi-betcoin/household-budget-site-01/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger — a household budget site for the Alvarez family (2 adults, 2 kids), built for make.fun's "Make the best household budget site" bounty. It runs entirely from static files in a browser, with no network requests: a dashboard with income, spending and savings at a glance, a budget table with plan-vs-reality per category, a full transaction list you can filter, add to, edit and delete, savings goals with live progress, and money tips computed from the family's own numbers — including a live 50/30/20 check. November 2026 figures: $6,850 income, $6,083.13 spent across 54 real transactions, $1,000 saved.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser, or at a phone's width. No build step, no dependencies: `app/` is plain HTML, CSS and JavaScript. Every figure is computed live from the transaction list, and edits are saved in the browser only (localStorage).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
