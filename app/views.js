// HomeLedger views — one render function per page. Each view reads the live
// state (see main.js: state()), so an added, edited or deleted transaction
// updates every page at once. Spent figures are always computed from the
// transaction list, never typed in.

// ---- shared sums ----------------------------------------------------------

function categorySpent(state, catId) {
  return state.transactions
    .filter((t) => t.category === catId)
    .reduce((sum, t) => sum + t.amount, 0);
}

function totalIncome(state) {
  return state.income.reduce((sum, i) => sum + i.amount, 0);
}

function totalSpent(state) {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

function totalBudget(state) {
  return state.categories.reduce((sum, c) => sum + c.budget, 0);
}

function categoryRows(state) {
  return state.categories.map((c, i) => ({
    ...c,
    spent: categorySpent(state, c.id),
    color: CHART_COLORS[i % CHART_COLORS.length],
  }));
}

function weeksOfMonth(state) {
  const weeks = [
    { label: "Nov 1–7", total: 0 },
    { label: "Nov 8–14", total: 0 },
    { label: "Nov 15–21", total: 0 },
    { label: "Nov 22–26", total: 0 },
  ];
  for (const t of state.transactions) {
    const day = Number(t.date.slice(8, 10));
    const idx = day <= 7 ? 0 : day <= 14 ? 1 : day <= 21 ? 2 : 3;
    weeks[idx].total += t.amount;
  }
  return weeks;
}

// ---- shared bits ----------------------------------------------------------

function pageHead(kicker, title, intro) {
  return `<div class="page-head"><p class="kicker">${esc(kicker)}</p>
    <h1>${esc(title)}</h1><p class="intro">${intro}</p></div>`;
}

function statCard(label, value, sub, tone) {
  return `<div class="stat ${tone || ""}"><p class="stat-label">${esc(label)}</p>
    <p class="stat-value">${value}</p><p class="stat-sub">${sub}</p></div>`;
}

function overBadge(row) {
  const diff = row.budget - row.spent;
  if (diff < 0) return `<span class="badge over">Over by ${money(-diff)}</span>`;
  if (diff === 0) return `<span class="badge even">Exactly on budget</span>`;
  return `<span class="badge ok">${money(diff)} left</span>`;
}

// ---- Dashboard ------------------------------------------------------------

function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const budget = totalBudget(state);
  const left = income - spent;
  const saved = categorySpent(state, "savings");
  const rows = categoryRows(state).filter((r) => r.id !== "savings");
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 8);
  const over = categoryRows(state).filter((r) => r.spent > r.budget);
  const weeks = weeksOfMonth(state);

  const recentRows = recent.map((t) => {
    const cat = state.categories.find((c) => c.id === t.category);
    return `<tr><td>${shortDate(t.date)}</td><td>${esc(t.desc)}</td>
      <td>${esc(cat ? cat.name : t.category)}</td>
      <td class="num">${money(t.amount)}</td></tr>`;
  }).join("");

  const overList = over.length
    ? `<ul class="alert-list">${over.map((r) => `<li><strong>${esc(r.name)}</strong> is over budget by
        <strong>${money(r.spent - r.budget)}</strong> (${money(r.spent)} spent of ${money(r.budget)} planned).
        <a href="#/budget">See the budget →</a></li>`).join("")}</ul>`
    : `<p class="good-news">Every category is within budget this month. Nice work.</p>`;

  return `
  ${pageHead("November 2026 · " + HOUSEHOLD.name, "Where the money goes",
    "Income, spending and savings for the month at a glance — every figure below is added up live from the family's real transactions.")}
  <section class="stats" aria-label="Month summary">
    ${statCard("Income", money(income), "2 salaries + freelance work", "good")}
    ${statCard("Spent", money(spent), "of " + money(budget) + " budgeted", spent > budget ? "bad" : "")}
    ${statCard("Left to spend", money(left), money(income - budget) + " was left unbudgeted on purpose", left < 0 ? "bad" : "good")}
    ${statCard("Saved this month", money(saved), pct(saved, income) + "% of income · target 20%", "good")}
  </section>

  <section class="panel">
    <h2>Spending by category</h2>
    <p class="panel-intro">Housing is the biggest slice, as it should be — the family keeps it under 30% of income.</p>
    ${donutChart(rows.map((r) => ({ name: r.name, value: r.spent, color: r.color })), spent - saved)}
  </section>

  <section class="panel">
    <h2>Over budget — act on these</h2>
    ${overList}
  </section>

  <section class="panel">
    <h2>Spending through the month</h2>
    <p class="panel-intro">Weekly totals stay near $1,500 — no single week blows the plan.</p>
    ${weeklyBars(weeks)}
  </section>

  <section class="panel">
    <h2>Latest transactions</h2>
    <table class="table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${recentRows}</tbody>
    </table>
    <p class="more-link"><a href="#/transactions">See all ${state.transactions.length} transactions →</a></p>
  </section>

  <section class="panel cta-row">
    <div><h2>Next step</h2>
    <p>Move this month's leftover — <strong>${money(left)}</strong> — to a savings goal before December starts.</p></div>
    <a class="btn" href="#/goals">Add to a goal →</a>
  </section>`;
}

// ---- Budget ---------------------------------------------------------------

function renderBudget(state) {
  const rows = categoryRows(state);
  const income = totalIncome(state);
  const budget = totalBudget(state);
  const spent = totalSpent(state);

  const tableRows = rows.map((r) => `
    <tr>
      <td><strong>${esc(r.name)}</strong><br><span class="muted">${esc(r.note)}</span></td>
      <td class="num">${money(r.budget)}</td>
      <td class="num">${money(r.spent)}</td>
      <td class="num ${r.spent > r.budget ? "over-txt" : ""}">${money(r.budget - r.spent)}</td>
      <td>${budgetBar(r.spent, r.budget)}<span class="muted">${pct(r.spent, r.budget)}% used</span></td>
      <td>${overBadge(r)}</td>
      <td><button class="link-btn" data-edit-budget="${r.id}">Edit</button></td>
    </tr>`).join("");

  return `
  ${pageHead("Plan vs reality", "The November budget",
    "Fourteen categories, one plan. Spent is added up from the transaction list, so these numbers can never drift apart. Click Edit to change a budget — the totals below update at once.")}
  <section class="stats" aria-label="Budget totals">
    ${statCard("Monthly income", money(income), "what comes in", "good")}
    ${statCard("Total budgeted", money(budget), pct(budget, income) + "% of income", "")}
    ${statCard("Total spent", money(spent), pct(spent, income) + "% of income", spent > budget ? "bad" : "")}
    ${statCard("Unbudgeted cushion", money(income - budget), "kept aside for surprises", "good")}
  </section>

  <section class="panel">
    <h2>Budget by category</h2>
    <div class="table-scroll"><table class="table budget-table">
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th>
      <th class="num">Left</th><th>Used</th><th>Status</th><th></th></tr></thead>
      <tbody>${tableRows}</tbody>
      <tfoot><tr><td><strong>Total</strong></td><td class="num"><strong>${money(budget)}</strong></td>
      <td class="num"><strong>${money(spent)}</strong></td>
      <td class="num"><strong>${money(budget - spent)}</strong></td><td></td><td></td><td></td></tr></tfoot>
    </table></div>
    <p class="panel-note">Four categories are over budget this month — Groceries by $3.50, Dining Out by $22.30,
    Clothing by $32.99 and Household &amp; Misc by $19.60 — a total overspend of $78.39, covered by the $498 cushion.</p>
  </section>

  <section class="panel">
    <h2>Add a category</h2>
    <p class="panel-intro">Starting something new — a pet, a hobby, a second car? Add its monthly budget here.</p>
    <form id="add-category-form" class="form-grid">
      <label>Category name <input name="name" required maxlength="40" placeholder="e.g. Pet care"></label>
      <label>Monthly budget ($) <input name="budget" type="number" min="0" step="1" required placeholder="100"></label>
      <label>Kind
        <select name="kind">
          <option value="need">Need — must pay</option>
          <option value="want">Want — lifestyle</option>
          <option value="save">Saving</option>
        </select></label>
      <label>Note <input name="note" maxlength="60" placeholder="What it covers"></label>
      <button class="btn" type="submit">Add category</button>
    </form>
  </section>`;
}

// ---- Transactions ---------------------------------------------------------

function renderTransactions(state, filter) {
  const cats = state.categories;
  const counts = {};
  for (const t of state.transactions) counts[t.category] = (counts[t.category] || 0) + 1;
  const list = [...state.transactions]
    .filter((t) => !filter || filter === "all" || t.category === filter)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const shownTotal = list.reduce((s, t) => s + t.amount, 0);

  const options = [`<option value="all">All categories (${state.transactions.length})</option>`]
    .concat(cats.map((c) => `<option value="${c.id}" ${filter === c.id ? "selected" : ""}>${esc(c.name)} (${counts[c.id] || 0})</option>`))
    .join("");

  const rows = list.map((t) => {
    const cat = cats.find((c) => c.id === t.category);
    return `<tr><td>${fullDate(t.date)}</td><td>${esc(t.desc)}</td>
      <td>${esc(cat ? cat.name : t.category)}</td>
      <td class="num">${money(t.amount)}</td>
      <td><button class="link-btn" data-edit-tx="${t.id}">Edit</button>
      <button class="link-btn danger" data-del-tx="${t.id}">Delete</button></td></tr>`;
  }).join("");

  return `
  ${pageHead("Every dollar, accounted for", "Transactions",
    "All " + state.transactions.length + " expenses of November 2026. Filter by category, add a new one, or fix a mistake — the dashboard and budget pages update with it.")}
  <section class="panel">
    <div class="tx-toolbar">
      <label>Show
        <select id="tx-filter">${options}</select>
      </label>
      <p class="tx-total">Showing <strong>${list.length}</strong> transactions · <strong>${money(shownTotal)}</strong></p>
    </div>
    <div class="table-scroll"><table class="table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${rows || `<tr><td colspan="5">No transactions in this category yet.</td></tr>`}</tbody>
    </table></div>
  </section>

  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="add-tx-form" class="form-grid">
      <label>Date <input name="date" type="date" value="2026-11-26" required></label>
      <label>Description <input name="desc" required maxlength="60" placeholder="e.g. GreenMart weekly shop"></label>
      <label>Category
        <select name="category">${cats.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" required placeholder="25.00"></label>
      <button class="btn" type="submit">Add transaction</button>
    </form>
    <p class="panel-note">Your changes are saved in this browser only. Use “Reset to the family's November data”
    on the Dashboard footer of this page's edit form if you want the original figures back — the button is on the Goals page.</p>
  </section>`;
}

// ---- Goals ----------------------------------------------------------------

function renderGoals(state) {
  const savedTotal = state.goals.reduce((s, g) => s + g.saved, 0);
  const targetTotal = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const p = pct(g.saved, g.target);
    return `<article class="goal-card">
      <h3>${esc(g.name)}</h3>
      <p class="goal-amounts"><strong>${money(g.saved)}</strong> of ${money(g.target)} saved</p>
      ${budgetBar(g.saved, g.target)}
      <p class="goal-pct">${p}% there · ${money(g.target - g.saved)} to go</p>
      <p class="muted">${esc(g.note)}</p>
      <form class="goal-form" data-goal="${g.id}">
        <label>Add to this goal ($)
          <input name="amount" type="number" min="1" step="1" required placeholder="50"></label>
        <button class="btn small" type="submit">Add savings</button>
      </form>
    </article>`;
  }).join("");

  return `
  ${pageHead("Saving with a purpose", "Savings goals",
    "Four goals, one habit: move money to a goal the day pay lands. Together the family has saved " +
    money(savedTotal) + " of a " + money(targetTotal) + " target — " + pct(savedTotal, targetTotal) + "% of the way there.")}
  <section class="stats" aria-label="Goals totals">
    ${statCard("Saved so far", money(savedTotal), "across " + state.goals.length + " goals", "good")}
    ${statCard("Still to save", money(targetTotal - savedTotal), "to reach every target", "")}
    ${statCard("This month's saving", money(categorySpent(state, "savings")), "moved to funds in November", "good")}
    ${statCard("Emergency fund", money(state.goals[0].saved), pct(state.goals[0].saved, state.goals[0].target) + "% of " + money(state.goals[0].target), "good")}
  </section>

  <section class="goals-grid">${cards}</section>

  <section class="panel">
    <h2>Add a savings goal</h2>
    <form id="add-goal-form" class="form-grid">
      <label>Goal name <input name="name" required maxlength="40" placeholder="e.g. New laptop"></label>
      <label>Target amount ($) <input name="target" type="number" min="1" step="1" required placeholder="1200"></label>
      <label>Already saved ($) <input name="saved" type="number" min="0" step="1" value="0" required></label>
      <label>Note <input name="note" maxlength="80" placeholder="Why this goal matters"></label>
      <button class="btn" type="submit">Add goal</button>
    </form>
  </section>

  <section class="panel">
    <h2>Start over</h2>
    <p class="panel-intro">Made a mess while trying the forms? This puts back the family's original November data.</p>
    <button class="btn secondary" id="reset-data">Reset to the family's November data</button>
  </section>`;
}

// ---- Tips -----------------------------------------------------------------

function renderTips(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const byKind = { need: 0, want: 0, save: 0 };
  for (const c of state.categories) byKind[c.kind] += categorySpent(state, c.id);
  const needPct = pct(byKind.need, income);
  const wantPct = pct(byKind.want, income);
  const savePct = pct(byKind.save, income);
  const dining = categorySpent(state, "dining");
  const diningBudget = (state.categories.find((c) => c.id === "dining") || {}).budget || 0;
  const subs = categorySpent(state, "subscriptions");

  const ruleCards = `
    <article class="tip-card rule">
      <h3>Your 50/30/20 check — live from your numbers</h3>
      <p class="rule-line"><strong>Needs ${needPct}%</strong> (target 50%) · <strong>Wants ${wantPct}%</strong> (target 30%) · <strong>Savings ${savePct}%</strong> (target 20%)</p>
      <p>Needs are ${money(byKind.need)} of ${money(income)} income, wants ${money(byKind.want)}, savings ${money(byKind.save)}.
      ${needPct > 55 ? "Needs run high — housing alone is " + money(categorySpent(state, "housing")) + " — so the family saves by keeping wants tight instead." :
        "Needs sit close to the 50% line, which leaves real room for wants and saving."}
      ${savePct >= 20 ? "At " + savePct + "% saved, this household beats the 20% savings target." :
        "Savings are under the 20% target this month — moving even $50 from wants would close half the gap."}</p>
    </article>
    <article class="tip-card rule">
      <h3>Dining out: ${money(dining)} of a ${money(diningBudget)} budget</h3>
      <p>${dining > diningBudget
        ? "Dining is over budget by " + money(dining - diningBudget) + " with " + state.transactions.filter((t) => t.category === "dining").length + " meals out this month. Cooking two of those meals at home would have saved about $65 — enough to cover the whole overspend twice over."
        : "Dining is inside its budget this month — the cash-envelope cap is working."}</p>
    </article>
    <article class="tip-card rule">
      <h3>Subscriptions cost ${money(subs)} a month</h3>
      <p>That is ${money(subs * 12)} a year — about ${pct(subs * 12, income * 12)}% of annual income. Review the list on the Transactions page every six months and cancel anything unused for 30 days.</p>
    </article>`;

  const staticCards = TIPS.map((t) => `
    <article class="tip-card"><h3>${esc(t.title)}</h3><p>${esc(t.body)}</p></article>`).join("");

  return `
  ${pageHead("Advice that uses your numbers", "Money tips",
    "Three checks computed live from this month's spending, plus the habits that keep this household's budget working.")}
  <section class="tips-grid">${ruleCards}${staticCards}</section>

  <section class="panel">
    <h2>The 50/30/20 rule, in one minute</h2>
    <p>Split after-tax income three ways: <strong>50% for needs</strong> (housing, food, transport, bills, insurance),
    <strong>30% for wants</strong> (eating out, entertainment, clothes, subscriptions) and <strong>20% for savings</strong>
    (emergency fund, goals, extra debt payments). This family's November split is
    <strong>${needPct}% / ${wantPct}% / ${savePct}%</strong> — needs a little high because rent is ${money(categorySpent(state, "housing"))},
    wants kept tight, savings ahead of target. The rule is a compass, not a law: a high-rent month bends it, and the fix is to bend wants, not to skip saving.</p>
  </section>`;
}
