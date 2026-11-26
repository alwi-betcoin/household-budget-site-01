// HomeLedger seed data — the Alvarez family's November 2026 budget.
// Every figure below is the family's real plan for the month. "Spent" is never
// typed in by hand: the app adds it up from the transactions list, so the
// dashboard, the budget table and the transaction list can never disagree.

const HOUSEHOLD = {
  name: "The Alvarez Family",
  members: "2 adults · 2 kids",
  month: "November 2026",
  currency: "USD",
};

// Monthly budget per category. "kind" groups categories for the 50/30/20 check:
// need = must-pay, want = lifestyle, save = savings & giving.
const CATEGORIES = [
  { id: "housing",      name: "Housing",        budget: 1850, kind: "need", note: "Rent, 2-bed apartment" },
  { id: "groceries",    name: "Groceries",      budget: 680,  kind: "need", note: "Weekly shop + market" },
  { id: "dining",       name: "Dining Out",     budget: 240,  kind: "want", note: "Restaurants & takeout" },
  { id: "transport",    name: "Transport",      budget: 460,  kind: "need", note: "Fuel, transit, car care" },
  { id: "utilities",    name: "Utilities",      budget: 370,  kind: "need", note: "Power, water, internet, phones" },
  { id: "insurance",    name: "Insurance",      budget: 410,  kind: "need", note: "Home + car insurance" },
  { id: "health",       name: "Health",         budget: 260,  kind: "need", note: "Pharmacy, dentist, gym" },
  { id: "entertainment",name: "Entertainment",  budget: 180,  kind: "want", note: "Streaming, movies, outings" },
  { id: "clothing",     name: "Clothing",       budget: 150,  kind: "want", note: "Kids' shoes, winter wear" },
  { id: "subscriptions",name: "Subscriptions",  budget: 92,   kind: "want", note: "Apps & memberships" },
  { id: "kids",         name: "Kids & School",  budget: 320,  kind: "need", note: "Lunches, trips, tutoring" },
  { id: "giving",       name: "Gifts & Giving", budget: 180,  kind: "want", note: "Charity & birthday gifts" },
  { id: "savings",      name: "Savings",        budget: 1000, kind: "save", note: "Emergency + vacation funds" },
  { id: "household",    name: "Household & Misc", budget: 160, kind: "need", note: "Cleaning, repairs, odds & ends" },
];

// Income for the month.
const INCOME = [
  { id: "inc-1", date: "2026-11-01", source: "Maya Alvarez — salary", amount: 3900 },
  { id: "inc-2", date: "2026-11-01", source: "Daniel Alvarez — salary", amount: 2750 },
  { id: "inc-3", date: "2026-11-15", source: "Freelance design work", amount: 200 },
];

// Every expense of the month. "category" must match a CATEGORIES id.
// Amounts are what the family actually paid; the app totals them per category.
const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", desc: "Monthly rent", category: "housing", amount: 1850.00 },
  { id: "t02", date: "2026-11-01", desc: "Home insurance premium", category: "insurance", amount: 210.00 },
  { id: "t03", date: "2026-11-01", desc: "Car insurance premium", category: "insurance", amount: 168.00 },
  { id: "t04", date: "2026-11-01", desc: "Transfer to emergency fund", category: "savings", amount: 600.00 },
  { id: "t05", date: "2026-11-02", desc: "GreenMart weekly shop", category: "groceries", amount: 148.20 },
  { id: "t06", date: "2026-11-02", desc: "Cloud storage (annual plan /12)", category: "subscriptions", amount: 9.99 },
  { id: "t07", date: "2026-11-03", desc: "Pizza night with the kids", category: "dining", amount: 38.50 },
  { id: "t08", date: "2026-11-03", desc: "Fitness app subscription", category: "subscriptions", amount: 19.99 },
  { id: "t09", date: "2026-11-04", desc: "Fuel — Shell", category: "transport", amount: 52.00 },
  { id: "t10", date: "2026-11-04", desc: "School lunches (week)", category: "kids", amount: 45.00 },
  { id: "t11", date: "2026-11-05", desc: "Parking & tolls", category: "transport", amount: 34.00 },
  { id: "t12", date: "2026-11-05", desc: "Music streaming", category: "subscriptions", amount: 10.99 },
  { id: "t13", date: "2026-11-06", desc: "Electricity bill", category: "utilities", amount: 128.40 },
  { id: "t14", date: "2026-11-07", desc: "GreenMart weekly shop", category: "groceries", amount: 96.45 },
  { id: "t15", date: "2026-11-07", desc: "Streaming bundle (TV)", category: "entertainment", amount: 24.99 },
  { id: "t16", date: "2026-11-07", desc: "Cleaning supplies", category: "household", amount: 38.20 },
  { id: "t17", date: "2026-11-08", desc: "Sushi dinner", category: "dining", amount: 64.00 },
  { id: "t18", date: "2026-11-08", desc: "Monthly charity donation", category: "giving", amount: 50.00 },
  { id: "t19", date: "2026-11-09", desc: "Farmers market", category: "groceries", amount: 42.00 },
  { id: "t20", date: "2026-11-09", desc: "Pharmacy — cold medicine", category: "health", amount: 36.75 },
  { id: "t21", date: "2026-11-10", desc: "Internet bill", category: "utilities", amount: 69.99 },
  { id: "t22", date: "2026-11-10", desc: "Kids' school shoes", category: "clothing", amount: 64.99 },
  { id: "t23", date: "2026-11-11", desc: "Fuel — Shell", category: "transport", amount: 48.50 },
  { id: "t24", date: "2026-11-11", desc: "Art supplies for school", category: "kids", amount: 28.40 },
  { id: "t25", date: "2026-11-12", desc: "Lunch out with colleagues", category: "dining", amount: 27.40 },
  { id: "t26", date: "2026-11-12", desc: "News subscription", category: "subscriptions", amount: 12.00 },
  { id: "t27", date: "2026-11-13", desc: "Monthly transit passes (x2)", category: "transport", amount: 96.00 },
  { id: "t28", date: "2026-11-13", desc: "Hardware store — tap washer", category: "household", amount: 56.40 },
  { id: "t29", date: "2026-11-14", desc: "GreenMart weekly shop", category: "groceries", amount: 132.80 },
  { id: "t30", date: "2026-11-14", desc: "Family movie night", category: "entertainment", amount: 32.00 },
  { id: "t31", date: "2026-11-15", desc: "Dental checkup (Maya)", category: "health", amount: 85.00 },
  { id: "t32", date: "2026-11-15", desc: "Transfer to vacation fund", category: "savings", amount: 400.00 },
  { id: "t33", date: "2026-11-16", desc: "Bulk store — rice & pantry", category: "groceries", amount: 58.30 },
  { id: "t34", date: "2026-11-16", desc: "School field trip fee", category: "kids", amount: 60.00 },
  { id: "t35", date: "2026-11-17", desc: "Family restaurant dinner", category: "dining", amount: 72.30 },
  { id: "t36", date: "2026-11-18", desc: "Fuel — Shell", category: "transport", amount: 51.25 },
  { id: "t37", date: "2026-11-18", desc: "Winter jackets (x2)", category: "clothing", amount: 118.00 },
  { id: "t38", date: "2026-11-18", desc: "Meal-planning app", category: "subscriptions", amount: 14.99 },
  { id: "t39", date: "2026-11-19", desc: "Water bill", category: "utilities", amount: 54.20 },
  { id: "t40", date: "2026-11-19", desc: "Birthday gift for grandma", category: "giving", amount: 42.00 },
  { id: "t41", date: "2026-11-20", desc: "Car wash & vacuum", category: "transport", amount: 15.00 },
  { id: "t42", date: "2026-11-20", desc: "Online learning app", category: "subscriptions", amount: 15.00 },
  { id: "t43", date: "2026-11-21", desc: "GreenMart weekly shop", category: "groceries", amount: 121.60 },
  { id: "t44", date: "2026-11-21", desc: "Board game for family night", category: "entertainment", amount: 28.50 },
  { id: "t45", date: "2026-11-21", desc: "Oil change & check", category: "transport", amount: 89.00 },
  { id: "t46", date: "2026-11-22", desc: "Thai takeout", category: "dining", amount: 41.20 },
  { id: "t47", date: "2026-11-22", desc: "Maths tutoring (2 sessions)", category: "kids", amount: 120.00 },
  { id: "t48", date: "2026-11-23", desc: "Mobile phone plans (x2)", category: "utilities", amount: 112.00 },
  { id: "t49", date: "2026-11-24", desc: "Gym membership", category: "health", amount: 45.00 },
  { id: "t50", date: "2026-11-24", desc: "Coffee & bakery", category: "dining", amount: 18.90 },
  { id: "t51", date: "2026-11-25", desc: "GreenMart weekly shop", category: "groceries", amount: 84.15 },
  { id: "t52", date: "2026-11-25", desc: "Concert tickets (x2)", category: "entertainment", amount: 68.00 },
  { id: "t53", date: "2026-11-26", desc: "Fuel — Shell", category: "transport", amount: 47.80 },
  { id: "t54", date: "2026-11-26", desc: "Fix leaking kitchen tap", category: "household", amount: 85.00 },
];

// Savings goals — "saved" is what the family already has put aside.
const GOALS = [
  { id: "g1", name: "Emergency fund", target: 6000, saved: 4250, note: "6 months of essentials, kept in a separate savings account." },
  { id: "g2", name: "Family vacation — beach trip", target: 2400, saved: 1150, note: "Flights + a week by the sea next summer." },
  { id: "g3", name: "New car down payment", target: 8000, saved: 2900, note: "Replacing the 2012 hatchback within two years." },
  { id: "g4", name: "Kids' education fund", target: 5000, saved: 1800, note: "School fees and courses for both kids." },
];

// Money tips. "rule" tips are computed live from the family's own numbers
// (see views.js renderTips); the static ones below carry their own figures.
const TIPS = [
  { id: "tip-1", title: "Pay yourself first", body: "Move savings the day pay lands, not with what's left at month's end. This family moves $1,000 to savings on the 1st and 15th — $600 to the emergency fund and $400 to the vacation fund — before any other spending." },
  { id: "tip-2", title: "One weekly shop beats five small ones", body: "Five weekly GreenMart shops of $84–$148 add up to $683.50 this month. A written list per shop stops the extra trips that used to add about $60 a month in impulse buys." },
  { id: "tip-3", title: "Audit subscriptions twice a year", body: "Seven small subscriptions look harmless at $9.99–$19.99 each, but together they are $82.96 a month — $995 a year. Cancel one unused app and that is $120–$240 back every year." },
  { id: "tip-4", title: "Cap dining out with cash", body: "Dining out is the category most likely to overshoot: $262.30 spent against a $240 budget this month. Taking the $240 out in cash at the start of the month makes the limit visible — when the envelope is empty, dinner is at home." },
  { id: "tip-5", title: "Keep one month of buffer", body: "A $498 unallocated cushion sits between this month's $6,850 income and its $6,352 of planned spending. That buffer is what absorbs a $85 tap repair or a $118 pair of winter jackets without touching the emergency fund." },
  { id: "tip-6", title: "Review the budget together, monthly", body: "Fifteen minutes on the last Sunday of the month: compare each category's budget with what was actually spent, move the leftover to a goal, and set next month's numbers. A budget nobody looks at is just a wish list." },
];
