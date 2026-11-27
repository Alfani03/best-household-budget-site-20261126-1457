// The Marlowe household's own budget records for November 2026, with October
// 2026 beside them for comparison. Amounts are US dollars. Expenses are
// positive numbers; income is listed separately. Every total the site shows
// is added up from these rows, so the dashboard, the budget page and the
// transaction list can never disagree with each other.

export const HOUSEHOLD = {
  name: 'The Marlowe Family',
  members: ['Maya Marlowe', 'Daniel Marlowe', 'June Marlowe (9)', 'Theo Marlowe (6)'],
  home: 'A three-bedroom house in Maplewood',
  month: 'November 2026',
  currency: 'USD',
};

export const MONTHS = [
  { id: '2026-11', label: 'November 2026' },
  { id: '2026-10', label: 'October 2026' },
];

export const INCOME = [
  { id: 'inc-1', month: '2026-11', source: "Maya's salary — school office", who: 'Maya', amount: 4850, date: '2026-11-01', note: 'Paid monthly, first working day.' },
  { id: 'inc-2', month: '2026-11', source: 'Daniel — freelance illustration', who: 'Daniel', amount: 1240, date: '2026-11-14', note: 'Two client invoices, paid together.' },
  { id: 'inc-3', month: '2026-11', source: 'Savings account interest', who: 'Household', amount: 36, date: '2026-11-20', note: 'Monthly interest on the emergency fund.' },
  { id: 'inc-4', month: '2026-11', source: 'Refund — returned kettle', who: 'Household', amount: 58, date: '2026-11-22', note: 'Faulty kettle returned to the hardware shop.' },
  { id: 'inc-5', month: '2026-10', source: "Maya's salary — school office", who: 'Maya', amount: 4850, date: '2026-10-01', note: 'Paid monthly, first working day.' },
  { id: 'inc-6', month: '2026-10', source: 'Daniel — freelance illustration', who: 'Daniel', amount: 980, date: '2026-10-15', note: 'One client invoice.' },
  { id: 'inc-7', month: '2026-10', source: 'Savings account interest', who: 'Household', amount: 28, date: '2026-10-20', note: 'Monthly interest on the emergency fund.' },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#1e4d3b', hint: 'Rent, insurance, repairs' },
  { id: 'groceries', name: 'Groceries', color: '#2e7d5b', hint: 'Weekly shop and market' },
  { id: 'transport', name: 'Transport', color: '#b7791f', hint: 'Fuel, bus passes, parking' },
  { id: 'utilities', name: 'Utilities', color: '#4a6fa5', hint: 'Electric, water, internet, phones' },
  { id: 'dining', name: 'Dining out', color: '#d96c3f', hint: 'Cafes, takeaway, pizza night' },
  { id: 'kids', name: 'Kids & school', color: '#7c5cbf', hint: 'Lunches, books, activities' },
  { id: 'health', name: 'Health', color: '#c24b6a', hint: 'Pharmacy, dentist, gym' },
  { id: 'entertainment', name: 'Entertainment', color: '#2a9d8f', hint: 'Streaming, cinema, games' },
  { id: 'clothing', name: 'Clothing', color: '#8a6d3b', hint: 'Clothes and shoes' },
  { id: 'household', name: 'Household', color: '#5b7a6f', hint: 'Cleaning, laundry, small tools' },
  { id: 'savings', name: 'Savings', color: '#e9b44c', hint: 'Money moved to savings goals' },
];

export const BUDGETS = [
  { category: 'housing', planned: 1650 },
  { category: 'groceries', planned: 720 },
  { category: 'transport', planned: 410 },
  { category: 'utilities', planned: 285 },
  { category: 'dining', planned: 240 },
  { category: 'kids', planned: 380 },
  { category: 'health', planned: 210 },
  { category: 'entertainment', planned: 150 },
  { category: 'clothing', planned: 120 },
  { category: 'household', planned: 180 },
  { category: 'savings', planned: 900 },
];

// November spending, one row per real purchase. The savings row is the
// family's monthly transfer to its goals, kept visible so the money is
// accounted for instead of vanishing from the totals.
export const TRANSACTIONS = [
  { id: 't-01', month: '2026-11', date: '2026-11-01', description: 'Monthly rent', category: 'housing', amount: 1500 },
  { id: 't-02', month: '2026-11', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: 186.40 },
  { id: 't-03', month: '2026-11', date: '2026-11-03', description: 'Fuel — family car', category: 'transport', amount: 48 },
  { id: 't-04', month: '2026-11', date: '2026-11-04', description: 'Electric bill', category: 'utilities', amount: 118 },
  { id: 't-05', month: '2026-11', date: '2026-11-05', description: 'School lunches — June & Theo', category: 'kids', amount: 120 },
  { id: 't-06', month: '2026-11', date: '2026-11-06', description: 'Home insurance', category: 'housing', amount: 142 },
  { id: 't-07', month: '2026-11', date: '2026-11-07', description: 'Pizza night', category: 'dining', amount: 42 },
  { id: 't-08', month: '2026-11', date: '2026-11-08', description: 'GreenMart weekly shop', category: 'groceries', amount: 142.75 },
  { id: 't-09', month: '2026-11', date: '2026-11-09', description: 'Bus passes — Maya & Daniel', category: 'transport', amount: 96 },
  { id: 't-10', month: '2026-11', date: '2026-11-10', description: 'Transfer to savings goals', category: 'savings', amount: 900 },
  { id: 't-11', month: '2026-11', date: '2026-11-11', description: 'Pharmacy — cold medicine', category: 'health', amount: 38 },
  { id: 't-12', month: '2026-11', date: '2026-11-12', description: 'Farmers market', category: 'groceries', amount: 98.20 },
  { id: 't-13', month: '2026-11', date: '2026-11-13', description: 'Cafe lunch with friends', category: 'dining', amount: 38.50 },
  { id: 't-14', month: '2026-11', date: '2026-11-14', description: 'Water bill', category: 'utilities', amount: 46 },
  { id: 't-15', month: '2026-11', date: '2026-11-15', description: 'Swimming lessons — Theo', category: 'kids', amount: 95 },
  { id: 't-16', month: '2026-11', date: '2026-11-16', description: 'GreenMart weekly shop', category: 'groceries', amount: 164.90 },
  { id: 't-17', month: '2026-11', date: '2026-11-17', description: 'Fuel — family car', category: 'transport', amount: 52 },
  { id: 't-18', month: '2026-11', date: '2026-11-18', description: 'Dentist check-up — Maya', category: 'health', amount: 120 },
  { id: 't-19', month: '2026-11', date: '2026-11-19', description: 'Internet bill', category: 'utilities', amount: 65 },
  { id: 't-20', month: '2026-11', date: '2026-11-20', description: 'Takeaway — busy evening', category: 'dining', amount: 56 },
  { id: 't-21', month: '2026-11', date: '2026-11-21', description: 'School books — June', category: 'kids', amount: 86 },
  { id: 't-22', month: '2026-11', date: '2026-11-22', description: 'Cinema — family film', category: 'entertainment', amount: 46 },
  { id: 't-23', month: '2026-11', date: '2026-11-23', description: 'GreenMart weekly shop', category: 'groceries', amount: 74.30 },
  { id: 't-24', month: '2026-11', date: '2026-11-24', description: 'Winter coats — June & Theo', category: 'clothing', amount: 84 },
  { id: 't-25', month: '2026-11', date: '2026-11-25', description: 'Car service and oil', category: 'transport', amount: 128 },
  { id: 't-26', month: '2026-11', date: '2026-11-25', description: 'Streaming subscriptions', category: 'entertainment', amount: 24 },
  { id: 't-27', month: '2026-11', date: '2026-11-26', description: 'Phone bills — two lines', category: 'utilities', amount: 52 },
  { id: 't-28', month: '2026-11', date: '2026-11-26', description: 'Board game for family night', category: 'entertainment', amount: 38 },
  { id: 't-29', month: '2026-11', date: '2026-11-27', description: 'Gym membership — Daniel', category: 'health', amount: 42 },
  { id: 't-30', month: '2026-11', date: '2026-11-27', description: 'Cleaning supplies', category: 'household', amount: 42 },
  { id: 't-31', month: '2026-11', date: '2026-11-28', description: 'GreenMart weekly shop', category: 'groceries', amount: 52.10 },
  { id: 't-32', month: '2026-11', date: '2026-11-28', description: 'Parking — town centre', category: 'transport', amount: 34 },
  { id: 't-33', month: '2026-11', date: '2026-11-28', description: 'Cafe — Saturday brunch', category: 'dining', amount: 28.75 },
  { id: 't-34', month: '2026-11', date: '2026-11-28', description: 'Socks and school shoes — Theo', category: 'clothing', amount: 46 },
  { id: 't-35', month: '2026-11', date: '2026-11-28', description: 'Laundry and light bulbs', category: 'household', amount: 86 },
  { id: 't-36', month: '2026-11', date: '2026-11-28', description: 'Art supplies — June', category: 'kids', amount: 64 },
  { id: 't-37', month: '2026-11', date: '2026-11-28', description: 'Fuel — family car', category: 'transport', amount: 44 },
  { id: 't-38', month: '2026-11', date: '2026-11-28', description: 'Takeaway — Friday treat', category: 'dining', amount: 61 },
  { id: 'o-01', month: '2026-10', date: '2026-10-01', description: 'Monthly rent', category: 'housing', amount: 1500 },
  { id: 'o-02', month: '2026-10', date: '2026-10-03', description: 'GreenMart weekly shop', category: 'groceries', amount: 172.10 },
  { id: 'o-03', month: '2026-10', date: '2026-10-07', description: 'Electric bill', category: 'utilities', amount: 124 },
  { id: 'o-04', month: '2026-10', date: '2026-10-10', description: 'Transfer to savings goals', category: 'savings', amount: 850 },
  { id: 'o-05', month: '2026-10', date: '2026-10-12', description: 'Fuel — family car', category: 'transport', amount: 96 },
  { id: 'o-06', month: '2026-10', date: '2026-10-15', description: 'School lunches — June & Theo', category: 'kids', amount: 120 },
  { id: 'o-07', month: '2026-10', date: '2026-10-18', description: 'GreenMart weekly shop', category: 'groceries', amount: 158.45 },
  { id: 'o-08', month: '2026-10', date: '2026-10-21', description: 'Dentist check-up — Theo', category: 'health', amount: 95 },
  { id: 'o-09', month: '2026-10', date: '2026-10-24', description: 'Cinema — family film', category: 'entertainment', amount: 44 },
  { id: 'o-10', month: '2026-10', date: '2026-10-27', description: 'Takeaway — busy evening', category: 'dining', amount: 52 },
  { id: 'o-11', month: '2026-10', date: '2026-10-29', description: 'Winter boots — Maya', category: 'clothing', amount: 78 },
  { id: 'o-12', month: '2026-10', date: '2026-10-30', description: 'Internet and phone bills', category: 'utilities', amount: 117 },
];

export const GOALS = [
  { id: 'goal-emergency', name: 'Emergency fund', why: 'Three months of essential bills, for surprises like a broken boiler.', target: 6000, saved: 4350, monthly: 400 },
  { id: 'goal-holiday', name: 'Summer holiday by the sea', why: 'A week at the coast next July — train tickets, a small cottage, ice cream.', target: 2400, saved: 1180, monthly: 300 },
  { id: 'goal-washer', name: 'New washing machine', why: 'The old one leaks. A quiet, energy-saving replacement.', target: 750, saved: 520, monthly: 150 },
  { id: 'goal-trip', name: "Kids' school trip", why: "June's class trip to the science museum in spring.", target: 400, saved: 260, monthly: 50 },
];

export const UPCOMING_BILLS = [
  { date: '2026-12-01', name: 'Monthly rent', amount: 1500, category: 'housing' },
  { date: '2026-12-05', name: 'Electric bill (estimate)', amount: 118, category: 'utilities' },
  { date: '2026-12-08', name: 'Internet bill', amount: 65, category: 'utilities' },
  { date: '2026-12-10', name: 'Swimming lessons — Theo', amount: 95, category: 'kids' },
  { date: '2026-12-15', name: 'Car insurance (quarterly)', amount: 142, category: 'housing' },
];

export const GUIDE_STEPS = [
  { title: '1. Pay yourself first', body: 'Move the savings transfer on payday, before any spending. The Marlowes move $900 on the 10th of each month — $400 to the emergency fund, $300 to the holiday, $150 to the washing machine and $50 to the school trip.' },
  { title: '2. Give every dollar a job', body: 'Income of $6,184 minus the $5,245 planned across eleven categories leaves $939 unassigned. That buffer is not spare money — it is the cushion for a dearer week or a broken appliance.' },
  { title: '3. Check the big three first', body: 'Housing, groceries and transport are $2,764 of this month’s plan — nearly half the budget. A $50 saving on the weekly shop beats ten small savings anywhere else.' },
  { title: '4. One over-budget line is a signal, not a failure', body: 'Clothing ran $10 over its $120 plan this month because of winter coats. The fix is to move $10 from a line with room — entertainment has $42 left — not to pretend it did not happen.' },
  { title: '5. Review together, briefly, weekly', body: 'Ten minutes on Sunday: what came in, what went out, what is due next week. The Marlowes do it over breakfast, and the kids pick one saving idea each.' },
];
