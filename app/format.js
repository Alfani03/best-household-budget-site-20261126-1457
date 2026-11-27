// Small helpers every page shares: money formatting, escaping text before
// it goes into the page, and the totals added up from the records in data.js.

export function money(amount) {
  const value = Number(amount) || 0;
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyShort(amount) {
  const value = Number(amount) || 0;
  return '$' + Math.round(value).toLocaleString('en-US');
}

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export function niceDate(iso) {
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[Number(parts[1]) - 1]} ${Number(parts[2])}`;
}

export function sum(rows) {
  return rows.reduce((total, row) => total + (Number(row.amount) || 0), 0);
}

export function incomeForMonth(income, monthId) {
  return sum(income.filter((row) => row.month === monthId));
}

export function spentForMonth(transactions, monthId) {
  return sum(transactions.filter((row) => row.month === monthId && row.category !== 'savings'));
}

export function savedForMonth(transactions, monthId) {
  return sum(transactions.filter((row) => row.month === monthId && row.category === 'savings'));
}

export function spentByCategory(transactions, monthId) {
  const out = {};
  for (const row of transactions) {
    if (row.month !== monthId) continue;
    out[row.category] = (out[row.category] || 0) + (Number(row.amount) || 0);
  }
  return out;
}

export function percent(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}
