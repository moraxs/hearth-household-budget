// Hearth views: one render function per page. Each takes the current
// state and returns an HTML string; main.js drops it into #view and wires
// the controls. All figures come from the transactions, so an added or
// deleted row moves every total on every page at once.

import { donutChart, monthlyBars, money, progressBar } from './charts.js';
import { MONTHLY_HISTORY } from './data.js';

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function totals(state) {
  let income = 0;
  let out = 0;
  let saved = 0;
  const byCat = {};
  for (const c of state.categories) byCat[c.id] = 0;
  for (const t of state.transactions) {
    if (t.category === 'income') income += t.amount;
    else if (t.category === 'savings') saved += -t.amount;
    else {
      out += -t.amount;
      if (byCat[t.category] !== undefined) byCat[t.category] += -t.amount;
    }
  }
  return { income, out, saved, left: income - out - saved, byCat };
}

export function catLabel(state, id) {
  if (id === 'income') return 'Income';
  const c = state.categories.find((x) => x.id === id);
  return c ? c.label : id;
}

export function catColor(state, id) {
  const c = state.categories.find((x) => x.id === id);
  return c ? c.color : '#6b7f7a';
}

function txRow(state, t) {
  const sign = t.amount >= 0 ? '+' : '−';
  const cls = t.amount >= 0 ? 'in' : 'out';
  return `<tr>
    <td>${esc(t.date.slice(5))}</td>
    <td><strong>${esc(t.payee)}</strong>${t.note ? `<span class="tx-note">${esc(t.note)}</span>` : ''}</td>
    <td><span class="chip" style="--chip:${catColor(state, t.category)}">${esc(catLabel(state, t.category))}</span></td>
    <td class="num ${cls}">${sign}${money(Math.abs(t.amount))}</td>
    <td class="row-actions"><button data-edit="${esc(t.id)}" type="button">Edit</button> <button data-del="${esc(t.id)}" type="button" class="danger">Delete</button></td>
  </tr>`;
}

export function renderDashboard(state) {
  const t = totals(state);
  const slices = state.categories
    .filter((c) => c.id !== 'savings' && (t.byCat[c.id] || 0) > 0)
    .map((c) => ({ label: c.label, value: t.byCat[c.id], color: c.color }));
  const sorted = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const recent = sorted.slice(0, 8);
  const upcoming = state.bills.filter((b) => !b.paid);
  const goal = state.goals[0];
  const goalPct = Math.round((goal.saved / goal.target) * 100);
  const budgetRows = state.categories.map((c) => {
    const spent = c.id === 'savings' ? t.saved : t.byCat[c.id] || 0;
    const frac = c.budget ? spent / c.budget : 0;
    return `<li class="budget-row">
      <span class="budget-name"><i class="dot" style="background:${c.color}"></i>${esc(c.label)}</span>
      <span class="budget-nums">${money(spent)} <em>of ${money(c.budget)}</em></span>
      ${progressBar(frac, c.color)}
      <span class="budget-left">${frac > 1 ? money(spent - c.budget) + ' over' : money(c.budget - spent) + ' left'}</span>
    </li>`;
  }).join('');

  return `
  <section class="summary">
    <div class="card stat"><span>Income · Nov</span><strong>${money(t.income)}</strong><small>Pay + freelance + interest</small></div>
    <div class="card stat"><span>Spent · Nov</span><strong>${money(t.out)}</strong><small>Across ${slices.length} categories</small></div>
    <div class="card stat"><span>Saved · Nov</span><strong>${money(t.saved)}</strong><small>Auto-transfer on the 1st</small></div>
    <div class="card stat good"><span>Left to spend</span><strong>${money(t.left)}</strong><small>${money(Math.round(t.left / 4))} a week to month-end</small></div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Where November went</h2>
      <div class="donut-wrap">${donutChart(slices)}
        <ul class="legend">${slices.map((s) => `<li><i class="dot" style="background:${s.color}"></i>${esc(s.label)} <b>${money(s.value)}</b></li>`).join('')}</ul>
      </div>
    </div>
    <div class="card">
      <h2>Six months at a glance</h2>
      ${monthlyBars(MONTHLY_HISTORY)}
      <p class="legend-line"><i class="swatch" style="background:#1e5c46"></i> Income <i class="swatch" style="background:#e8a13a"></i> Spending</p>
      <p class="hint">November spending is ${money(3740 - t.out)} under September, the dearest month so far.</p>
    </div>
  </section>

  <section class="grid-2">
    <div class="card">
      <h2>Budgets <a class="more" href="#/budgets">All budgets →</a></h2>
      <ul class="budget-list">${budgetRows}</ul>
    </div>
    <div class="stack">
      <div class="card">
        <h2>Recent spending <a class="more" href="#/transactions">All transactions →</a></h2>
        <table class="tx"><tbody>${recent.map((x) => txRow(state, x)).join('')}</tbody></table>
      </div>
      <div class="card goal-strip">
        <h2>${esc(goal.name)}</h2>
        <p><strong>${money(goal.saved)}</strong> of ${money(goal.target)} · ${goalPct}% — ${esc(goal.note)}</p>
        ${progressBar(goal.saved / goal.target, '#2e7d6b')}
        <p><a class="more" href="#/goals">All savings goals →</a></p>
      </div>
      <div class="card">
        <h2>Coming up <a class="more" href="#/bills">All bills →</a></h2>
        <ul class="bill-mini">${upcoming.map((b) => `<li><span>${esc(b.name)}</span><b>${money(b.amount)}</b><em>due ${esc(b.due)}</em></li>`).join('') || '<li>Nothing due — everything is paid.</li>'}</ul>
      </div>
    </div>
  </section>`;
}

export function renderTransactions(state, query, filterCat) {
  const q = (query || '').trim().toLowerCase();
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .filter((t) => (!filterCat || t.category === filterCat) && (!q || (t.payee + ' ' + (t.note || '') + ' ' + catLabel(state, t.category)).toLowerCase().includes(q)));
  const spent = rows.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
  const got = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const options = ['<option value="">All categories</option>', '<option value="income">Income</option>', ...state.categories.map((c) => `<option value="${c.id}"${filterCat === c.id ? ' selected' : ''}>${esc(c.label)}</option>`)].join('');
  return `
  <div class="card">
    <h2>Transactions <span class="count">${rows.length} shown</span></h2>
    <p class="hint">Showing ${money(got)} in and ${money(spent)} out. Search finds a shop, a note or a category; the filter narrows to one.</p>
    <form id="tx-filter" class="filter-row">
      <input type="search" id="tx-search" placeholder="Search transactions…" value="${esc(query || '')}" aria-label="Search transactions">
      <select id="tx-cat" aria-label="Filter by category">${options}</select>
    </form>
    <table class="tx full"><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${rows.map((x) => txRow(state, x)).join('') || '<tr><td colspan="5">No transactions match. Try clearing the search.</td></tr>'}</tbody></table>
  </div>
  <div class="card">
    <h2>Add a transaction</h2>
    <form id="tx-add" class="add-form">
      <label>Date <input type="date" name="date" value="2026-11-27" required></label>
      <label>What <input type="text" name="payee" placeholder="e.g. Corner Bakery" required maxlength="80"></label>
      <label>Category <select name="category">${state.categories.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Kind <select name="kind"><option value="out">Spending</option><option value="in">Money in</option></select></label>
      <label>Amount <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <label class="wide">Note <input type="text" name="note" placeholder="Optional note" maxlength="120"></label>
      <button type="submit" class="primary">Add transaction</button>
    </form>
    <p class="hint">Edits and deletes update the dashboard, the budgets and the charts straight away, and are saved on this device.</p>
  </div>`;
}

export function renderBudgets(state) {
  const t = totals(state);
  const totalBudget = state.categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = state.categories.reduce((s, c) => s + (c.id === 'savings' ? t.saved : t.byCat[c.id] || 0), 0);
  const cards = state.categories.map((c) => {
    const spent = c.id === 'savings' ? t.saved : t.byCat[c.id] || 0;
    const frac = c.budget ? spent / c.budget : 0;
    const left = c.budget - spent;
    return `<article class="card budget-card">
      <h3><i class="dot" style="background:${c.color}"></i>${esc(c.label)}</h3>
      <p class="big">${money(spent)} <em>of ${money(c.budget)}</em></p>
      ${progressBar(frac, c.color)}
      <p class="${left < 0 ? 'over-text' : 'hint'}">${left < 0 ? money(-left) + ' over budget' : money(left) + ' left for the month'}</p>
      <form class="budget-edit" data-cat="${c.id}">
        <label>Monthly budget <input type="number" name="budget" min="0" step="1" value="${c.budget}" aria-label="Monthly budget for ${esc(c.label)}"></label>
        <button type="submit">Save</button>
      </form>
    </article>`;
  }).join('');
  return `
  <div class="card">
    <h2>November budgets</h2>
    <p class="hint">${money(totalSpent)} of ${money(totalBudget)} budgeted so far · ${money(totalBudget - totalSpent)} still unspent. Budgets are monthly caps: the bar turns amber past 90% and red when you go over.</p>
  </div>
  <section class="budget-grid">${cards}</section>`;
}

export function renderBills(state) {
  const due = state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  const paid = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <div class="card">
    <h2>Recurring bills</h2>
    <p class="hint">${money(paid)} paid this month · ${money(due)} still due. Tap a bill to flip it between paid and due — the dashboard's “coming up” list follows.</p>
    <table class="tx full"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
    <tbody>${state.bills.map((b) => `<tr>
      <td><strong>${esc(b.name)}</strong></td><td>${esc(b.due)}</td><td class="num">${money(b.amount)}</td>
      <td>${b.paid ? '<span class="pill paid">Paid</span>' : '<span class="pill due">Due</span>'}</td>
      <td class="row-actions"><button data-bill="${b.id}" type="button">${b.paid ? 'Mark unpaid' : 'Mark paid'}</button></td>
    </tr>`).join('')}</tbody></table>
  </div>`;
}

export function renderGoals(state) {
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<article class="card budget-card">
      <h3>${esc(g.name)}</h3>
      <p class="big">${money(g.saved)} <em>of ${money(g.target)}</em></p>
      ${progressBar(g.saved / g.target, '#2e7d6b')}
      <p class="hint">${pct}% there · ${esc(g.note)} · ${money(g.target - g.saved)} to go</p>
      <div class="goal-actions">
        <button data-goal-add="${g.id}" data-amount="50" type="button">Add $50</button>
        <button data-goal-add="${g.id}" data-amount="200" type="button">Add $200</button>
      </div>
    </article>`;
  }).join('');
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <div class="card">
    <h2>Savings goals</h2>
    <p class="hint">${money(totalSaved)} saved toward ${money(totalTarget)} of goals. The car fund gets the $800 auto-transfer each month; the rest grows a little at a time.</p>
  </div>
  <section class="budget-grid">${cards}</section>`;
}
