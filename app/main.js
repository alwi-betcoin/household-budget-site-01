// HomeLedger app — routing, state and every control on the site.
// State starts from the family's seed data (data.js) and is saved in this
// browser only (localStorage), so edits survive a reload and nothing is ever
// sent anywhere. The site works with JavaScript off for reading? No — the
// pages are rendered by this script, so the numbers are always live.

const STORE_KEY = "homeledger-november-2026-v1";
const viewEl = document.getElementById("view");

function defaultState() {
  return {
    income: INCOME.map((i) => ({ ...i })),
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    // Guard against a half-written or older save: fall back to seed data.
    if (!saved || !Array.isArray(saved.transactions) || !Array.isArray(saved.categories)) {
      return defaultState();
    }
    return saved;
  } catch {
    return defaultState();
  }
}

function saveState(state) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* private mode: keep in memory */ }
}

let state = loadState();
let txFilter = "all";

function nextTxId() {
  let n = state.transactions.length + 1;
  while (state.transactions.some((t) => t.id === "u" + n)) n++;
  return "u" + n;
}

// ---- routing ---------------------------------------------------------------

const ROUTES = {
  "": renderDashboard,
  "budget": renderBudget,
  "transactions": renderTransactions,
  "goals": renderGoals,
  "tips": renderTips,
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "");
  return hash.split("/")[0] || "";
}

function render() {
  const route = currentRoute();
  const fn = ROUTES[route] || renderDashboard;
  viewEl.innerHTML = route === "transactions"
    ? fn(state, txFilter)
    : fn(state);
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const name = a.getAttribute("data-nav");
    a.classList.toggle("active", (route || "dashboard") === name);
  });
  window.scrollTo(0, 0);
  bindView();
}

// ---- forms and buttons -----------------------------------------------------

function bindView() {
  const route = currentRoute();

  const addTx = document.getElementById("add-tx-form");
  if (addTx) addTx.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(addTx);
    const amount = Number(f.get("amount"));
    if (!amount || amount <= 0) return;
    state.transactions.push({
      id: nextTxId(),
      date: String(f.get("date") || "2026-11-26"),
      desc: String(f.get("desc") || "").trim() || "Untitled expense",
      category: String(f.get("category")),
      amount: Math.round(amount * 100) / 100,
    });
    saveState(state);
    render();
  });

  const filterSel = document.getElementById("tx-filter");
  if (filterSel) filterSel.addEventListener("change", () => {
    txFilter = filterSel.value;
    render();
  });

  const addCat = document.getElementById("add-category-form");
  if (addCat) addCat.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(addCat);
    const name = String(f.get("name") || "").trim();
    const budget = Number(f.get("budget"));
    if (!name || !(budget >= 0)) return;
    const id = "c-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Date.now() % 100000;
    state.categories.push({
      id, name, budget: Math.round(budget * 100) / 100,
      kind: String(f.get("kind") || "need"),
      note: String(f.get("note") || "").trim() || "Added by the family",
    });
    saveState(state);
    render();
  });

  const addGoal = document.getElementById("add-goal-form");
  if (addGoal) addGoal.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = new FormData(addGoal);
    const name = String(f.get("name") || "").trim();
    const target = Number(f.get("target"));
    const saved = Number(f.get("saved")) || 0;
    if (!name || !target || target <= 0) return;
    state.goals.push({
      id: "g-" + Date.now() % 100000,
      name, target: Math.round(target * 100) / 100,
      saved: Math.round(saved * 100) / 100,
      note: String(f.get("note") || "").trim() || "Added by the family",
    });
    saveState(state);
    render();
  });

  document.querySelectorAll(".goal-form").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const goal = state.goals.find((g) => g.id === form.getAttribute("data-goal"));
      if (!goal) return;
      const amount = Number(new FormData(form).get("amount"));
      if (!amount || amount <= 0) return;
      goal.saved = Math.round((goal.saved + amount) * 100) / 100;
      saveState(state);
      render();
    });
  });

  const resetBtn = document.getElementById("reset-data");
  if (resetBtn) resetBtn.addEventListener("click", () => {
    if (window.confirm("Put back the family's original November data? Your edits will be lost.")) {
      state = defaultState();
      saveState(state);
      render();
    }
  });

  // Edit / delete buttons: one delegated listener for the view container,
  // attached once (render() replaces innerHTML, not the container itself).
}

viewEl.addEventListener("click", onViewClick);

function onViewClick(ev) {
  const editBudget = ev.target.closest("[data-edit-budget]");
  if (editBudget) {
    const cat = state.categories.find((c) => c.id === editBudget.getAttribute("data-edit-budget"));
    if (!cat) return;
    const raw = window.prompt(`Monthly budget for ${cat.name} (currently $${cat.budget}):`, String(cat.budget));
    if (raw === null) return;
    const value = Number(raw);
    if (Number.isFinite(value) && value >= 0) {
      cat.budget = Math.round(value * 100) / 100;
      saveState(state);
      render();
    }
    return;
  }
  const delTx = ev.target.closest("[data-del-tx]");
  if (delTx) {
    const tx = state.transactions.find((t) => t.id === delTx.getAttribute("data-del-tx"));
    if (!tx) return;
    if (window.confirm(`Delete "${tx.desc}" (${money(tx.amount)})?`)) {
      state.transactions = state.transactions.filter((t) => t.id !== tx.id);
      saveState(state);
      render();
    }
    return;
  }
  const editTx = ev.target.closest("[data-edit-tx]");
  if (editTx) {
    const tx = state.transactions.find((t) => t.id === editTx.getAttribute("data-edit-tx"));
    if (!tx) return;
    const raw = window.prompt(`Amount for "${tx.desc}" (currently $${tx.amount}):`, String(tx.amount));
    if (raw === null) return;
    const value = Number(raw);
    if (Number.isFinite(value) && value > 0) {
      tx.amount = Math.round(value * 100) / 100;
      saveState(state);
      render();
    }
  }
}

window.addEventListener("hashchange", render);
render();
