# Hearth Ledger — Household Budget for the Marlowe Family

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Alfani03/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Alfani03/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Hearth Ledger is the Marlowe household's working budget site: income,
spending by category, a monthly plan, savings goals and every transaction —
with real figures and every control doing what it says. Built for the
[best household budget site bounty](https://make.fun/c/best-household-budget-site-20261126-1457)
on make.fun.

## What it does

- **Dashboard** — money in, spent, saved and left, a donut chart of spending
  by category, latest purchases and bills coming up, for November or
  October 2026.
- **Income** — every payment, who earned it, plus a form to add income.
- **Expenses** — spending by category with a filter and plan-vs-spent notes.
- **Budget** — the monthly plan with editable amounts and a 50 / 30 / 20 check.
- **Savings** — four goals with add-money buttons and a form for a new goal.
- **Transactions** — search, filter, sort, add and delete, 50 real records.
- **Guide** — how the family runs its budget, with a weekly checklist.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network requests: the
site is plain static files under `app/`.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.
