// Vsi dogodki so zbrani tukaj. Za dodajanje kopiraj en objekt in spremeni podatke.
export const events = [
  { name: 'Barbara', date: '04-12', dateLabel: '4. december', type: 'praznik', symbol: '✦' },
  { name: 'Zimski sončni obrat', date: '21-12', dateLabel: '21. december', type: 'letni cikel', symbol: '☼' }
];

export function initEvents() {
  const page = document.getElementById('eventsPage');
  if (!page) return;
  const intro = page.querySelector('.page-intro');
  page.querySelectorAll('.event-row').forEach(row => row.remove());
  let anchor = intro;
  events
    .slice()
    .sort((a,b) => { const [ad,am]=a.date.split('-').map(Number); const [bd,bm]=b.date.split('-').map(Number); return am-bm || ad-bd; })
    .forEach(event => {
      const row=document.createElement('div'); row.className='event-row';
      const symbol=document.createElement('span'); symbol.className='event-symbol'; symbol.textContent=event.symbol || '✦';
      const details=document.createElement('div'); const name=document.createElement('strong'); name.textContent=event.name;
      const meta=document.createElement('small'); meta.textContent=`${event.dateLabel} · ${event.type}`;
      details.append(name,meta); row.append(symbol,details); anchor.insertAdjacentElement('afterend',row); anchor = row;
    });
}
