import { h, api, initPage, showMsg, brgy, address, peso, fmtDate, fmtPeriod } from './common.js';

const me = await initPage(['admin', 'treasurer', 'staff']);
if (me) {
  document.getElementById('print_btn').addEventListener('click', () => window.print());
  const q = new URLSearchParams(location.search);
  const qs = q.get('bill_id') ? `bill_id=${encodeURIComponent(q.get('bill_id'))}` : `period=${encodeURIComponent(q.get('period') || '')}&barangay=${encodeURIComponent(q.get('barangay') || '')}`;
  try {
    const { bills } = await api(`/bills/print?${qs}`);
    if (!bills.length) showMsg(document.getElementById('msg'), 'No bills found.', 'warn');
    const line = (k, v, cls = '') => h('div', { class: `line ${cls}` }, h('span', { text: k }), h('b', { text: v }));
    document.getElementById('sheets').replaceChildren(...bills.map((b) => h('div', { class: 'paper a4 bill-sheet' },
      h('h1', { text: 'Magdiwang Water Supply System' }), h('p', { class: 'center', text: 'Magdiwang, Romblon · WATER BILL' }), h('hr'),
      line('Previous balance (unpaid)', peso(b.prev_balance)),
      line('Water charge (this month)', peso(b.amount)),
      line('Surcharge on previous balance', peso(b.surcharge)),
      line('Paid on this bill', peso(b.total_paid)),
      line('TOTAL AMOUNT DUE', peso(b.prev_balance + b.balance), 'total'), line('Due date', fmtDate(b.duedate)), h('hr'),
      h('p', { class: 'center small', text: 'Pay at your barangay treasurer. Bring this bill or your meter number.' }))));
  } catch (err) { showMsg(document.getElementById('msg'), err.message); }
}
