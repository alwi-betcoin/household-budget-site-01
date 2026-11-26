// HomeLedger charts — small, dependency-free SVG charts drawn from the
// family's own numbers. No library, no network: every chart is built here
// from the category totals the app computed.

const CHART_COLORS = [
  "#0e7c5b", "#2a9d8f", "#e9a13b", "#d95d39", "#4a6fa5",
  "#7b5ea7", "#3d8bfd", "#c96f9b", "#8a9a5b", "#5b8c5a",
  "#b7791f", "#6c757d", "#0f766e", "#946b2d",
];

// Donut chart of spending by category. `rows` are {name, value, color}.
// The centre shows the total; each slice gets a legend entry below.
function donutChart(rows, total) {
  const size = 220, r = 82, cx = 110, cy = 110;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = rows.filter((row) => row.value > 0).map((row, i) => {
    const frac = total > 0 ? row.value / total : 0;
    const len = frac * circ;
    const dash = `${Math.max(len - 2, 0).toFixed(1)} ${(circ - len + 2).toFixed(1)}`;
    const piece = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${row.color}" stroke-width="34" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return piece;
  }).join("");
  const legend = rows.map((row) => `
    <li><span class="dot" style="background:${row.color}"></span>
    <span class="leg-name">${esc(row.name)}</span>
    <span class="leg-val">${money(row.value)} · ${pct(row.value, total)}%</span></li>`).join("");
  return `
  <div class="donut-wrap">
    <svg class="donut" viewBox="0 0 ${size} ${size}" role="img" aria-label="Spending by category, total ${money(total)}">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e8ecef" stroke-width="34" />
      ${slices}
      <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="donut-total">${money0(total)}</text>
      <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent in November</text>
    </svg>
    <ul class="legend">${legend}</ul>
  </div>`;
}

// Horizontal bar comparing budget vs spent for one category.
function budgetBar(spent, budget) {
  const used = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const over = spent > budget;
  const cls = over ? "bar over" : (used >= 90 ? "bar near" : "bar");
  return `<div class="${cls}" role="img" aria-label="${pct(spent, budget)} percent of budget used">
    <span style="width:${used.toFixed(1)}%"></span></div>`;
}

// Vertical bar chart of weekly spending across the month (4 weeks).
function weeklyBars(weeks) {
  const max = Math.max(...weeks.map((w) => w.total), 1);
  const bars = weeks.map((w) => `
    <div class="week-col">
      <div class="week-bar" style="height:${Math.max((w.total / max) * 120, 4).toFixed(0)}px" title="${esc(w.label)}: ${money(w.total)}"></div>
      <span class="week-val">${money0(w.total)}</span>
      <span class="week-lab">${esc(w.label)}</span>
    </div>`).join("");
  return `<div class="weekly-chart" role="img" aria-label="Weekly spending">${bars}</div>`;
}
