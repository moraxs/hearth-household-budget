// Hearth boot: hash routing, rendering and every control on the site.
// Pages are #/ (dashboard), #/transactions, #/budgets, #/bills and
// #/goals. One delegated click handler and one submit handler cover the
// whole app, so a control added by a later view works without new wiring.

import { loadState, resetState, saveState } from './storage.js';
import { renderBills, renderBudgets, renderDashboard, renderGoals, renderTransactions } from './views.js';

let state = loadState();
let txQuery = '';
let txFilter = '';

const view = document.getElementById('view');

function route() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  });
  if (path === '/transactions') view.innerHTML = renderTransactions(state, txQuery, txFilter);
  else if (path === '/budgets') view.innerHTML = renderBudgets(state);
  else if (path === '/bills') view.innerHTML = renderBills(state);
  else if (path === '/goals') view.innerHTML = renderGoals(state);
  else view.innerHTML = renderDashboard(state);
  window.scrollTo(0, 0);
}

function rerender() {
  saveState(state);
  route();
}

function nextId(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000);
}

document.addEventListener('click', (event) => {
  const del = event.target.closest('[data-del]');
  if (del) {
    state.transactions = state.transactions.filter((t) => t.id !== del.dataset.del);
    rerender();
    return;
  }
  const edit = event.target.closest('[data-edit]');
  if (edit) {
    const t = state.transactions.find((x) => x.id === edit.dataset.edit);
    if (!t) return;
    const payee = window.prompt('What was it?', t.payee);
    if (payee === null) return;
    const amount = window.prompt('Amount in dollars (positive number):', String(Math.abs(t.amount)));
    if (amount === null || Number(amount) <= 0) return;
    t.payee = payee.trim() || t.payee;
    t.amount = (t.amount < 0 ? -1 : 1) * Math.abs(Number(amount));
    rerender();
    return;
  }
  const bill = event.target.closest('[data-bill]');
  if (bill) {
    const b = state.bills.find((x) => x.id === bill.dataset.bill);
    if (b) {
      b.paid = !b.paid;
      rerender();
    }
    return;
  }
  const goal = event.target.closest('[data-goal-add]');
  if (goal) {
    const g = state.goals.find((x) => x.id === goal.dataset.goalAdd);
    if (g) {
      g.saved = Math.min(g.target, g.saved + Number(goal.dataset.amount));
      rerender();
    }
    return;
  }
  const reset = event.target.closest('[data-reset]');
  if (reset) {
    if (window.confirm('Reset Hearth to the November sample data? Your edits will be lost.')) {
      state = resetState();
      txQuery = '';
      txFilter = '';
      rerender();
    }
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'tx-search') {
    txQuery = event.target.value;
    const pos = event.target.selectionStart;
    view.innerHTML = renderTransactions(state, txQuery, txFilter);
    const box = document.getElementById('tx-search');
    if (box) {
      box.focus();
      box.setSelectionRange(pos, pos);
    }
  }
  if (event.target.id === 'tx-cat') {
    txFilter = event.target.value;
    view.innerHTML = renderTransactions(state, txQuery, txFilter);
  }
});

document.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.id === 'tx-add') {
    const data = new FormData(form);
    const amount = Math.abs(Number(data.get('amount')));
    if (!amount || amount <= 0) return;
    const kind = data.get('kind');
    state.transactions.push({
      id: nextId('t'),
      date: String(data.get('date') || '2026-11-27'),
      payee: String(data.get('payee') || '').trim(),
      category: String(data.get('category')),
      amount: kind === 'in' ? amount : -amount,
      note: String(data.get('note') || '').trim(),
    });
    rerender();
    return;
  }
  if (form.classList.contains('budget-edit')) {
    const cat = state.categories.find((c) => c.id === form.dataset.cat);
    const value = Number(new FormData(form).get('budget'));
    if (cat && Number.isFinite(value) && value >= 0) {
      cat.budget = Math.round(value);
      rerender();
    }
  }
});

window.addEventListener('hashchange', route);
route();
