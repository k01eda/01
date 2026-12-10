// Vsi dogodki so zbrani tukaj.
// Za dodajanje dogodka kopiraj en objekt v seznam events in spremeni podatke.
export const events = [
  {
    name: 'DELAVNICA »Moj talisman moči«',
    date: '2026-12-20',
    dateLabel: '20. december 2026',
    time: 'od 9.00 do 17.00',
    subtitle: '',
    organizer: 'Skupnost Zora',
    location: 'Dobrovlje pri Mozirju',
    registration: 'info@zora-aurora.com',
    link: 'https://zora-aurora.com/?p=1961',
    symbol: '✦'
  },
  {
    name: 'PRAZNOVANJE zimskega solsticija po starem',
    date: '2026-12-20',
    dateLabel: '20. december 2026',
    time: '',
    subtitle: '',
    organizer: 'Skupnost Zora',
    location: 'Dobrovlje pri Mozirju',
    registration: 'info@zora-aurora.com',
    link: 'https://zora-aurora.com/?page_id=1639',
    symbol: '✦'
  },
  { name: 'Barbara', date: '2026-12-04', dateLabel: '4. december', type: 'praznik', symbol: '✦' },
  { name: 'Zimski sončni obrat', date: '2026-12-21', dateLabel: '21. december', type: 'letni cikel', symbol: '☼' }
];

function eventDateValue(event) {
  const value = String(event.date || '').trim();
  const parts = value.split('-').map(Number);

  // Podpira zapis YYYY-MM-DD in starejši zapis DD-MM.
  let year, month, day;
  if (parts.length === 3) {
    [year, month, day] = parts;
  } else if (parts.length === 2) {
    [day, month] = parts;
    year = new Date().getFullYear();
  } else {
    return null;
  }

  const date = new Date(year, month - 1, day);
  // Neveljavnih datumov ne prikazujemo.
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) return null;

  date.setHours(0, 0, 0, 0);
  return date;
}

function todayAtMidnight() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
}

function safeLink(value) {
  if (!value) return '';
  const trimmed = String(value).trim();
  const href = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(href);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

export function initEvents() {
  const page = document.getElementById('eventsPage');
  if (!page) return;

  const intro = page.querySelector('.page-intro');
  page.querySelectorAll('.event-row').forEach(row => row.remove());

  let anchor = intro || page;
  const today = todayAtMidnight();

  events
    .map(event => ({ event, date: eventDateValue(event) }))
    .filter(item => item.date && item.date >= today)
    .sort((a, b) => a.date - b.date)
    .forEach(({ event }) => {
      const row = document.createElement('article');
      row.className = 'event-row';

      const symbol = document.createElement('span');
      symbol.className = 'event-symbol';
      symbol.textContent = event.symbol || '✦';

      const details = document.createElement('div');
      details.className = 'event-details';

      const name = document.createElement('strong');
      name.className = 'event-title';
      name.textContent = event.name || '';
      details.appendChild(name);

      if (event.dateLabel || event.time) {
        const date = document.createElement('small');
        date.className = 'event-date';
        date.textContent = [event.dateLabel, event.time].filter(Boolean).join(' · ');
        details.appendChild(date);
      }

      if (event.subtitle) {
        const subtitle = document.createElement('p');
        subtitle.className = 'event-subtitle';
        subtitle.textContent = event.subtitle;
        details.appendChild(subtitle);
      }

      const fields = [
        ['Organizira:', event.organizer],
        ['Kraj:', event.location],
        ['Prijava:', event.registration]
      ];

      fields.forEach(([label, value]) => {
        if (!value) return;
        const line = document.createElement('p');
        line.className = 'event-info';
        const strong = document.createElement('b');
        strong.textContent = `${label} `;
        line.append(strong, document.createTextNode(value));
        details.appendChild(line);
      });

      const href = safeLink(event.link);
      if (href) {
        const line = document.createElement('p');
        line.className = 'event-info event-link-line';
        const label = document.createElement('b');
        label.textContent = 'Povezava: ';
        const link = document.createElement('a');
        link.href = href;
        link.textContent = event.link.replace(/^https?:\/\//i, '');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        line.append(label, link);
        details.appendChild(line);
      }

      row.append(symbol, details);
      anchor.insertAdjacentElement('afterend', row);
      anchor = row;
    });
}
