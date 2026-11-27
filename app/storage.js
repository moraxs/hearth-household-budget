// Hearth storage: the household's money lives in localStorage so edits
// survive a reload, with a plain in-memory copy as the fallback when the
// browser refuses storage (private mode, blocked cookies, and the like).
// Nothing leaves the device: there is no account and no network call.

import { CATEGORIES, SEED_BILLS, SEED_GOALS, SEED_TRANSACTIONS } from './data.js';

const KEY = 'hearth-budget-v1';

let memoryCopy = null;

function freshState() {
  return {
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
  };
}

function readStored() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function loadState() {
  const stored = readStored();
  if (stored) {
    memoryCopy = stored;
    return stored;
  }
  const fresh = freshState();
  memoryCopy = fresh;
  saveState(fresh);
  return fresh;
}

export function saveState(state) {
  memoryCopy = state;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage refused: the in-memory copy keeps the session working.
  }
}

export function resetState() {
  const fresh = freshState();
  saveState(fresh);
  return fresh;
}

export function storedState() {
  return memoryCopy;
}
