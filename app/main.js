// Hearth Ledger's wiring: the router, the household's live state, and every
// control on every page. The state starts from the records in data.js and is
// kept in this browser's storage, so a transaction added here is still here
// tomorrow — and a Reset button brings the family's original numbers back.
//
//   #/                dashboard
//   #/income          money in, plus an add-income form
//   #/expenses        spending by category, with a filter
//   #/budget          the monthly plan, editable, plus the 50/30/20 check
//   #/savings         savings goals, with add-money buttons
//   #/transactions    every transaction: search, filter, sort, add, delete
//   #/guide           how the family runs its budget
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { INCOME, TRANSACTIONS, BUDGETS, GOALS } from './data.js';
import { money, sum } from './format.js';
import { drawDonut } from './charts.js';
import { dashboard, incomePage, expensesPage, budgetPage, savingsPage, transactionsPage, guidePage, missingPage } from './views.js';
import { CATEGORIES } from './data.js';

const app = document.getElementById('app');
const STORE_KEY = 'hearth-ledger-v1';

function seedState() {
  const budgets = {};
  for (const b of BUDGETS) budgets[b.category] = b.planned;
  return {
    month: '2026-11',
    income: INCOME.map((r) => ({ ...r })),
    transactions: TRANSACTIONS.map((r) => ({ ...r })),
    budgets,
    goals: GOALS.map((g) => ({ ...g })),
    expenseFilter: 'all',
    txQuery: '',
    txCategory: 'all',
    txSort: 'newest',
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return seedState();
    const saved = JSON.parse(raw);
    const fresh = seedState();
    return { ...fresh, ...saved, budgets: { ...fresh.budgets, ...(saved.budgets || {}) } };
  } catch {
    return seedState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Private browsing or storage off: the site still works for this visit.
  }
}

const state = loadState();

function paintDonut() {
  const canvas = document.getElementById('donut');
  if (!canvas) return;
  const byCat = {};
  for (const row of state.transactions) {
    if (row.month !== state.month || row.category === 'savings') continue;
    byCat[row.category] = (byCat[row.category] || 0) + row.amount;
  }
  const slices = CATEGORIES.filter((c) => byCat[c.id]).map((c) => ({ value: byCat[c.id], color: c.color }));
  drawDonut(canvas, slices);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const page = hash.replace(/^#\/?/, '').split('/')[0];
  const pages = {
    '': dashboard,
    income: incomePage,
    expenses: expensesPage,
    budget: budgetPage,
    savings: savingsPage,
    transactions: transactionsPage,
    guide: guidePage,
  };
  const view = pages[page] || missingPage;
  const titles = {
    '': 'Hearth Ledger — Household Budget for the Marlowe Family',
    income: 'Income | Hearth Ledger',
    expenses: 'Expenses | Hearth Ledger',
    budget: 'Monthly Budget Plan | Hearth Ledger',
    savings: 'Savings Goals | Hearth Ledger',
    transactions: 'Transactions | Hearth Ledger',
    guide: 'Budget Guide | Hearth Ledger',
  };
  document.title = titles[page] ?? 'Hearth Ledger';
  app.innerHTML = view(state);
  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.classList.toggle('current', link.getAttribute('href') === `#/${page}`);
  });
  paintDonut();
  restoreChecks();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function restoreChecks() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem('hearth-ledger-checks') || '{}');
  } catch {
    saved = {};
  }
  document.querySelectorAll('[data-check]').forEach((box) => {
    box.checked = !!saved[box.dataset.check];
  });
}

function note(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function addTransaction(description, category, amount, date) {
  const id = `u-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  state.transactions.push({ id, month: state.month, date, description, category, amount });
  saveState();
}

app.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const action = button.dataset.action;
  if (action === 'month') {
    state.month = button.dataset.month;
    saveState();
    render();
  } else if (action === 'expense-filter') {
    state.expenseFilter = button.dataset.cat;
    saveState();
    render();
  } else if (action === 'goal-add') {
    const goal = state.goals.find((g) => g.id === button.dataset.goal);
    if (goal) {
      goal.saved += Number(button.dataset.amount) || 0;
      saveState();
      render();
    }
  } else if (action === 'delete-tx') {
    state.transactions = state.transactions.filter((r) => r.id !== button.dataset.id);
    saveState();
    render();
  } else if (action === 'reset-budget') {
    const fresh = seedState();
    state.budgets = fresh.budgets;
    saveState();
    render();
  } else if (action === 'clear-checks') {
    try {
      localStorage.removeItem('hearth-ledger-checks');
    } catch {
      // Storage off: nothing to clear.
    }
    document.querySelectorAll('[data-check]').forEach((box) => {
      box.checked = false;
    });
  }
});

app.addEventListener('input', (event) => {
  const field = event.target;
  if (field.matches('[data-action="plan"]')) {
    state.budgets[field.dataset.cat] = Math.max(0, Number(field.value) || 0);
    saveState();
    const totals = document.querySelector('.totals-line');
    if (totals) {
      const plannedTotal = Object.values(state.budgets).reduce((a, b) => a + b, 0);
      const income = sum(state.income.filter((r) => r.month === state.month));
      const unassigned = income - plannedTotal;
      totals.innerHTML = `Planned <strong>${money(plannedTotal)}</strong> &middot; Income <strong>${money(income)}</strong> &middot; Unassigned <strong class="${unassigned < 0 ? 'over' : 'ok'}">${money(unassigned)}</strong>`;
    }
    const line = field.closest('.budget-line');
    if (line) {
      const spentText = line.querySelector('.budget-head span:nth-child(3) strong');
      const spent = spentText ? Number(spentText.textContent.replace(/[^0-9.]/g, '')) : 0;
      const planned = state.budgets[field.dataset.cat];
      const left = planned - spent;
      const status = line.querySelector('.budget-head span:last-child');
      if (status) {
        status.textContent = left < 0 ? `Over by ${money(-left)}` : `${money(left)} left`;
        status.className = left < 0 ? 'over' : 'ok';
      }
      const bar = line.querySelector('.progress span');
      if (bar) bar.style.width = `${planned ? Math.min(100, Math.round((spent / planned) * 100)) : 0}%`;
    }
  } else if (field.id === 'tx-search') {
    state.txQuery = field.value;
    saveState();
    render();
    const again = document.getElementById('tx-search');
    if (again) {
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    }
  } else if (field.matches('[data-check]')) {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem('hearth-ledger-checks') || '{}');
    } catch {
      saved = {};
    }
    saved[field.dataset.check] = field.checked;
    try {
      localStorage.setItem('hearth-ledger-checks', JSON.stringify(saved));
    } catch {
      // Storage off: ticks last for this visit only.
    }
  }
});

app.addEventListener('change', (event) => {
  const field = event.target;
  if (field.id === 'tx-category') {
    state.txCategory = field.value;
    saveState();
    render();
  } else if (field.id === 'tx-sort') {
    state.txSort = field.value;
    saveState();
    render();
  }
});

app.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  if (form.id === 'tx-form') {
    addTransaction(
      String(data.get('description') || '').trim(),
      String(data.get('category') || 'household'),
      Number(data.get('amount')) || 0,
      String(data.get('date') || '2026-11-28'),
    );
    note('tx-note', 'Added — the totals and the dashboard moved with it.');
    render();
  } else if (form.id === 'income-form') {
    state.income.push({
      id: `inc-u-${Date.now()}`,
      month: state.month,
      source: String(data.get('source') || '').trim(),
      who: String(data.get('who') || '').trim(),
      amount: Number(data.get('amount')) || 0,
      date: String(data.get('date') || '2026-11-28'),
      note: 'Added by the family.',
    });
    saveState();
    note('income-note', 'Income added.');
    render();
  } else if (form.id === 'goal-form') {
    state.goals.push({
      id: `goal-u-${Date.now()}`,
      name: String(data.get('name') || '').trim(),
      why: 'A new goal the family just set.',
      target: Number(data.get('target')) || 0,
      saved: Number(data.get('saved')) || 0,
      monthly: Number(data.get('monthly')) || 0,
    });
    saveState();
    note('goal-note', 'Goal added — it is on the list above.');
    render();
  } else if (form.id === 'split-form') {
    const income = Number(data.get('income')) || 0;
    const result = document.getElementById('split-result');
    if (result) {
      result.innerHTML = `<p><strong>Needs — 50%:</strong> ${money(income * 0.5)} (housing, groceries, transport, utilities, health, kids)</p>
      <p><strong>Wants — 30%:</strong> ${money(income * 0.3)} (dining out, entertainment, clothing)</p>
      <p><strong>Savings — 20%:</strong> ${money(income * 0.2)} (emergency fund and goals)</p>
      <p class="muted">The Marlowes' real plan: needs ${money(3835)}, wants ${money(510)}, savings ${money(900)} — a little heavier on savings than the rule, because the washing machine will not wait.</p>`;
    }
    note('split-note', 'Split worked out for that income.');
  } else if (form.hasAttribute('data-goal-form')) {
    const goal = state.goals.find((g) => g.id === form.getAttribute('data-goal-form'));
    if (goal) {
      goal.saved += Number(data.get('amount')) || 0;
      saveState();
      render();
    }
  }
});

window.addEventListener('hashchange', render);
render();
