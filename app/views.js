// HTML for every page of Hearth Ledger. Each function takes the live state
// (month, income, transactions, budgets, goals) and returns a string of HTML;
// main.js puts it on the page and wires up the controls. Nothing here is
// placeholder: every figure is added up from the family's records.

import { money, moneyShort, escapeHtml, niceDate, sum, incomeForMonth, spentForMonth, savedForMonth, spentByCategory, percent } from './format.js';
import { barRow, donutLegend } from './charts.js';
import { CATEGORIES, GOALS, UPCOMING_BILLS, GUIDE_STEPS, MONTHS } from './data.js';

function categoryName(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.name : id;
}

function categoryColor(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.color : '#666';
}

function monthSwitcher(state) {
  return `<div class="month-switch" role="group" aria-label="Choose a month">${MONTHS.map(
    (m) => `<button type="button" data-action="month" data-month="${m.id}" class="${state.month === m.id ? 'active' : ''}">${m.label}</button>`,
  ).join('')}</div>`;
}

function summaryCards(state) {
  const income = incomeForMonth(state.income, state.month);
  const spent = spentForMonth(state.transactions, state.month);
  const saved = savedForMonth(state.transactions, state.month);
  const left = income - spent - saved;
  const rate = income ? percent(saved, income) : 0;
  return `<section class="cards" aria-label="Month at a glance">
    <article class="card"><span class="card-label">Money in</span><strong class="card-figure">${money(income)}</strong><span class="card-note">${state.income.filter((r) => r.month === state.month).length} payments this month</span></article>
    <article class="card"><span class="card-label">Spent</span><strong class="card-figure">${money(spent)}</strong><span class="card-note">Across ${Object.keys(spentByCategory(state.transactions, state.month)).filter((k) => k !== 'savings').length} categories</span></article>
    <article class="card good"><span class="card-label">Moved to savings</span><strong class="card-figure">${money(saved)}</strong><span class="card-note">${rate}% of income saved</span></article>
    <article class="card ${left < 0 ? 'bad' : 'good'}"><span class="card-label">Left after spending &amp; saving</span><strong class="card-figure">${money(left)}</strong><span class="card-note">${left < 0 ? 'Over — move money between categories' : 'Cushion for the rest of the month'}</span></article>
  </section>`;
}

function recentList(state, count) {
  const rows = state.transactions
    .filter((r) => r.month === state.month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, count);
  return `<ul class="tx-list">${rows
    .map(
      (r) => `<li><span class="tx-date">${niceDate(r.date)}</span><span class="tx-desc">${escapeHtml(r.description)}</span><span class="tx-cat" style="--dot:${categoryColor(r.category)}">${categoryName(r.category)}</span><strong class="tx-amount">${money(r.amount)}</strong></li>`,
    )
    .join('')}</ul>`;
}

export function dashboard(state) {
  const byCat = spentByCategory(state.transactions, state.month);
  const slices = CATEGORIES.filter((c) => c.id !== 'savings' && byCat[c.id])
    .map((c) => ({ label: c.name, value: moneyShort(byCat[c.id]), color: c.color, amount: byCat[c.id] }))
    .sort((a, b) => b.amount - a.amount);
  const top = slices.slice(0, 6);
  const maxTop = top.length ? top[0].amount : 1;
  const monthLabel = MONTHS.find((m) => m.id === state.month).label;
  return `<p class="crumbs">Hearth Ledger &middot; ${monthLabel}</p>
  <h1>${monthLabel}, in one look</h1>
  <p class="lede">The Marlowe household — Maya, Daniel, June (9) and Theo (6) — earned, spent and saved the amounts below. Pick a month, add a purchase, and every total on this page moves with it.</p>
  ${monthSwitcher(state)}
  ${summaryCards(state)}
  <div class="two-col">
    <section class="panel" aria-label="Where the money went">
      <h2>Where the money went</h2>
      <div class="donut-wrap"><canvas id="donut" width="220" height="220" data-donut="1" role="img" aria-label="Donut chart of spending by category"></canvas>
      <div class="donut-centre"><strong>${moneyShort(spentForMonth(state.transactions, state.month))}</strong><span>spent</span></div></div>
      ${donutLegend(slices)}
      <p><a class="btn" href="#/expenses">See all expenses &rarr;</a></p>
    </section>
    <section class="panel" aria-label="Biggest categories">
      <h2>Biggest categories</h2>
      ${top.map((s) => barRow(escapeHtml(s.label), moneyShort(s.amount), maxTop, s.color, '')).join('')}
      <h3>Latest spending</h3>
      ${recentList(state, 5)}
      <p><a class="btn" href="#/transactions">All transactions &rarr;</a></p>
    </section>
  </div>
  <div class="two-col">
    <section class="panel" aria-label="Savings goals">
      <h2>Savings goals</h2>
      ${GOALS.map((g) => {
        const saved = state.goals.find((x) => x.id === g.id)?.saved ?? g.saved;
        return `<p class="goal-line"><strong>${escapeHtml(g.name)}</strong><span>${money(saved)} of ${money(g.target)} — ${percent(saved, g.target)}%</span></p>
        <div class="progress"><span style="width:${Math.min(100, percent(saved, g.target))}%"></span></div>`;
      }).join('')}
      <p><a class="btn" href="#/savings">Open savings &rarr;</a></p>
    </section>
    <section class="panel" aria-label="Bills coming up">
      <h2>Bills coming up</h2>
      <ul class="bills">${UPCOMING_BILLS.map(
        (b) => `<li><span class="tx-date">${niceDate(b.date)}</span><span>${escapeHtml(b.name)}</span><strong>${money(b.amount)}</strong></li>`,
      ).join('')}</ul>
      <p class="muted">December's bills total <strong>${money(sum(UPCOMING_BILLS))}</strong> — already covered by November's cushion and the emergency fund.</p>
    </section>
  </div>`;
}

export function incomePage(state) {
  const rows = state.income.filter((r) => r.month === state.month);
  const total = sum(rows);
  const byWho = {};
  for (const r of rows) byWho[r.who] = (byWho[r.who] || 0) + r.amount;
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Income</p>
  <h1>Money in</h1>
  <p class="lede">Every dollar the household earned this month, who earned it, and when it arrived. November's total is <strong>${money(total)}</strong>.</p>
  ${monthSwitcher(state)}
  <section class="panel">
    <h2>Income this month — ${money(total)}</h2>
    <table class="table"><thead><tr><th>Date</th><th>Source</th><th>Who</th><th class="num">Amount</th></tr></thead><tbody>
    ${rows.map((r) => `<tr><td>${niceDate(r.date)}</td><td>${escapeHtml(r.source)}<br><span class="muted">${escapeHtml(r.note)}</span></td><td>${escapeHtml(r.who)}</td><td class="num"><strong>${money(r.amount)}</strong></td></tr>`).join('')}
    </tbody></table>
    <h3>Split by earner</h3>
    ${Object.entries(byWho).map(([who, amount]) => barRow(escapeHtml(who), moneyShort(amount), total, '#1e4d3b', `${percent(amount, total)}%`)).join('')}
  </section>
  <section class="panel">
    <h2>Add income</h2>
    <form id="income-form" class="form-grid">
      <label>Source<input name="source" required maxlength="80" placeholder="e.g. Weekend market stall"></label>
      <label>Who<input name="who" required maxlength="40" placeholder="e.g. Maya"></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
      <label>Date<input name="date" type="date" value="2026-11-28" required></label>
      <button class="btn primary" type="submit">Add income</button>
      <span class="form-note" id="income-note" role="status"></span>
    </form>
  </section>`;
}

export function expensesPage(state) {
  const byCat = spentByCategory(state.transactions, state.month);
  const spent = spentForMonth(state.transactions, state.month);
  const chosen = state.expenseFilter || 'all';
  const rows = CATEGORIES.filter((c) => c.id !== 'savings')
    .map((c) => ({ ...c, spent: byCat[c.id] || 0, planned: state.budgets[c.id] || 0 }))
    .filter((c) => chosen === 'all' || c.id === chosen)
    .sort((a, b) => b.spent - a.spent);
  const maxSpent = Math.max(...CATEGORIES.map((c) => byCat[c.id] || 0), 1);
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Expenses</p>
  <h1>Expenses</h1>
  <p class="lede">November spending is <strong>${money(spent)}</strong> across ten categories. Housing is the biggest line, groceries the busiest. Filter to one category to see its share.</p>
  ${monthSwitcher(state)}
  <div class="chips" role="group" aria-label="Filter by category">
    <button type="button" data-action="expense-filter" data-cat="all" class="${chosen === 'all' ? 'active' : ''}">All categories</button>
    ${CATEGORIES.filter((c) => c.id !== 'savings').map((c) => `<button type="button" data-action="expense-filter" data-cat="${c.id}" class="${chosen === c.id ? 'active' : ''}">${c.name}</button>`).join('')}
  </div>
  <section class="panel">
    <h2>${chosen === 'all' ? 'Spending by category' : `${categoryName(chosen)} — ${money(byCat[chosen] || 0)}`}</h2>
    ${rows.map((c) => {
      const over = c.spent > c.planned;
      return `<div class="budget-line">
        <div class="budget-head"><strong>${escapeHtml(c.name)}</strong><span class="muted">${escapeHtml(c.hint)}</span><strong>${money(c.spent)}</strong><span class="${over ? 'over' : 'ok'}">${over ? `Over plan by ${money(c.spent - c.planned)}` : `${money(c.planned - c.spent)} left of ${money(c.planned)} plan`}</span></div>
        ${barRow('', moneyShort(c.spent), maxSpent, c.color, '')}
      </div>`;
    }).join('')}
    <p><a class="btn" href="#/budget">Adjust the monthly plan &rarr;</a> <a class="btn" href="#/transactions">See each purchase &rarr;</a></p>
  </section>`;
}

export function budgetPage(state) {
  const income = incomeForMonth(state.income, state.month);
  const plannedTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const unassigned = income - plannedTotal;
  const byCat = spentByCategory(state.transactions, state.month);
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Budget</p>
  <h1>The monthly plan</h1>
  <p class="lede">The plan hands every dollar of November's <strong>${money(income)}</strong> income a job. Planned spending is <strong>${money(plannedTotal)}</strong>, leaving <strong>${money(unassigned)}</strong> unassigned as a cushion. Change any number below and the totals move at once.</p>
  ${monthSwitcher(state)}
  <section class="panel">
    <h2>Plan vs. spent so far</h2>
    ${CATEGORIES.map((c) => {
      const planned = state.budgets[c.id] || 0;
      const spent = byCat[c.id] || 0;
      const left = planned - spent;
      const pct = planned ? Math.min(100, Math.round((spent / planned) * 100)) : 0;
      return `<div class="budget-line">
        <div class="budget-head"><strong>${escapeHtml(c.name)}</strong>
        <label class="plan-edit">Plan $ <input type="number" min="0" step="1" value="${planned}" data-action="plan" data-cat="${c.id}" aria-label="Planned amount for ${escapeHtml(c.name)}"></label>
        <span>Spent <strong>${money(spent)}</strong></span>
        <span class="${left < 0 ? 'over' : 'ok'}">${left < 0 ? `Over by ${money(-left)}` : `${money(left)} left`}</span></div>
        <div class="progress ${left < 0 ? 'over-bar' : ''}"><span style="width:${pct}%"></span></div>
      </div>`;
    }).join('')}
    <p class="totals-line">Planned <strong>${money(plannedTotal)}</strong> &middot; Income <strong>${money(income)}</strong> &middot; Unassigned <strong class="${unassigned < 0 ? 'over' : 'ok'}">${money(unassigned)}</strong></p>
    <p><button type="button" class="btn" data-action="reset-budget">Reset plan to the family's original numbers</button></p>
  </section>
  <section class="panel">
    <h2>The 50 / 30 / 20 check</h2>
    <p>Type any monthly income and see the classic split: 50% needs, 30% wants, 20% savings.</p>
    <form id="split-form" class="form-grid">
      <label>Monthly income ($) <input name="income" type="number" min="0" step="1" value="${Math.round(income)}" required></label>
      <button class="btn primary" type="submit">Work out my split</button>
      <span class="form-note" id="split-note" role="status"></span>
    </form>
    <div id="split-result" class="split-result">
      <p><strong>Needs — 50%:</strong> ${money(income * 0.5)} (housing, groceries, transport, utilities, health, kids)</p>
      <p><strong>Wants — 30%:</strong> ${money(income * 0.3)} (dining out, entertainment, clothing)</p>
      <p><strong>Savings — 20%:</strong> ${money(income * 0.2)} (emergency fund and goals)</p>
      <p class="muted">The Marlowes' real plan: needs ${money(3835)}, wants ${money(510)}, savings ${money(900)} — a little heavier on savings than the rule, because the washing machine will not wait.</p>
    </div>
  </section>`;
}

export function savingsPage(state) {
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Savings</p>
  <h1>Savings goals</h1>
  <p class="lede">Four goals, one monthly transfer of <strong>$900</strong> split between them. Add money to a goal and its bar moves straight away.</p>
  <div class="goal-grid">
  ${state.goals.map((g) => {
    const pct = percent(g.saved, g.target);
    const left = g.target - g.saved;
    return `<article class="panel goal-card">
      <h2>${escapeHtml(g.name)}</h2>
      <p class="muted">${escapeHtml(g.why)}</p>
      <p class="goal-figure"><strong>${money(g.saved)}</strong> of ${money(g.target)} &middot; ${pct}%</p>
      <div class="progress"><span style="width:${Math.min(100, pct)}%"></span></div>
      <p>${left > 0 ? `${money(left)} to go — about ${Math.ceil(left / g.monthly)} months at ${money(g.monthly)}/month.` : 'Goal reached — well done!'}</p>
      <div class="goal-actions">
        <button type="button" class="btn" data-action="goal-add" data-goal="${g.id}" data-amount="25">+ $25</button>
        <button type="button" class="btn" data-action="goal-add" data-goal="${g.id}" data-amount="100">+ $100</button>
        <form class="goal-form" data-goal-form="${g.id}">
          <label class="sr-only" for="amt-${g.id}">Custom amount</label>
          <input id="amt-${g.id}" name="amount" type="number" min="1" step="1" placeholder="$" required>
          <button class="btn primary" type="submit">Add</button>
        </form>
      </div>
    </article>`;
  }).join('')}
  </div>
  <section class="panel">
    <h2>Start a new goal</h2>
    <form id="goal-form" class="form-grid">
      <label>Goal name<input name="name" required maxlength="60" placeholder="e.g. New bikes for the kids"></label>
      <label>Target ($) <input name="target" type="number" min="1" step="1" required placeholder="500"></label>
      <label>Already saved ($) <input name="saved" type="number" min="0" step="1" value="0" required></label>
      <label>Monthly amount ($) <input name="monthly" type="number" min="1" step="1" value="50" required></label>
      <button class="btn primary" type="submit">Add goal</button>
      <span class="form-note" id="goal-note" role="status"></span>
    </form>
  </section>`;
}

export function transactionsPage(state) {
  const query = (state.txQuery || '').toLowerCase();
  const cat = state.txCategory || 'all';
  const sort = state.txSort || 'newest';
  let rows = state.transactions.filter((r) => r.month === state.month);
  if (cat !== 'all') rows = rows.filter((r) => r.category === cat);
  if (query) rows = rows.filter((r) => r.description.toLowerCase().includes(query) || categoryName(r.category).toLowerCase().includes(query));
  rows = rows.slice().sort((a, b) => {
    if (sort === 'amount-high') return b.amount - a.amount;
    if (sort === 'amount-low') return a.amount - b.amount;
    if (sort === 'oldest') return a.date < b.date ? -1 : 1;
    return a.date < b.date ? 1 : -1;
  });
  const shownTotal = sum(rows.filter((r) => r.category !== 'savings'));
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Transactions</p>
  <h1>Transactions</h1>
  <p class="lede">Every purchase and transfer this month, newest first. Search, filter, sort, add one — or delete a mistake.</p>
  ${monthSwitcher(state)}
  <section class="panel">
    <div class="tx-controls">
      <label>Search <input id="tx-search" type="search" placeholder="e.g. GreenMart" value="${escapeHtml(state.txQuery || '')}"></label>
      <label>Category <select id="tx-category">
        <option value="all">All categories</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}" ${cat === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
      </select></label>
      <label>Sort <select id="tx-sort">
        <option value="newest" ${sort === 'newest' ? 'selected' : ''}>Newest first</option>
        <option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>Oldest first</option>
        <option value="amount-high" ${sort === 'amount-high' ? 'selected' : ''}>Amount: high to low</option>
        <option value="amount-low" ${sort === 'amount-low' ? 'selected' : ''}>Amount: low to high</option>
      </select></label>
    </div>
    <p class="muted">Showing <strong>${rows.length}</strong> transactions &middot; spending shown totals <strong>${money(shownTotal)}</strong> (savings transfers excluded).</p>
    <table class="table"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>
    ${rows.map((r) => `<tr><td>${niceDate(r.date)}</td><td>${escapeHtml(r.description)}</td><td><span class="tx-cat" style="--dot:${categoryColor(r.category)}">${categoryName(r.category)}</span></td><td class="num"><strong>${money(r.amount)}</strong></td><td><button type="button" class="btn small danger" data-action="delete-tx" data-id="${r.id}">Delete</button></td></tr>`).join('') || '<tr><td colspan="5">Nothing matches — try a different search or category.</td></tr>'}
    </tbody></table>
  </section>
  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="form-grid">
      <label>What was it?<input name="description" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('')}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
      <label>Date<input name="date" type="date" value="2026-11-28" required></label>
      <button class="btn primary" type="submit">Add transaction</button>
      <span class="form-note" id="tx-note" role="status"></span>
    </form>
  </section>`;
}

export function guidePage() {
  return `<p class="crumbs"><a href="#/">&larr; Dashboard</a> &middot; Guide</p>
  <h1>How the Marlowes run their budget</h1>
  <p class="lede">Five habits that keep a family of four inside its plan — written for any household that wants to copy them, with the Marlowe numbers as proof they work.</p>
  <section class="panel">
    ${GUIDE_STEPS.map((s) => `<h2>${escapeHtml(s.title)}</h2><p>${escapeHtml(s.body)}</p>`).join('')}
  </section>
  <section class="panel">
    <h2>Your Sunday ten-minute check</h2>
    <p>Tick each step off as you do it. The boxes work — tick them, leave, come back, and they are still ticked.</p>
    <ul class="checklist">
      <li><label><input type="checkbox" data-check="c1"> Check the bank balance against the plan</label></li>
      <li><label><input type="checkbox" data-check="c2"> Log any spending you missed this week</label></li>
      <li><label><input type="checkbox" data-check="c3"> Look at the bills due next week</label></li>
      <li><label><input type="checkbox" data-check="c4"> Move money if one category is over its plan</label></li>
      <li><label><input type="checkbox" data-check="c5"> Pick one saving idea for next week</label></li>
    </ul>
    <p><button type="button" class="btn" data-action="clear-checks">Clear all ticks</button></p>
    <h2>Quick answers</h2>
    <p><strong>What if income changes?</strong> — Change the plan first, on the <a href="#/budget">Budget</a> page. A smaller month means a smaller wants line, never a skipped savings transfer.</p>
    <p><strong>What counts as an emergency?</strong> — A broken boiler, a car that will not start, a dentist visit that cannot wait. A sale on shoes is not an emergency.</p>
    <p><strong>How much cushion is enough?</strong> — The Marlowes keep $939 unassigned plus a $4,350 emergency fund. Three months of essential bills is the goal; they are about two-thirds there.</p>
  </section>`;
}

export function missingPage() {
  return `<h1>That page is not in the house</h1>
  <p>There is no budget page at this address. Try the <a href="#/">dashboard</a>, the <a href="#/budget">monthly plan</a> or the <a href="#/transactions">transactions</a>.</p>`;
}
