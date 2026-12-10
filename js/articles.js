// Vsebina strani »Članki / Izročilo«.
// Vsaka objava je samostojen objekt. Za novo objavo kopiraj enega od spodnjih primerov
// v seznam articles in spremeni datum, naslov ter vsebino.
//
// Podprte vrste:
// homework-text  – domača naloga z besedilnim odgovorom
// homework-photo – domača naloga s fotografijo
// question       – vprašanje dneva (odgovor DA)
// event           – obiskovalec deli dogodek ali filmsko projekcijo
//
// Starejše objave se samodejno skrijejo. Prikažejo se današnja in prihodnje objave.

export const articles = [
  {
    id: 'naloga-2026-12-10',
    date: '2026-12-10',
    type: 'homework-text',
    title: 'DOMAČA NALOGA - pozitivne misli za lepši dan',
    content: 'Zapiši eno pozitivno misel.',
    note: 'Besedilo bo objavljeno v koledarju.'
  },
  {
    id: 'lucija-2026-12-13',
    date: '2026-12-13',
    type: 'homework-photo',
    title: 'SV. LUCIJA – ČAS LUČI',
    content: 'Prižiganje sveče velja za lep obred privabljanja svetlobe v najtemnejšem delu leta. Ponekod so svečo prižgali v zahvalo ali prošnjo za zdravje oči.\n\nNa ta dan se poseje božična pšenica, in ko zraste, se vanjo postavi sveča, ki se prižge na sveti večer.',
    task: 'Prižgi svečo ali posadi božično pšenico in pošlji fotografijo s svojim vzdevkom ali imenom.',
    note: 'Fotografija bo objavljena v koledarju.'
  },
  {
    id: 'vprasanje-2026-12-26',
    date: '2026-12-26',
    type: 'question',
    title: 'VPRAŠANJE DNEVA',
    content: 'Česa si želite v prihajajočem novem letu 2027?',
    note: 'Vaše sporočilo bo namenjeno objavi v koledarju.'
  },
  {
    id: 'dogodek-2026-12-17',
    date: '2026-12-17',
    type: 'event',
    title: 'DOMAČA NALOGA - poišči dogodek',
    content: 'Poišči dogodke, povezane s staroverstvom v svoji bližini ali raziščite, kateri staroverski filmi so na sporedu.',
    note: 'Predlog bo namenjen objavi v koledarju.'
  },

  // PRIMER 3. VRSTE – VPRAŠANJE DNEVA
  // Kopiraj objekt, odstrani komentarje in določi datum ter vprašanje.
  // {
  //   id: 'vprasanje-2026-12-14',
  //   date: '2026-12-14',
  //   type: 'question',
  //   title: 'VPRAŠANJE DNEVA',
  //   content: 'Ali ste že kdaj posejali božično pšenico?',
  //   note: 'Odgovori obiskovalcev bodo objavljeni v koledarju.'
  // },

  // PRIMER 4. VRSTE – DOGODEK
  // Kopiraj objekt, odstrani komentarje in določi datum ter navodilo.
  // {
  //   id: 'dogodek-2026-12-15',
  //   date: '2026-12-15',
  //   type: 'event',
  //   title: 'DOGODEK',
  //   content: 'Poznaš dogodek, povezan s staroverstvom, v svoji bližini? Ali veš za film o staroverstvu, ki je na sporedu?',
  //   note: 'Prispevki obiskovalcev bodo objavljeni v koledarju.'
  // }
];

const EMAIL = 'timijanfkpv@gmail.com';

function localISODate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat('sl-SI', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(year, month - 1, day));
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

function addStyles() {
  if (document.getElementById('koleda-articles-styles')) return;

  const style = document.createElement('style');
  style.id = 'koleda-articles-styles';
  style.textContent = `
    #articlesPage .ka-list {
      display: grid;
      gap: 18px;
      width: 100%;
    }
    #articlesPage .ka-card {
      overflow: hidden;
      border: 1px solid #dfe7dc;
      border-radius: 18px;
      background: #fff;
      color: #29352b;
      box-shadow: 0 3px 14px rgba(35, 60, 38, .055);
    }
    #articlesPage .ka-head {
      padding: 17px 20px;
      background: #edf3e9;
    }
    #articlesPage .ka-date {
      margin: 0 0 5px;
      color: #58745a;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: .07em;
      text-transform: uppercase;
    }
    #articlesPage .ka-title {
      margin: 0;
      color: #29432e;
      font-size: 19px;
      line-height: 1.3;
      font-weight: 750;
    }
    #articlesPage .ka-body {
      padding: 19px 20px 20px;
    }
    #articlesPage .ka-copy {
      margin: 0 0 17px;
      line-height: 1.7;
      white-space: pre-line;
    }
    #articlesPage .ka-task-label {
      margin: 18px 0 10px;
      font-weight: 750;
      letter-spacing: .025em;
    }
    #articlesPage .ka-form {
      display: grid;
      gap: 11px;
      margin-top: 15px;
    }
    #articlesPage .ka-field-label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 650;
    }
    #articlesPage .ka-input,
    #articlesPage .ka-textarea {
      box-sizing: border-box;
      width: 100%;
      padding: 12px 13px;
      border: 1px solid #d5ded2;
      border-radius: 10px;
      background: #fff;
      color: #29352b;
      font: inherit;
      font-size: 15px;
    }
    #articlesPage .ka-textarea {
      min-height: 112px;
      resize: vertical;
    }
    #articlesPage .ka-file {
      box-sizing: border-box;
      width: 100%;
      padding: 13px;
      border: 1px dashed #aabca7;
      border-radius: 10px;
      background: #f8faf7;
      font: inherit;
    }
    #articlesPage .ka-button {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      min-height: 45px;
      padding: 11px 18px;
      border: 0;
      border-radius: 10px;
      background: #426b49;
      color: #fff;
      font: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    #articlesPage .ka-button:hover { background: #34583b; }
    #articlesPage .ka-note {
      margin: 0;
      color: #718071;
      font-size: 12px;
      line-height: 1.5;
      text-align: center;
    }
    #articlesPage .ka-photo-reminder {
      margin: 2px 0 0;
      color: #29432e;
      font-size: 14px;
      line-height: 1.5;
    }
    #articlesPage .ka-choice {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 12px;
      border: 1px solid #d5ded2;
      border-radius: 10px;
    }
    #articlesPage .ka-choice input { accent-color: #426b49; }
    #articlesPage .ka-empty {
      padding: 22px;
      color: #718071;
      text-align: center;
    }
    @media (max-width: 600px) {
      #articlesPage .ka-head { padding: 15px 16px; }
      #articlesPage .ka-body { padding: 16px; }
      #articlesPage .ka-title { font-size: 17px; }
    }
  `;
  document.head.appendChild(style);
}

function mailto(subject, body) {
  const url = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = url;
}

function renderTextForm(article) {
  return `
    <form class="ka-form" data-form="text" data-title="${escapeHTML(article.title)}">
      <div>
        <label class="ka-field-label">Ime / vzdevek</label>
        <input class="ka-input" name="nickname" maxlength="60" required placeholder="Vaše ime ali vzdevek">
      </div>
      <div>
        <label class="ka-field-label">Sporočilo</label>
        <textarea class="ka-textarea" name="message" maxlength="2000" required placeholder="Napišite svojo pozitivno misel ..."></textarea>
      </div>
      <button class="ka-button" type="submit">POŠLJI ✉️</button>
      <p class="ka-note">${escapeHTML(article.note || 'Besedilo bo objavljeno v koledarju.')}</p>
    </form>`;
}

function renderPhotoForm(article) {
  return `
    <form class="ka-form" data-form="photo" data-title="${escapeHTML(article.title)}">
      <div>
        <label class="ka-field-label">Ime / vzdevek</label>
        <input class="ka-input" name="nickname" maxlength="60" required placeholder="Vaše ime ali vzdevek">
      </div>
      <p class="ka-photo-reminder"><strong>Ne pozabi: odpri e-mail in ročno PRILOŽI FOTOGRAFIJO.</strong></p>
      <button class="ka-button" type="submit">Odpri e-mail <span aria-hidden="true">✉️</span></button>
      <p class="ka-note">${escapeHTML(article.note || 'Fotografija bo objavljena v koledarju.')}</p>
    </form>`;
}

function renderQuestionForm(article) {
  return `
    <form class="ka-form" data-form="question" data-title="${escapeHTML(article.title)}">
      <div>
        <label class="ka-field-label">Ime / vzdevek</label>
        <input class="ka-input" name="nickname" maxlength="60" required placeholder="Vaše ime ali vzdevek">
      </div>
      <div>
        <label class="ka-field-label">Sporočilo</label>
        <textarea class="ka-textarea" name="message" maxlength="2000" required placeholder="Napišite svoje želje ..."></textarea>
      </div>
      <button class="ka-button" type="submit">POŠLJI ✉️</button>
      <p class="ka-note">${escapeHTML(article.note || 'Odgovori obiskovalcev bodo objavljeni v koledarju.')}</p>
    </form>`;
}

function renderEventForm(article) {
  return `
    <form class="ka-form" data-form="event" data-title="${escapeHTML(article.title)}">
      <div>
        <label class="ka-field-label">Ime / vzdevek</label>
        <input class="ka-input" name="nickname" maxlength="60" required placeholder="Vaše ime ali vzdevek">
      </div>
      <div>
        <label class="ka-field-label">Sporočilo</label>
        <textarea class="ka-textarea" name="message" maxlength="2000" required placeholder="Napišite ime dogodka ali filma, kraj, datum oziroma povezavo ..."></textarea>
      </div>
      <button class="ka-button" type="submit">POŠLJI ✉️</button>
      <p class="ka-note">${escapeHTML(article.note || 'Predlogi obiskovalcev bodo objavljeni v koledarju.')}</p>
    </form>`;
}

function renderArticle(article) {
  let form = '';
  if (article.type === 'homework-text') form = renderTextForm(article);
  if (article.type === 'homework-photo') form = renderPhotoForm(article);
  if (article.type === 'question') form = renderQuestionForm(article);
  if (article.type === 'event') form = renderEventForm(article);

  return `
    <article class="ka-card" data-article-id="${escapeHTML(article.id)}">
      <header class="ka-head">
        <p class="ka-date">${escapeHTML(formatDate(article.date))}</p>
        <h2 class="ka-title">${escapeHTML(article.title)}</h2>
      </header>
      <div class="ka-body">
        ${article.content ? `<p class="ka-copy">${escapeHTML(article.content)}</p>` : ''}
        ${article.task ? `<p class="ka-task-label">${escapeHTML(article.task)}</p>` : ''}
        ${form}
      </div>
    </article>`;
}

function connectForms(page) {
  page.querySelectorAll('.ka-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const title = form.dataset.title || 'Prispevek za Koledo';
      const nickname = String(data.get('nickname') || '').trim();

      if (form.dataset.form === 'text') {
        const message = String(data.get('message') || '').trim();
        mailto(`Koleda – ${title}`, `Ime / vzdevek: ${nickname}\n\nSporočilo:\n${message}\n\nPrispevek za objavo v koledarju Koleda.`);
      }

      if (form.dataset.form === 'photo') {
        mailto(`Koleda – fotografija`, `Ime / vzdevek: ${nickname}\n\nFotografijo prosim ročno priložite temu e-poštnemu sporočilu.\n\nFotografija je namenjena objavi v koledarju Koleda.`);
      }

      if (form.dataset.form === 'question') {
        const message = String(data.get('message') || '').trim();
        mailto(`Koleda – ${title}`, `Ime / vzdevek: ${nickname}\\n\\nSporočilo:\\n${message}\\n\\nOdgovor za objavo v koledarju Koleda.`);
      }

      if (form.dataset.form === 'event') {
        const message = String(data.get('message') || '').trim();
        mailto(`Koleda – predlog za dogodek`, `Ime / vzdevek: ${nickname}\\n\\nSporočilo:\\n${message}\\n\\nPredlog za objavo v koledarju Koleda.`);
      }
    });
  });
}

export function initArticles() {
  const page = document.getElementById('articlesPage');
  if (!page) return;

  addStyles();

  const today = localISODate();
  const visibleArticles = articles
    .filter(article => article.date && article.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));

  page.innerHTML = `
    <div class="ka-list">
      ${visibleArticles.length
        ? visibleArticles.map(renderArticle).join('')
        : '<div class="ka-empty">Za danes še ni objavljenih novih vsebin.</div>'}
    </div>`;

  connectForms(page);
}
